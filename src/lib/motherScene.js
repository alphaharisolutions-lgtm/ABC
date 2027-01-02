// The mother in the homepage hero, drawn live. One fragment shader bends still photographs of her (skirt,
// arm, hair), steps two copies of a cut-out foot beneath the hem, and opens a window onto the womb.
// The photographs in public/mother are prepared by tools/mother-film/build.sh.
import {
  LinearFilter,
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  TextureLoader,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';

const PLATES = 13; // the bump growing, flat to full term
const ASPECT = 900 / 1380;
const STRIDES = 8; // full left-right cycles she walks over the whole scroll
const REST = 0.05; // where in a cycle she stands when nobody is scrolling: both feet on the floor
const STAGES = 4; // the baby: a seed, an embryo, limbs forming, fully formed
const HEAD_DOWN = 2.75; // radians the baby turns through before the birth

// All positions are pixels in the 1152x1440 space the photographs were prepared in
const MID = 523;
const REACH = 182;
const STANCE = 0.6;
const ANKLE_X = 714;
const TOE = [826, 1331];
const HEEL = [690, 1331];

// Womb centre and radii as the bump grows
const WOMB = [
  { x: 604, y: 658, rx: 46, ry: 54 },
  { x: 606, y: 662, rx: 55, ry: 67 },
  { x: 630, y: 668, rx: 75, ry: 92 },
  { x: 650, y: 668, rx: 94, ry: 117 },
];

// Left, top and zoom of the view: all of her, and closer in while the baby forms
const WIDE = [120, 50, 1];
const CLOSE = [296, 96, 1.7];

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (v, a, b) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

const fragmentShader = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D plateA, plateB, baby, foot, innerA, innerB;
  uniform float mixAB, born, phase, glow, wombOn, beat, time, stageMix, turn;
  uniform vec2 zoom, light; // how near each of the two stages is; where the birth glow sits
  uniform vec2 wombAt, wombR;
  uniform vec3 view; // left, top, zoom
  uniform vec3 footNear[2], footFar[2];
  uniform vec2 footNearAt, footFarAt; // ankle x, lift

  const vec3 PAGE = vec3(249.0, 233.0, 239.0) / 255.0;
  const float TAU = 6.2831853;

  vec2 plateUv(vec2 p) { return vec2((p.x - 120.0) / 900.0, 1.0 - (p.y - 50.0) / 1380.0); }

  vec2 bend(vec2 p, float arm) {
    float a = TAU * (phase - 0.05);
    float close = sin(a) * sin(a);
    float t = clamp((p.y - 580.0) / 670.0, 0.0, 1.15);
    float squeeze = 1.0 - 0.15 * close * pow(t, 1.6);
    float sway = 9.0 * sin(2.0 * a - 0.9) * t * t + 3.5 * sin(2.0 * a - t * 4.0) * t;
    vec2 q = vec2(523.0 + (p.x - 523.0 - sway) / squeeze, p.y + 5.0 * close * (1.0 - 0.35 * t));
    float d = (p.x - (480.0 + (p.y - 480.0) * 0.17)) / 62.0;
    q.x -= arm * 15.0 * cos(TAU * phase) * exp(-d * d) * smoothstep(470.0, 860.0, p.y) * (1.0 - smoothstep(885.0, 1010.0, p.y));
    float hair = smoothstep(260.0, 520.0, p.y) * (1.0 - smoothstep(400.0, 455.0, p.x)) * (1.0 - smoothstep(560.0, 640.0, p.y));
    q.x -= 4.5 * sin(2.0 * a - 1.2) * hair;
    return q;
  }

  // Everything that is not page pink
  vec4 cut(vec3 c) {
    vec3 d = abs(c - PAGE);
    float a = smoothstep(0.02, 0.09, max(d.r, max(d.g, d.b)));
    return vec4(c * a, a);
  }

  vec4 over(vec4 top, vec4 under) { return top + under * (1.0 - top.a); }

  vec4 step_(vec2 p, vec3 m[2], vec2 at, float shade) {
    float near = 1.0 - at.y / 26.0;
    vec2 s = vec2((p.x - at.x - 44.0) / 100.0, (p.y - 1334.0) / 9.0);
    float dark = 0.2 * near * exp(-dot(s, s) * 1.4);
    vec4 shadow = vec4(vec3(0.35, 0.12, 0.2) * dark, dark);
    vec2 q = vec2(dot(m[0], vec3(p, 1.0)), dot(m[1], vec3(p, 1.0)));
    vec2 uv = vec2((q.x - 660.0) / 220.0, 1.0 - (q.y - 1060.0) / 290.0);
    vec4 f = vec4(0.0);
    if (uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) f = texture2D(foot, uv);
    f.rgb *= shade;
    return over(f, shadow);
  }

  // The dress turns sheer over the womb: its folds still fall across what is inside
  vec3 womb(vec3 cloth, vec2 q) {
    vec2 e = (q - wombAt) / wombR;
    float r = length(e);
    if (r > 1.35 || wombOn <= 0.0) return cloth;
    float sway = turn + 0.05 * sin(time * 0.7);
    vec2 u = mat2(cos(sway), -sin(sway), sin(sway), cos(sway)) * (q - wombAt) / wombR.y + vec2(0.0, 0.015 * sin(time * 0.9));
    vec2 a = 0.5 + vec2(u.x, -u.y) * 0.46 / zoom.x;
    vec2 b = 0.5 + vec2(u.x, -u.y) * 0.46 / zoom.y;
    vec3 inside = mix(texture2D(innerA, a).rgb, texture2D(innerB, b).rgb, stageMix);
    inside = mix(inside, cloth * vec3(1.0, 0.86, 0.85), 0.6 * smoothstep(0.5, 1.0, r)); // rounds away into the body
    inside *= 1.0 + 0.05 * beat;
    float fold = clamp(dot(cloth, vec3(0.333)) / 0.62, 0.7, 1.2);
    inside = mix(inside, cloth, 0.15) * mix(1.0, fold, 0.5);
    float sheer = (1.0 - smoothstep(0.72, 1.12, r)) * wombOn;
    return mix(cloth, inside, sheer * 0.96);
  }

  void main() {
    vec2 p = view.xy + vec2(vUv.x * 900.0, (1.0 - vUv.y) * 1380.0) / view.z;
    vec4 body = vec4(0.0);
    if (born < 1.0) {
      vec2 q = bend(p, 1.0);
      vec3 c = mix(texture2D(plateA, plateUv(q)).rgb, texture2D(plateB, plateUv(q)).rgb, mixAB);
      float a = cut(c).a;
      c = mix(c, womb(c, q), a);
      body = vec4(c * a, a) * (1.0 - born);
    }
    if (born > 0.0) body += cut(texture2D(baby, plateUv(bend(p, 0.0))).rgb) * born;

    vec4 col = vec4(0.0);
    if (p.y > 1100.0) col = over(step_(p, footNear, footNearAt, 1.0), step_(p, footFar, footFarAt, 0.93));
    col = over(body, col);

    // The birth: light gathers in the womb, then rises with the baby into her arms
    vec2 g = (p - light) / mix(vec2(110.0, 130.0), vec2(330.0, 420.0), glow);
    float lit = min(1.0, glow * 1.15) * exp(-dot(g, g));
    col = over(vec4(vec3(1.0, 0.965, 0.935) * lit, lit), col);
    gl_FragColor = col;
  }
`;

function gait(phase) {
  phase -= Math.floor(phase);
  if (phase < STANCE) {
    const u = phase / STANCE;
    return { x: REACH * (1 - 2 * u), lift: 0, pitch: -13 * (1 - smooth(u, 0, 0.16)) + 27 * smooth(u, 0.68, 1) };
  }
  // The swing leaves and lands at floor speed, so the foot never jerks
  const u = (phase - STANCE) / (1 - STANCE);
  const v = ((-2 * REACH) / STANCE) * (1 - STANCE);
  const u2 = u * u;
  const u3 = u2 * u;
  const x = -REACH * (2 * u3 - 3 * u2 + 1) + v * (u3 - 2 * u2 + u) + REACH * (3 * u2 - 2 * u3) + v * (u3 - u2);
  return { x, lift: 17 * Math.sin(Math.PI * u) ** 1.5, pitch: 27 * (1 - smooth(u, 0, 0.55)) - 13 * smooth(u, 0.45, 1) };
}

// Screen position back to the foot photograph, rolling off the toe and landing on the heel
function placeFoot(phase, rows, at) {
  const { x, lift, pitch } = gait(phase);
  const a = (pitch * Math.PI) / 180;
  const c = Math.cos(a);
  const s = Math.sin(a);
  const [px, py] = pitch > 0 ? TOE : HEEL;
  const ox = px + MID + x - ANKLE_X;
  const oy = py - lift;
  rows[0].set(c, s, px - c * ox - s * oy);
  rows[1].set(-s, c, py + s * ox - c * oy);
  at.set(MID + x, lift);
}

export async function createMotherScene(canvas, box) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance' });
  const size = Math.min(window.innerWidth, window.innerHeight) < 640 ? 'sm' : 'lg';
  const loader = new TextureLoader();
  const load = async (name) => {
    const texture = await loader.loadAsync(`/mother/${name}.webp`);
    texture.generateMipmaps = false;
    texture.minFilter = LinearFilter;
    return texture;
  };
  const textures = [];
  const keep = (t) => (textures.push(t), t);

  let plates;
  let baby, foot, stages;
  try {
    [plates, stages, baby, foot] = await Promise.all([
      Promise.all(Array.from({ length: PLATES }, (_, i) => load(`${size}/${i}`).then(keep))),
      Promise.all(Array.from({ length: STAGES }, (_, i) => load(`womb/${i}`).then(keep))),
      ...[`${size}/baby`, 'foot'].map((n) => load(n).then(keep)),
    ]);
  } catch (error) {
    textures.forEach((t) => t.dispose());
    renderer.dispose();
    throw error;
  }
  foot.premultiplyAlpha = true;

  const uniforms = {
    plateA: { value: plates[0] },
    plateB: { value: plates[1] },
    baby: { value: baby },
    foot: { value: foot },
    innerA: { value: stages[0] },
    innerB: { value: stages[1] },
    stageMix: { value: 0 },
    turn: { value: 0 },
    view: { value: new Vector3() },
    zoom: { value: new Vector2(1, 1) },
    light: { value: new Vector2() },
    mixAB: { value: 0 },
    born: { value: 0 },
    phase: { value: 0 },
    glow: { value: 0 },
    wombOn: { value: 0 },
    beat: { value: 0 },
    time: { value: 0 },
    wombAt: { value: new Vector2() },
    wombR: { value: new Vector2() },
    footNear: { value: [new Vector3(), new Vector3()] },
    footFar: { value: [new Vector3(), new Vector3()] },
    footNearAt: { value: new Vector2() },
    footFarAt: { value: new Vector2() },
  };
  const material = new ShaderMaterial({
    uniforms,
    fragmentShader,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    premultipliedAlpha: true,
    transparent: true,
    depthTest: false,
  });
  const geometry = new PlaneGeometry(2, 2);
  const scene = new Scene().add(new Mesh(geometry, material));
  const camera = new OrthographicCamera();

  // Upload everything now rather than mid-scroll
  textures.forEach((t) => renderer.initTexture(t));

  let progress = 0;
  let raf = 0;
  let last = 0;
  let clock = 0;

  // Everything she does is a function of the scroll; only the womb keeps its own gentle pulse
  const tell = (p) => {
    const phase = REST + STRIDES * p;
    uniforms.phase.value = phase - Math.floor(phase);
    placeFoot(phase, uniforms.footNear.value, uniforms.footNearAt.value);
    placeFoot(phase + 0.5, uniforms.footFar.value, uniforms.footFarAt.value);

    const near = smooth(p, 0.08, 0.2) * (1 - smooth(p, 0.67, 0.79));
    uniforms.view.value.fromArray(WIDE.map((v, i) => v + (CLOSE[i] - v) * near));

    const grown = 3 * smooth(p, 0.14, 0.74);
    const at = (grown / 3) * (PLATES - 1);
    const i = Math.min(PLATES - 2, Math.floor(at));
    uniforms.plateA.value = plates[i];
    uniforms.plateB.value = plates[i + 1];
    uniforms.mixAB.value = at - i;
    const k = Math.min(2, Math.floor(grown));
    const between = (key) => WOMB[k][key] + (WOMB[k + 1][key] - WOMB[k][key]) * (grown - k);
    uniforms.wombAt.value.set(between('x'), between('y'));
    uniforms.wombR.value.set(between('rx'), between('ry'));

    // Each stage swells until the next takes over from it at the same size
    const stage = clamp((p - 0.18) / 0.44) * (STAGES - 1);
    const n = Math.min(STAGES - 2, Math.floor(stage));
    const t = stage - n;
    uniforms.innerA.value = stages[n];
    uniforms.innerB.value = stages[n + 1];
    uniforms.stageMix.value = smooth(t, 0.35, 0.75);
    uniforms.zoom.value.set(1 + 0.22 * t, 0.84 + 0.16 * t);
    uniforms.turn.value = HEAD_DOWN * smooth(p, 0.61, 0.76);
    uniforms.wombOn.value = smooth(p, 0.05, 0.15);

    const rise = smooth(p, 0.8, 0.87);
    uniforms.light.value.set(between('x') + (600 - between('x')) * rise, between('y') + (440 - between('y')) * rise);
    uniforms.born.value = smooth(p, 0.825, 0.865);
    uniforms.glow.value = smooth(p, 0.79, 0.845) * (1 - smooth(p, 0.855, 0.92));
  };

  const draw = (now) => {
    raf = requestAnimationFrame(draw);
    const dt = Math.min(50, now - last) / 1000;
    last = now;
    clock += dt;
    uniforms.time.value = clock;
    uniforms.beat.value = Math.max(0, Math.sin(clock * 5.2)) ** 3;
    tell(progress);
    renderer.render(scene, camera);
  };

  const resize = () => {
    const height = Math.min(box.clientHeight, box.clientWidth / ASPECT);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(Math.round(height * ASPECT), Math.round(height));
  };
  const resizing = new ResizeObserver(resize);
  resizing.observe(box);
  resize();

  // Rest while the hero is off screen
  const watching = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(raf);
    if (entry.isIntersecting) {
      last = performance.now();
      raf = requestAnimationFrame(draw);
    }
  });
  watching.observe(box);

  return {
    setProgress(p) {
      progress = p;
    },
    dispose() {
      cancelAnimationFrame(raf);
      resizing.disconnect();
      watching.disconnect();
      textures.forEach((t) => t.dispose());
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
