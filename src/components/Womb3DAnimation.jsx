import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  RotateCcw,
  Sparkles,
  Info,
  ChevronRight,
  Maximize2
} from 'lucide-react';

// Stages of the Child Birth & Fetal Development Cycle
const BIRTH_STAGES = [
  {
    stage: 1,
    title: 'Conception & Embryonic Inception',
    weeks: 'Weeks 4 – 8',
    sizeName: 'Sesame Seed to Raspberry',
    sizeMm: '8 – 16 mm',
    weight: '< 1 gram',
    bpm: 110,
    desc: 'The neural tube forms, the heart begins its rhythmic contractions, and tiny limb buds emerge within the protective amniotic vesicle.',
    fetalScale: 0.38,
    curlFactor: 1.35,
    rotationZ: 0.25,
    headRatio: 1.45,
    placentaOpacity: 0.45
  },
  {
    stage: 2,
    title: 'Early Fetal Morphology',
    weeks: 'Weeks 12 – 16',
    sizeName: 'Lemon to Avocado',
    sizeMm: '75 – 120 mm',
    weight: '100 – 140 g',
    bpm: 155,
    desc: 'Facial features become distinct, delicate fingers and toes separate, and the baby begins spontaneous swallow and breathing reflexes in amniotic fluid.',
    fetalScale: 0.65,
    curlFactor: 1.15,
    rotationZ: 0.1,
    headRatio: 1.25,
    placentaOpacity: 0.65
  },
  {
    stage: 3,
    title: 'Growth & Perceptual Awakening',
    weeks: 'Weeks 20 – 28',
    sizeName: 'Banana to Eggplant',
    sizeMm: '260 – 360 mm',
    weight: '600 – 1,000 g',
    bpm: 148,
    desc: 'Rapid brain development and sensory perception. The baby kicks vigorously, hears parents’ voices, and practices rapid eye movements (REM).',
    fetalScale: 0.95,
    curlFactor: 0.95,
    rotationZ: -0.15,
    headRatio: 1.1,
    placentaOpacity: 0.85
  },
  {
    stage: 4,
    title: 'Maternal-Fetal Alignment',
    weeks: 'Weeks 32 – 36',
    sizeName: 'Cantaloupe to Honeydew',
    sizeMm: '420 – 470 mm',
    weight: '1,800 – 2,600 g',
    bpm: 140,
    desc: 'Lungs mature rapidly with surfactant production. The baby begins rotating downward into the cephalic presentation, positioning for the birth canal.',
    fetalScale: 1.18,
    curlFactor: 0.85,
    rotationZ: -2.35, // Starts turning head-down
    headRatio: 1.0,
    placentaOpacity: 0.95
  },
  {
    stage: 5,
    title: 'Full Term & Labor Readiness',
    weeks: 'Weeks 37 – 40',
    sizeName: 'Watermelon / Full-Term Infant',
    sizeMm: '480 – 530 mm',
    weight: '3,000 – 3,800 g',
    bpm: 135,
    desc: 'Fully developed and resting head-down in the pelvic cradle. Maternal hormones signal labor commencement for a gentle, safe arrival.',
    fetalScale: 1.35,
    curlFactor: 0.8,
    rotationZ: -3.1415, // Complete head-down cephalic birth position
    headRatio: 0.95,
    placentaOpacity: 1.0
  }
];

export default function Womb3DAnimation() {
  const mountRef = useRef(null);
  const [activeStageIdx, setActiveStageIdx] = useState(2); // Default to Week 20-28
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [viewMode, setViewMode] = useState('warm'); // 'warm' | 'ultrasound' | 'cellular'
  const [showInfo, setShowInfo] = useState(true);

  // References for Three.js objects
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const fetusGroupRef = useRef(null);
  const wombMeshRef = useRef(null);
  const heartMeshRef = useRef(null);
  const cordMeshRef = useRef(null);
  const particlesRef = useRef(null);
  const lightsRef = useRef({});

  // Audio Context for synthesizing Doppler Fetal Heartbeat
  const audioCtxRef = useRef(null);
  const heartbeatTimerRef = useRef(null);

  const activeStage = BIRTH_STAGES[activeStageIdx];

  // ---------------------------------------------------------------------------
  // 1. Three.js Scene Setup & Anatomical Mesh Construction
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);
    cameraRef.current = camera;

    // Renderer with high visual fidelity
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // -------------------------------------------------------------------------
    // Lighting
    // -------------------------------------------------------------------------
    const ambientLight = new THREE.AmbientLight(0xffecd9, 0.9);
    scene.add(ambientLight);

    const mainKeyLight = new THREE.DirectionalLight(0xffeedd, 2.2);
    mainKeyLight.position.set(4, 5, 5);
    scene.add(mainKeyLight);

    const rimCyanLight = new THREE.PointLight(0x38bdf8, 2.8, 12);
    rimCyanLight.position.set(-4, -3, -2);
    scene.add(rimCyanLight);

    const warmUnderLight = new THREE.PointLight(0xf43f5e, 2.2, 10);
    warmUnderLight.position.set(2, -4, 2);
    scene.add(warmUnderLight);

    lightsRef.current = { ambientLight, mainKeyLight, rimCyanLight, warmUnderLight };

    // -------------------------------------------------------------------------
    // The Translucent Uterus / Mother's Womb Geometry
    // -------------------------------------------------------------------------
    // Pear-shaped organic womb envelope
    const wombGeo = new THREE.SphereGeometry(2.35, 64, 64);
    // Deform into natural uterine shape (wider at fundus/top, tapered at cervix/bottom)
    const pos = wombGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);

      // Pear taper: narrow at y < 0, broad at y > 0
      const taper = 1.0 + y * 0.16;
      x *= taper;
      z *= taper * 0.92;
      pos.setXYZ(i, x, y, z);
    }
    wombGeo.computeVertexNormals();

    const wombMat = new THREE.MeshPhysicalMaterial({
      color: 0x991b1b,
      transparent: true,
      opacity: 0.22,
      roughness: 0.28,
      metalness: 0.05,
      transmission: 0.75,
      ior: 1.34,
      reflectivity: 0.4,
      side: THREE.DoubleSide,
      depthWrite: false
    });

    const wombMesh = new THREE.Mesh(wombGeo, wombMat);
    scene.add(wombMesh);
    wombMeshRef.current = wombMesh;

    // Glowing Amniotic Inner Shell
    const innerAmnioticGeo = wombGeo.clone().scale(0.96, 0.96, 0.96);
    const innerAmnioticMat = new THREE.MeshBasicMaterial({
      color: 0xffedd5,
      transparent: true,
      opacity: 0.08,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending
    });
    const innerAmniotic = new THREE.Mesh(innerAmnioticGeo, innerAmnioticMat);
    scene.add(innerAmniotic);

    // Placenta Disc (Upper/Lateral uterine wall)
    const placentaGeo = new THREE.CylinderGeometry(0.85, 0.95, 0.22, 32);
    placentaGeo.rotateX(Math.PI / 3);
    placentaGeo.translate(1.15, 1.3, -0.6);
    const placentaMat = new THREE.MeshStandardMaterial({
      color: 0x881337,
      roughness: 0.7,
      metalness: 0.1,
      transparent: true,
      opacity: 0.85
    });
    const placentaMesh = new THREE.Mesh(placentaGeo, placentaMat);
    scene.add(placentaMesh);

    // -------------------------------------------------------------------------
    // The Fetal Anatomy Group (Articulated Head, Spine, Body, Limbs)
    // -------------------------------------------------------------------------
    const fetusGroup = new THREE.Group();
    scene.add(fetusGroup);
    fetusGroupRef.current = fetusGroup;

    // Fetal Skin Material (Warm translucent biological shader aesthetic)
    const fetalSkinMat = new THREE.MeshStandardMaterial({
      color: 0xfecdd3,
      roughness: 0.42,
      metalness: 0.08,
      bumpScale: 0.05
    });

    // 1. Fetal Head / Cranium
    const headGeo = new THREE.SphereGeometry(0.72, 48, 48);
    // Deform cranium slightly oval
    const hPos = headGeo.attributes.position;
    for (let i = 0; i < hPos.count; i++) {
      let y = hPos.getY(i);
      let z = hPos.getZ(i);
      if (y > 0) y *= 1.1; // Prominent forehead
      if (z < 0) z *= 1.08; // Occiput
      hPos.setY(i, y);
      hPos.setZ(i, z);
    }
    headGeo.computeVertexNormals();
    const headMesh = new THREE.Mesh(headGeo, fetalSkinMat);
    headMesh.position.set(0, 0.88, 0.15);
    headMesh.name = 'head';
    fetusGroup.add(headMesh);

    // Delicate Brow & Eye indentations
    const eyeSocketMat = new THREE.MeshBasicMaterial({ color: 0x9f1239, transparent: true, opacity: 0.25 });
    const leftEye = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 16), eyeSocketMat);
    leftEye.position.set(0.24, 0.82, 0.7);
    const rightEye = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 16), eyeSocketMat);
    rightEye.position.set(-0.24, 0.82, 0.7);
    fetusGroup.add(leftEye, rightEye);

    // 2. Torso / Curved Fetal Spine
    const torsoGeo = new THREE.CapsuleGeometry(0.55, 0.85, 24, 32);
    const torsoMesh = new THREE.Mesh(torsoGeo, fetalSkinMat);
    torsoMesh.position.set(0, -0.05, 0);
    torsoMesh.rotation.x = 0.22;
    fetusGroup.add(torsoMesh);

    // 3. Curved Spine Ridge
    const spineCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.75, -0.45),
      new THREE.Vector3(0, 0.35, -0.65),
      new THREE.Vector3(0, -0.15, -0.62),
      new THREE.Vector3(0, -0.65, -0.38)
    ]);
    const spineGeo = new THREE.TubeGeometry(spineCurve, 24, 0.08, 12, false);
    const spineMat = new THREE.MeshStandardMaterial({ color: 0xfb7185, roughness: 0.3 });
    const spineMesh = new THREE.Mesh(spineGeo, spineMat);
    fetusGroup.add(spineMesh);

    // 4. Arms (Tucked against chest in classic fetal pose)
    const armCurveL = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.48, 0.32, 0),
      new THREE.Vector3(0.56, 0.05, 0.38),
      new THREE.Vector3(0.22, -0.1, 0.52)
    ]);
    const armGeoL = new THREE.TubeGeometry(armCurveL, 20, 0.12, 12, false);
    const armL = new THREE.Mesh(armGeoL, fetalSkinMat);
    fetusGroup.add(armL);

    const armCurveR = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.48, 0.32, 0),
      new THREE.Vector3(-0.56, 0.05, 0.38),
      new THREE.Vector3(-0.22, -0.1, 0.52)
    ]);
    const armGeoR = new THREE.TubeGeometry(armCurveR, 20, 0.12, 12, false);
    const armR = new THREE.Mesh(armGeoR, fetalSkinMat);
    fetusGroup.add(armR);

    // 5. Legs (Curled upward at hips & knees)
    const legCurveL = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.38, -0.45, 0.1),
      new THREE.Vector3(0.55, -0.85, 0.35),
      new THREE.Vector3(0.25, -0.88, 0.65)
    ]);
    const legGeoL = new THREE.TubeGeometry(legCurveL, 24, 0.15, 12, false);
    const legL = new THREE.Mesh(legGeoL, fetalSkinMat);
    fetusGroup.add(legL);

    const legCurveR = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.38, -0.45, 0.1),
      new THREE.Vector3(-0.55, -0.85, 0.35),
      new THREE.Vector3(-0.25, -0.88, 0.65)
    ]);
    const legGeoR = new THREE.TubeGeometry(legCurveR, 24, 0.15, 12, false);
    const legR = new THREE.Mesh(legGeoR, fetalSkinMat);
    fetusGroup.add(legR);

    // 6. Beating Heart Inside Chest
    const heartGeo = new THREE.SphereGeometry(0.14, 24, 24);
    const heartMat = new THREE.MeshBasicMaterial({
      color: 0xff1e56,
      transparent: true,
      opacity: 0.85
    });
    const heartMesh = new THREE.Mesh(heartGeo, heartMat);
    heartMesh.position.set(0.06, 0.22, 0.42);
    fetusGroup.add(heartMesh);
    heartMeshRef.current = heartMesh;

    // Heart Light Pulse
    const heartLight = new THREE.PointLight(0xff1e56, 1.8, 3.5);
    heartLight.position.set(0.06, 0.22, 0.42);
    fetusGroup.add(heartLight);

    // -------------------------------------------------------------------------
    // Umbilical Cord (Spiral tube from placenta to fetal navel)
    // -------------------------------------------------------------------------
    const cordCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.15, 1.25, -0.55), // Placenta insertion
      new THREE.Vector3(0.85, 0.8, -0.1),
      new THREE.Vector3(0.7, 0.3, 0.25),
      new THREE.Vector3(0.45, -0.05, 0.4),
      new THREE.Vector3(0.08, -0.22, 0.52) // Fetal navel
    ]);
    const cordGeo = new THREE.TubeGeometry(cordCurve, 48, 0.075, 12, false);
    const cordMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.35,
      metalness: 0.15,
      emissive: 0x0284c7,
      emissiveIntensity: 0.3
    });
    const cordMesh = new THREE.Mesh(cordGeo, cordMat);
    scene.add(cordMesh);
    cordMeshRef.current = cordMesh;

    // -------------------------------------------------------------------------
    // Floating Amniotic Fluid Micro-Particles
    // -------------------------------------------------------------------------
    const particleCount = 280;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      // Confine inside womb sphere radius
      const r = Math.random() * 2.0;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particlePositions[i] = r * Math.sin(phi) * Math.cos(theta);
      particlePositions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
      particlePositions[i + 2] = r * Math.cos(phi);
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xfde047,
      size: 0.035,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
    particlesRef.current = particles;

    // -------------------------------------------------------------------------
    // Mouse / Touch 360° Drag & Orbit Interaction
    // -------------------------------------------------------------------------
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;
    let targetRotY = 0;
    let targetRotX = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      prevMouseX = e.clientX || (e.touches && e.touches[0].clientX);
      prevMouseY = e.clientY || (e.touches && e.touches[0].clientY);
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const clientX = e.clientX || (e.touches && e.touches[0].clientX);
      const clientY = e.clientY || (e.touches && e.touches[0].clientY);
      const deltaX = clientX - prevMouseX;
      const deltaY = clientY - prevMouseY;
      prevMouseX = clientX;
      prevMouseY = clientY;

      targetRotY += deltaX * 0.008;
      targetRotX += deltaY * 0.008;
      targetRotX = Math.max(Math.min(targetRotX, 0.6), -0.6);
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);

    container.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);

    // -------------------------------------------------------------------------
    // Animation Render Loop
    // -------------------------------------------------------------------------
    let animId;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth camera orbit rotation lerp
      scene.rotation.y += (targetRotY - scene.rotation.y) * 0.06;
      scene.rotation.x += (targetRotX - scene.rotation.x) * 0.06;

      // Gentle physiological floating motion of womb and baby
      if (wombMeshRef.current) {
        wombMeshRef.current.scale.y = 1.0 + Math.sin(t * 1.5) * 0.015;
        wombMeshRef.current.scale.x = 1.0 + Math.cos(t * 1.5) * 0.012;
      }

      if (fetusGroupRef.current) {
        fetusGroupRef.current.position.y = Math.sin(t * 1.2) * 0.06;
        fetusGroupRef.current.position.x = Math.cos(t * 0.9) * 0.04;
      }

      // Heartbeat pulse rhythm
      if (heartMeshRef.current) {
        const pulse = 1.0 + Math.pow(Math.sin(t * 7.5), 6) * 0.45;
        heartMeshRef.current.scale.set(pulse, pulse, pulse);
        heartLight.intensity = 1.2 + pulse * 1.2;
      }

      // Slow drift of amniotic fluid particles
      if (particlesRef.current) {
        particlesRef.current.rotation.y = t * 0.04;
        particlesRef.current.rotation.x = t * 0.02;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      container.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // ---------------------------------------------------------------------------
  // 2. Fetal Morphing Animation between Stages
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (!fetusGroupRef.current || !wombMeshRef.current) return;

    const stage = BIRTH_STAGES[activeStageIdx];
    const group = fetusGroupRef.current;

    // Smoothly scale and orient fetus based on gestational age
    const targetScale = stage.fetalScale;
    const targetRotZ = stage.rotationZ;

    // Animate scale and rotation smoothly
    let frameId;
    let step = 0;
    const animateMorph = () => {
      step += 0.05;
      const currentScale = group.scale.x;
      const newScale = THREE.MathUtils.lerp(currentScale, targetScale, 0.1);
      group.scale.set(newScale, newScale, newScale);

      const currentRotZ = group.rotation.z;
      group.rotation.z = THREE.MathUtils.lerp(currentRotZ, targetRotZ, 0.08);

      // Adjust head ratio if head mesh exists
      const head = group.getObjectByName('head');
      if (head) {
        const headTarget = stage.headRatio;
        head.scale.set(headTarget, headTarget, headTarget);
      }

      if (step < 1) {
        frameId = requestAnimationFrame(animateMorph);
      }
    };
    animateMorph();

    return () => cancelAnimationFrame(frameId);
  }, [activeStageIdx]);

  // ---------------------------------------------------------------------------
  // 3. View Mode Lighting & Shader Variations
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (!lightsRef.current || !wombMeshRef.current || !sceneRef.current) return;
    const { mainKeyLight, rimCyanLight, warmUnderLight, ambientLight } = lightsRef.current;

    if (viewMode === 'warm') {
      // Bioluminescent warm natural womb
      ambientLight.color.setHex(0xffecd9);
      mainKeyLight.color.setHex(0xffeedd);
      rimCyanLight.color.setHex(0x38bdf8);
      warmUnderLight.color.setHex(0xf43f5e);
      wombMeshRef.current.material.color.setHex(0x991b1b);
      wombMeshRef.current.material.opacity = 0.22;
    } else if (viewMode === 'ultrasound') {
      // 4D Clinical Ultrasound Hologram
      ambientLight.color.setHex(0x0f2b4c);
      mainKeyLight.color.setHex(0x38bdf8);
      rimCyanLight.color.setHex(0x0284c7);
      warmUnderLight.color.setHex(0x1e40af);
      wombMeshRef.current.material.color.setHex(0x0369a1);
      wombMeshRef.current.material.opacity = 0.35;
    } else if (viewMode === 'cellular') {
      // Luminous Golden Cellular Glow
      ambientLight.color.setHex(0xfef08a);
      mainKeyLight.color.setHex(0xfbbf24);
      rimCyanLight.color.setHex(0xf59e0b);
      warmUnderLight.color.setHex(0xd97706);
      wombMeshRef.current.material.color.setHex(0xb45309);
      wombMeshRef.current.material.opacity = 0.25;
    }
  }, [viewMode]);

  // ---------------------------------------------------------------------------
  // 4. Web Audio API Fetal Heartbeat Synthesizer (No external file needed)
  // ---------------------------------------------------------------------------
  const playHeartbeatSound = () => {
    if (isMuted) return;

    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      const bpm = activeStage.bpm;
      const intervalMs = (60 / bpm) * 1000;

      const triggerLubDub = () => {
        if (isMuted) return;
        const now = ctx.currentTime;

        // Lub (First lower thump)
        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(65, now);
        osc1.frequency.exponentialRampToValueAtTime(35, now + 0.08);
        gain1.gain.setValueAtTime(0.35, now);
        gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        osc1.connect(gain1);
        gain1.connect(ctx.destination);
        osc1.start(now);
        osc1.stop(now + 0.1);

        // Dub (Second sharp thump)
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(80, now + 0.11);
        osc2.frequency.exponentialRampToValueAtTime(45, now + 0.19);
        gain2.gain.setValueAtTime(0.28, now + 0.11);
        gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start(now + 0.11);
        osc2.stop(now + 0.21);
      };

      triggerLubDub();
      if (heartbeatTimerRef.current) clearInterval(heartbeatTimerRef.current);
      heartbeatTimerRef.current = setInterval(triggerLubDub, intervalMs);
    } catch (err) {
      console.warn('AudioContext error:', err);
    }
  };

  useEffect(() => {
    if (!isMuted) {
      playHeartbeatSound();
    } else {
      if (heartbeatTimerRef.current) clearInterval(heartbeatTimerRef.current);
    }
    return () => {
      if (heartbeatTimerRef.current) clearInterval(heartbeatTimerRef.current);
    };
  }, [isMuted, activeStageIdx]);

  // ---------------------------------------------------------------------------
  // 5. Automated Tour of Birth Stages
  // ---------------------------------------------------------------------------
  useEffect(() => {
    let timer;
    if (isPlaying) {
      timer = setInterval(() => {
        setActiveStageIdx((prev) => (prev + 1) % BIRTH_STAGES.length);
      }, 5000);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  return (
    <div className="relative w-full h-[520px] sm:h-[620px] lg:h-[720px] bg-gradient-to-b from-[#091526] via-[#0d1d36] to-[#070f1e] overflow-hidden select-none">
      
      {/* 3D WebGL Canvas Mount Container */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        title="Click & Drag to rotate 3D Womb in 360°"
      />

      {/* Top Floating Controls Ribbon */}
      <div className="absolute top-4 sm:top-6 left-4 sm:left-6 right-4 sm:right-6 flex items-center justify-between pointer-events-none z-20">
        
        {/* Title & Interactive Badge */}
        <div className="pointer-events-auto flex items-center gap-3">
          <div className="px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center gap-2 shadow-lg">
            <span className="w-2.5 h-2.5 rounded-full bg-hospital-cyan animate-pulse"></span>
            <span className="text-xs sm:text-sm font-bold tracking-wide">
              3D Child Birth Cycle &amp; Womb
            </span>
          </div>

          <span className="hidden md:inline-flex items-center gap-1.5 text-xs text-slate-300 bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm border border-white/10">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            Rotate 360° • Zoom • Real-Time Fetal Morphing
          </span>
        </div>

        {/* View Modes & Sound Toggles */}
        <div className="pointer-events-auto flex items-center gap-2">
          {/* Visual Mode Selector */}
          <div className="bg-black/40 backdrop-blur-md p-1 rounded-full border border-white/15 flex items-center gap-1 text-xs font-semibold">
            <button
              onClick={() => setViewMode('warm')}
              className={`px-3 py-1 rounded-full transition-all ${
                viewMode === 'warm'
                  ? 'bg-hospital-rose text-white shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Warm Womb
            </button>
            <button
              onClick={() => setViewMode('ultrasound')}
              className={`px-3 py-1 rounded-full transition-all ${
                viewMode === 'ultrasound'
                  ? 'bg-hospital-azure text-white shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              4D Ultrasound
            </button>
            <button
              onClick={() => setViewMode('cellular')}
              className={`px-3 py-1 rounded-full transition-all ${
                viewMode === 'cellular'
                  ? 'bg-amber-500 text-white shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Cellular
            </button>
          </div>

          {/* Doppler Heartbeat Sound Toggle */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md border transition-all ${
              !isMuted
                ? 'bg-hospital-rose text-white border-rose-400 shadow-lg animate-pulse'
                : 'bg-black/40 text-slate-300 border-white/15 hover:text-white'
            }`}
            title={isMuted ? 'Listen to Fetal Heartbeat' : 'Mute Heartbeat'}
            aria-label="Toggle Fetal Heartbeat Audio"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* Info toggle */}
          <button
            onClick={() => setShowInfo(!showInfo)}
            className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/15 text-slate-300 hover:text-white flex items-center justify-center transition-all"
            title="Toggle Clinical Details"
          >
            <Info className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Floating Clinical Data HUD (Left Side) */}
      {showInfo && (
        <div className="absolute top-20 sm:top-24 left-4 sm:left-6 max-w-xs sm:max-w-sm bg-black/55 backdrop-blur-xl border border-white/15 rounded-2xl p-5 text-white shadow-2xl transition-all duration-300 z-20 pointer-events-auto">
          <div className="flex items-center justify-between mb-2 pb-2 border-b border-white/10">
            <span className="text-[11px] font-mono tracking-widest text-hospital-cyan uppercase font-bold">
              Stage 0{activeStage.stage} of 05
            </span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-[11px] font-bold">
              {activeStage.weeks}
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-extrabold text-white leading-tight mb-2">
            {activeStage.title}
          </h3>

          <p className="text-xs text-slate-300 leading-relaxed mb-4">
            {activeStage.desc}
          </p>

          <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-white/10">
            <div className="bg-white/5 rounded-lg p-2">
              <span className="text-[10px] text-slate-400 block font-semibold">Size Equivalent</span>
              <span className="font-bold text-amber-300 text-xs">{activeStage.sizeName}</span>
            </div>
            <div className="bg-white/5 rounded-lg p-2">
              <span className="text-[10px] text-slate-400 block font-semibold">Est. Length</span>
              <span className="font-bold text-white text-xs">{activeStage.sizeMm}</span>
            </div>
            <div className="bg-white/5 rounded-lg p-2">
              <span className="text-[10px] text-slate-400 block font-semibold">Fetal Weight</span>
              <span className="font-bold text-white text-xs">{activeStage.weight}</span>
            </div>
            <div className="bg-white/5 rounded-lg p-2">
              <span className="text-[10px] text-slate-400 block font-semibold">Heart Rate</span>
              <span className="font-bold text-rose-400 text-xs flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping inline-block"></span>
                {activeStage.bpm} BPM
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Child Birth Cycle Stages Timeline Bar */}
      <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 z-20 pointer-events-auto">
        <div className="bg-black/60 backdrop-blur-xl border border-white/15 rounded-2xl p-3 sm:p-4 shadow-2xl flex flex-col gap-3">
          
          {/* Controls Bar: Play / Pause, Stage Pills, Next */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            
            <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-4 py-2 rounded-full bg-white text-hospital-darkest font-bold text-xs flex items-center gap-1.5 hover:bg-slate-200 shadow-md transition-all shrink-0"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                <span>{isPlaying ? 'Pause Cycle' : 'Auto Play Cycle'}</span>
              </button>

              <button
                onClick={() => {
                  setActiveStageIdx(0);
                  setIsPlaying(false);
                }}
                className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"
                title="Restart from Conception (Week 4)"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <span className="text-[11px] text-slate-400 hidden lg:inline">
                Click a stage or drag to explore fetal development inside the womb:
              </span>
            </div>

            {/* Stages Timeline Selector Pills */}
            <div className="flex items-center gap-1 sm:gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
              {BIRTH_STAGES.map((s, idx) => {
                const isActive = idx === activeStageIdx;
                return (
                  <button
                    key={s.stage}
                    onClick={() => {
                      setActiveStageIdx(idx);
                      setIsPlaying(false);
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 border ${
                      isActive
                        ? 'bg-hospital-cyan text-hospital-darkest border-hospital-cyan shadow-lg scale-105'
                        : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/15 hover:text-white'
                    }`}
                  >
                    <span>0{s.stage}</span>
                    <span className="hidden sm:inline font-semibold opacity-90">{s.weeks}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Linear Progress Indicator */}
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-hospital-cyan via-rose-400 to-amber-300 transition-all duration-500 rounded-full"
              style={{
                width: `${((activeStageIdx + 1) / BIRTH_STAGES.length) * 100}%`,
              }}
            ></div>
          </div>
        </div>
      </div>

    </div>
  );
}
