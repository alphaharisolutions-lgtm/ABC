"use client";

import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Phone, CheckCircle2, Heart, Sparkles, ShieldCheck } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';

const VERTEX_SHADER = `
attribute vec2 position;
varying vec2 v_uv;
void main() {
  v_uv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;
varying vec2 v_uv;

uniform vec2 u_resolution;
uniform float u_time;
uniform float u_seed;
uniform float u_waveSpeed;
uniform float u_waveFreqX;
uniform float u_waveFreqY;
uniform float u_waveAngle;
uniform float u_waveAmplitude;
uniform float u_maskSoftness;
uniform float u_blendAmount;
uniform vec3 u_colors[4];

#define S(a,b,t) smoothstep(a,b,t)

mat2 Rot(float a) {
  float s = sin(a), c = cos(a);
  return mat2(c, -s, s, c);
}

vec2 hash(vec2 p) {
  float s = u_seed;
  vec2 k1 = vec2(2127.1 + s * 13.37, 81.17 + s * 7.31);
  vec2 k2 = vec2(1269.5 + s * 11.13, 283.37 + s * 5.79);
  p = vec2(dot(p, k1), dot(p, k2));
  return fract(sin(p) * (43758.5453 + s * 1.618));
}

float noise(in vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float n = mix(
    mix(dot(-1.0 + 2.0 * hash(i), f),
        dot(-1.0 + 2.0 * hash(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), u.x),
    mix(dot(-1.0 + 2.0 * hash(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)),
        dot(-1.0 + 2.0 * hash(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), u.x),
    u.y
  );
  return 0.5 + 0.5 * n;
}

vec3 getColor(int idx) {
  if (idx == 0) return u_colors[0];
  if (idx == 1) return u_colors[1];
  if (idx == 2) return u_colors[2];
  return u_colors[3];
}

float seedF(float base) {
  return base * (1.0 + 0.5 * sin(u_seed * 3.17 + base));
}

vec2 warpUV(vec2 uv) {
  float t = u_time * u_waveSpeed;

  float angleOffset = sin(u_seed * 2.73) * 30.0;
  mat2 dirRot = Rot(radians(u_waveAngle + angleOffset));
  vec2 ruv = dirRot * uv;

  float fxMod = seedF(u_waveFreqX);
  float fyMod = seedF(u_waveFreqY);

  float phaseX = fract(sin(u_seed * 7.19) * 437.58) * 6.2832;
  float phaseY = fract(cos(u_seed * 3.41) * 291.37) * 6.2832;

  // Core wave with seed-dependent harmonics
  float harmonic = sin(u_seed * 1.23) * 0.5;
  float a = fyMod * ruv.y - sin(ruv.x * fxMod + ruv.y - t + phaseX);
  a += harmonic * sin(ruv.x * fxMod * 2.0 + ruv.y * 0.5 + t * 0.7 + phaseY);

  a = smoothstep(
    cos(a) * u_maskSoftness,
    sin(a) * u_maskSoftness + 3.0,
    cos(a - fyMod * ruv.y) - sin(a - fxMod * ruv.x)
  );

  a *= u_waveAmplitude;
  uv = cos(a) * uv + sin(a) * vec2(-uv.y, uv.x);
  return uv;
}

void main() {
  vec2 fragCoord = v_uv * u_resolution;
  vec2 uv = fragCoord / u_resolution.xy;
  float ratio = u_resolution.x / u_resolution.y;
  float t = u_time * u_waveSpeed;

  vec2 tuv = uv - 0.5;

  vec2 seedShift = vec2(sin(u_seed * 4.37), cos(u_seed * 5.91)) * 100.0;
  float degree = noise(vec2(t * 0.1, tuv.x * tuv.y) + seedShift);
  tuv.y *= 1.0 / ratio;
  tuv *= Rot(radians((degree - 0.5) * 720.0 + 180.0));
  tuv.y *= ratio;

  vec2 uv2 = (fragCoord * 2.0 - u_resolution.xy) / (u_resolution.x + u_resolution.y) * 2.0;
  float preRotAngle = fract(sin(u_seed * 5.63) * 173.29) * 6.2832;
  uv2 *= Rot(preRotAngle);
  vec2 warped = warpUV(uv2) * 0.5 + 0.5;

  vec2 blendUV = mix(tuv, warped - 0.5, u_blendAmount);

  float layerRot1 = -5.0 + sin(u_seed * 1.83) * 20.0;
  float layerRot2 = 10.0 + cos(u_seed * 2.47) * 20.0;

  vec3 c0 = getColor(0);
  vec3 c1 = getColor(1);
  vec3 c2 = getColor(2);
  vec3 c3 = getColor(3);

  vec3 layer1 = mix(c0, c2, S(-0.3, 0.3, (blendUV * Rot(radians(layerRot1))).x));
  vec3 layer2 = mix(c3, c1, S(-0.3, 0.3, (blendUV * Rot(radians(layerRot2))).x));
  vec3 col = mix(layer1, layer2, S(0.3, -0.3, blendUV.y));

  col = mix(col, col * col + 0.5 * sqrt(col), 0.3);

  gl_FragColor = vec4(col, 1.0);
}
`;

/**
 * ShaderCanvas - Real-time WebGL Wave Gradient Shader
 */
function ShaderCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      depth: false,
      powerPreference: 'low-power',
    });

    if (!gl) return;

    // Compile Shader helper
    const createShader = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.warn('Shader compile error:', gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vert = createShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const frag = createShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vert || !frag) return;

    const program = gl.createProgram();
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn('Program link error:', gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    // Quad geometry: 2 triangles
    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    // Uniforms
    const uResLoc = gl.getUniformLocation(program, 'u_resolution');
    const uTimeLoc = gl.getUniformLocation(program, 'u_time');
    const uSeedLoc = gl.getUniformLocation(program, 'u_seed');
    const uWaveSpeedLoc = gl.getUniformLocation(program, 'u_waveSpeed');
    const uWaveFreqXLoc = gl.getUniformLocation(program, 'u_waveFreqX');
    const uWaveFreqYLoc = gl.getUniformLocation(program, 'u_waveFreqY');
    const uWaveAngleLoc = gl.getUniformLocation(program, 'u_waveAngle');
    const uWaveAmpLoc = gl.getUniformLocation(program, 'u_waveAmplitude');
    const uMaskSoftLoc = gl.getUniformLocation(program, 'u_maskSoftness');
    const uBlendLoc = gl.getUniformLocation(program, 'u_blendAmount');
    const uColorsLoc = gl.getUniformLocation(program, 'u_colors');

    // Shader Offer Banner palette:
    // rgb(255, 254, 254), rgb(252, 215, 235), rgb(255, 201, 230), rgb(226, 158, 255)
    const colorValues = new Float32Array([
      255 / 255, 254 / 255, 254 / 255, // 0: White
      252 / 255, 215 / 255, 235 / 255, // 1: Blush Pink
      255 / 255, 201 / 255, 230 / 255, // 2: Rose Petal
      226 / 255, 158 / 255, 255 / 255, // 3: Lavender Lilac
    ]);

    gl.uniform1f(uSeedLoc, 32.0);
    gl.uniform1f(uWaveSpeedLoc, 1.5);
    gl.uniform1f(uWaveFreqXLoc, 0.9);
    gl.uniform1f(uWaveFreqYLoc, 6.0);
    gl.uniform1f(uWaveAngleLoc, 105.0);
    gl.uniform1f(uWaveAmpLoc, 2.1);
    gl.uniform1f(uMaskSoftLoc, 0.74);
    gl.uniform1f(uBlendLoc, 0.54);
    gl.uniform3fv(uColorsLoc, colorValues);

    let rafId = 0;
    let startTime = performance.now();
    let isVisible = true;

    const resize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
        gl.uniform2f(uResLoc, width, height);
      }
    };

    resize();
    const resObs = new ResizeObserver(resize);
    resObs.observe(canvas);

    const intObs = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible && !rafId) {
        rafId = requestAnimationFrame(render);
      }
    });
    intObs.observe(canvas);

    const render = (time) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      const elapsed = (time - startTime) * 0.001;
      gl.uniform1f(uTimeLoc, elapsed);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      resObs.disconnect();
      intObs.disconnect();
      gl.deleteBuffer(posBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full block select-none pointer-events-none"
      style={{ display: 'block' }}
    />
  );
}

/**
 * ShaderOfferBanner - Framer Shader Offer Banner Edition
 * Matches https://www.framer.com/marketplace/components/shader-offer-banner/
 */
export default function ShaderOfferBanner() {
  const { navigate } = useNavigation();

  return (
    <section className="py-6 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden select-none">
      
      {/* Background Ambience Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[340px] bg-gradient-to-r from-pink-100/40 via-rose-100/30 to-purple-100/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-[1174px] mx-auto">
        
        {/* =============================================================
            PREMIUM SHADER OFFER CARD (Sleek Reduced Height)
            Border: 2px rgb(255, 201, 255)
            Background: linear-gradient(166deg, #fff 0%, rgba(255,216,237,0.3) 50%, #fff 100%)
            ============================================================= */}
        <div className="relative rounded-[26px] sm:rounded-[34px] overflow-hidden border-2 border-[rgb(255,201,255)] bg-gradient-to-br from-white via-[rgba(255,216,237,0.3)] to-white shadow-[0_20px_50px_-15px_rgba(230,67,148,0.12)] min-h-[360px] sm:min-h-[380px] lg:min-h-[390px] xl:min-h-[400px] flex flex-col lg:flex-row items-center justify-between">
          
          {/* Real-time WebGL Wave Gradient Shader Canvas in Background */}
          <div className="absolute inset-[2px] rounded-[24px] sm:rounded-[32px] overflow-hidden pointer-events-none z-0">
            <ShaderCanvas />
          </div>

          {/* LEFT CONTENT COLUMN */}
          <div className="relative z-10 w-full lg:w-[54%] py-5 sm:py-8 lg:py-8 px-4 sm:px-8 lg:px-10 xl:px-12 flex flex-col justify-between items-start gap-3 sm:gap-4">
            
            <div className="space-y-2.5 sm:space-y-3">
              
              {/* Top Tag Pill */}
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-[rgba(230,67,148,0.42)] shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e64394] animate-pulse" />
                <span className="text-[10px] sm:text-[12px] font-bold uppercase tracking-[1.4px] text-[#e64394]">
                  PREMIER BIRTH CARE
                </span>
              </div>

              {/* Main Heading */}
              <h2 className="text-xl sm:text-3xl lg:text-[34px] xl:text-[38px] font-bold text-slate-900 tracking-tight leading-[1.18] sm:leading-[1.14]">
                Take the next step towards a healthier tomorrow.
              </h2>

              {/* Subtitle Description */}
              <p className="text-slate-600 text-xs sm:text-sm lg:text-[14.5px] leading-relaxed max-w-md font-normal">
                Book your appointment or talk to our care team today. Expert maternity, gentle painless birth, and 24/7 Level-III NICU care for you and your baby.
              </p>

            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto pt-1">
              
              {/* Primary Black CTA with glowing rose shadow */}
              <button
                onClick={() => navigate('/contact')}
                className="group inline-flex items-center justify-center gap-2.5 sm:gap-3 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl font-semibold text-xs sm:text-sm text-white bg-black hover:bg-slate-900 shadow-[0_0_20px_0_rgba(253,208,234,0.7)] hover:shadow-[0_0_26px_0_rgba(230,67,148,0.5)] transition-all duration-300 transform hover:scale-[1.02] cursor-pointer select-none"
              >
                <span>Book Appointment</span>
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white/20 flex items-center justify-center transition-transform group-hover:translate-x-1">
                  <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" />
                </span>
              </button>

              {/* Secondary Phone Call Button */}
              <a
                href="tel:+917075800414"
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-white/80 hover:bg-white border border-pink-200/80 text-slate-800 font-semibold text-xs sm:text-sm transition-all shadow-sm hover:shadow"
              >
                <Phone className="w-3.5 h-3.5 text-[#e64394]" />
                <span>+91 70758 00414</span>
              </a>

            </div>

          </div>

          {/* RIGHT VISUAL AREA - Anchored flush to bottom & right edges */}
          <div className="relative lg:static w-full lg:w-[46%] flex items-end justify-end min-h-[230px] sm:min-h-[340px] lg:min-h-0 pointer-events-none overflow-hidden sm:overflow-visible">
            
            {/* Clasping Hands CTA Image - Nudged slightly past the edge */}
            <img
              src="/cta.png"
              alt="Care at ABC Hospital"
              className="absolute -bottom-1 sm:-bottom-2 lg:-bottom-2.5 -right-1 sm:-right-1 lg:-right-1.5 xl:-right-2 w-auto h-[230px] sm:h-[360px] md:h-[375px] lg:h-[385px] xl:h-[395px] max-w-none object-contain object-right-bottom filter drop-shadow-[-14px_18px_36px_rgba(230,67,148,0.22)] select-none pointer-events-none z-10 transition-transform duration-500 hover:scale-[1.02]"
              draggable={false}
            />

            {/* FLOATING FROSTED GLASS STAT CARD 1 (Top Left of Hands) */}
            <div
              className="absolute top-2 sm:top-5 lg:top-6 right-2 sm:right-auto sm:left-[45%] lg:left-auto lg:right-[330px] xl:right-[370px] bg-white/85 backdrop-blur-md rounded-xl sm:rounded-2xl p-2 sm:p-3.5 shadow-sm sm:shadow-[0_12px_32px_rgba(0,0,0,0.06)] border border-white/80 max-w-[135px] sm:max-w-[210px] z-20 pointer-events-auto"
              style={{
                animation: 'floatingCard 3.5s ease-in-out infinite alternate',
              }}
            >
              <style>{`
                @keyframes floatingCard {
                  0% { transform: translateY(0px) rotate(0deg); }
                  100% { transform: translateY(-8px) rotate(-1deg); }
                }
              `}</style>

              {/* Card Header with Checkmark Icon */}
              <div className="flex items-center gap-1.5 sm:gap-2 mb-1">
                <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-pink-100/80 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#e64394]" />
                </div>
                <span className="text-[9.5px] sm:text-[11px] font-semibold text-slate-600 tracking-tight">
                  Care Excellence
                </span>
              </div>

              {/* Big Stat Value */}
              <div className="text-sm sm:text-xl font-bold text-slate-900 leading-tight">
                100% Gentle Care
              </div>

              {/* Subtext */}
              <div className="text-[9px] sm:text-[11px] text-slate-500 font-medium mt-0.5">
                Painless Birth Suites
              </div>
            </div>

            {/* FLOATING MINI-BADGE 2 (Bottom Right) */}
            <div
              className="absolute bottom-2 sm:bottom-5 right-2 sm:right-6 lg:right-7 bg-white/90 backdrop-blur-md rounded-xl sm:rounded-2xl p-2 sm:p-3.5 shadow-sm sm:shadow-[0_12px_32px_rgba(0,0,0,0.08)] border border-white/80 flex items-center gap-2 sm:gap-2.5 z-20 pointer-events-auto"
              style={{
                animation: 'floatingCardReverse 4s ease-in-out infinite alternate',
              }}
            >
              <style>{`
                @keyframes floatingCardReverse {
                  0% { transform: translateY(0px); }
                  100% { transform: translateY(7px); }
                }
              `}</style>
              <div className="w-5 h-5 sm:w-7 sm:h-7 rounded-lg sm:rounded-xl bg-gradient-to-tr from-[#e64394] to-pink-400 flex items-center justify-center text-white shadow-sm shrink-0">
                <Heart className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 fill-white" />
              </div>
              <div>
                <div className="text-[10px] sm:text-[11.5px] font-bold text-slate-900 leading-tight">
                  Level-III NICU
                </div>
                <div className="text-[8.5px] sm:text-[9.5px] text-slate-500 leading-tight mt-0.5">
                  24/7 Critical Care
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
