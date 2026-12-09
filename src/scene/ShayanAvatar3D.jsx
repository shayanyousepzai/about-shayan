import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useLoader, useThree } from '@react-three/fiber';
import { useControls } from 'leva';
import { STORY_POINTS } from '../data/portfolio';

const TOTAL_FRAMES = 250;

// Camera keyframes calibrated for a depth-sculpted 3D bust (keeps side angles cinematic without clipping)
const CAM_POS_KEYS = [
  new THREE.Vector3(0.0, 0.14, 4.25),   // Hero: balanced right framing with breathing room
  new THREE.Vector3(-0.68, 0.18, 3.6),  // CS: slight left orbit
  new THREE.Vector3(0.55, 0.06, 3.35),  // Applied AI: close editorial angle
  new THREE.Vector3(-0.52, -0.02, 3.25),// Designer Websites
  new THREE.Vector3(0.22, 0.12, 3.2),   // Connect
  new THREE.Vector3(0.0, 0.1, 3.95),    // Transition to Works
  new THREE.Vector3(0.0, 0.2, 4.6),     // Works pullback
];

const TARGET_KEYS = [
  new THREE.Vector3(-0.56, -0.02, 0.15),
  new THREE.Vector3(-0.62, 0.06, 0.15),
  new THREE.Vector3(-0.58, 0.02, 0.15),
  new THREE.Vector3(-0.6, -0.02, 0.15),
  new THREE.Vector3(-0.52, 0.06, 0.15),
  new THREE.Vector3(0.0, 0.0, 0.15),
  new THREE.Vector3(0.0, 0.05, 0.15),
];

function sampleCurve(keys, t) {
  const maxIdx = keys.length - 1;
  const scaled = THREE.MathUtils.clamp(t, 0, 1) * maxIdx;
  const i0 = Math.floor(scaled);
  const i1 = Math.min(i0 + 1, maxIdx);
  const alpha = THREE.MathUtils.smoothstep(scaled - i0, 0, 1);
  return new THREE.Vector3().lerpVectors(keys[i0], keys[i1], alpha);
}

export function ShayanAvatar3D({ focusRef, frameRef }) {
  const { camera } = useThree();

  const [colorTex, depthTex] = useLoader(THREE.TextureLoader, [
    './images/shayan-cutout.png',
    './images/shayan-depth.png',
  ]);

  useMemo(() => {
    colorTex.colorSpace = THREE.SRGBColorSpace;
    colorTex.anisotropy = 8;
    depthTex.colorSpace = THREE.NoColorSpace;
    depthTex.anisotropy = 4;
  }, [colorTex, depthTex]);

  const modelCtrl = useControls(
    '3D Portrait',
    {
      posX: { value: 0.36, min: -3, max: 3, step: 0.02 },
      posY: { value: -0.06, min: -3, max: 3, step: 0.02 },
      posZ: { value: 0.0, min: -3, max: 3, step: 0.02 },
      scale: { value: 1.05, min: 0.5, max: 2, step: 0.02 },
      depthStrength: { value: 0.52, min: 0.1, max: 1.2, step: 0.02 },
      rimIntensity: { value: 0.55, min: 0, max: 1.5, step: 0.05 },
      windAmp: { value: 0.012, min: 0, max: 0.05, step: 0.002 },
    },
    { collapsed: true }
  );

  const camCtrl = useControls(
    'Camera',
    {
      damping: { value: 0.1, min: 0.01, max: 0.6, step: 0.01 },
      dwell: { value: 0.35, min: 0, max: 0.49, step: 0.01 },
      parallax: { value: 5.5, min: 0, max: 12, step: 0.1 },
      parallaxEase: { value: 0.1, min: 0.01, max: 0.6, step: 0.01 },
      mobilePullback: { value: 1.28, min: 1, max: 2, step: 0.02 },
    },
    { collapsed: true }
  );

  const uniforms = useMemo(
    () => ({
      uMap: { value: colorTex },
      uDepth: { value: depthTex },
      uTime: { value: 0 },
      uDepthStrength: { value: modelCtrl.depthStrength },
      uRimIntensity: { value: modelCtrl.rimIntensity },
      uWindAmp: { value: modelCtrl.windAmp },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uTexel: { value: new THREE.Vector2(1 / 768, 1 / 1024) },
    }),
    [colorTex, depthTex]
  );

  uniforms.uDepthStrength.value = modelCtrl.depthStrength;
  uniforms.uRimIntensity.value = modelCtrl.rimIntensity;
  uniforms.uWindAmp.value = modelCtrl.windAmp;

  const groupRef = useRef();
  const mouse = useRef({ x: 0, y: 0 });
  const smoothMouse = useRef({ x: 0, y: 0 });
  const pointEls = useRef(null);
  const galleryEl = useRef(null);
  const currentFrame = useRef(0);
  const isMobile = useRef(
    typeof window !== 'undefined' &&
      (window.matchMedia?.('(pointer: coarse)').matches === true || window.innerWidth <= 640)
  );

  const tmpVec = useMemo(() => new THREE.Vector3(), []);
  const camQuat = useMemo(() => new THREE.Quaternion(), []);
  const camEuler = useMemo(() => new THREE.Euler(0, 0, 0, 'YXZ'), []);
  const lookMat = useMemo(() => new THREE.Matrix4(), []);

  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    uniforms.uTime.value += dt;

    // 1. Scroll timeline mapping
    if (!pointEls.current) {
      pointEls.current = STORY_POINTS.map((p) => document.querySelector(`[data-point="${p}"]`));
    }
    const pts = pointEls.current;
    const dwell = THREE.MathUtils.clamp(camCtrl.dwell, 0, 0.49);
    const easeDwell = (v) => {
      if (dwell <= 0) return v;
      if (v < dwell) return 0;
      if (v > 1 - dwell) return 1;
      return THREE.MathUtils.smoothstep((v - dwell) / (1 - 2 * dwell), 0, 1);
    };

    let stage = THREE.MathUtils.clamp(currentFrame.current / 50 - 1, -1, 3);
    if (pts && pts.length === STORY_POINTS.length && pts.every(Boolean)) {
      const triggerY = window.scrollY + window.innerHeight * 0.3;
      const ys = pts.map((el) => el.getBoundingClientRect().top + window.scrollY);
      if (triggerY <= ys[0]) {
        const span = Math.max(1, ys[0] - window.innerHeight * 0.3);
        stage = -1 + easeDwell(THREE.MathUtils.clamp(window.scrollY / span, 0, 1));
      } else if (triggerY >= ys[ys.length - 1]) {
        stage = ys.length - 1;
      } else {
        for (let i = 0; i < ys.length - 1; i++) {
          if (triggerY <= ys[i + 1]) {
            const frac = (triggerY - ys[i]) / Math.max(1, ys[i + 1] - ys[i]);
            stage = i + easeDwell(frac);
            break;
          }
        }
      }
    }

    let targetFrame = THREE.MathUtils.clamp(((stage + 1) / STORY_POINTS.length) * TOTAL_FRAMES, 0, TOTAL_FRAMES);
    if (!galleryEl.current) {
      galleryEl.current = document.querySelector('.wk-gallery');
    }
    if (galleryEl.current) {
      const vh = window.innerHeight;
      const top = galleryEl.current.getBoundingClientRect().top;
      const maxScroll = Math.max(0, galleryEl.current.offsetHeight - vh);
      if (top < vh) {
        if (top > 0) {
          targetFrame = TOTAL_FRAMES + 50 * THREE.MathUtils.clamp(1 - top / vh, 0, 1);
        } else {
          targetFrame = 300 + 50 * THREE.MathUtils.clamp(-top / Math.max(1, maxScroll), 0, 1);
        }
      }
    }

    const damp = 1 - Math.pow(camCtrl.damping, dt);
    const galleryBlend = THREE.MathUtils.smoothstep(targetFrame, TOTAL_FRAMES, 300);
    currentFrame.current += (targetFrame - currentFrame.current) * THREE.MathUtils.lerp(damp, 1, galleryBlend);
    if (frameRef) frameRef.current = currentFrame.current;

    // 2. Smooth mouse parallax
    const pEase = 1 - Math.pow(camCtrl.parallaxEase, dt);
    smoothMouse.current.x += (mouse.current.x - smoothMouse.current.x) * pEase;
    smoothMouse.current.y += (mouse.current.y - smoothMouse.current.y) * pEase;
    uniforms.uMouse.value.set(smoothMouse.current.x, smoothMouse.current.y);

    // 3. Camera positioning
    const normT = THREE.MathUtils.clamp(currentFrame.current / 300, 0, 1);
    const baseCamPos = sampleCurve(CAM_POS_KEYS, normT);
    const focusTarget = sampleCurve(TARGET_KEYS, normT);
    if (focusRef) focusRef.current.copy(focusTarget);

    const pRad = THREE.MathUtils.degToRad(camCtrl.parallax);
    camEuler.set(-smoothMouse.current.y * pRad, -smoothMouse.current.x * pRad, 0);
    camQuat.setFromEuler(camEuler);

    tmpVec.copy(baseCamPos).sub(focusTarget).applyQuaternion(camQuat);
    if (isMobile.current) tmpVec.multiplyScalar(camCtrl.mobilePullback);
    tmpVec.add(focusTarget);

    camera.position.copy(tmpVec);
    lookMat.lookAt(camera.position, focusTarget, camera.up);
    camera.quaternion.setFromRotationMatrix(lookMat);

    // 4. Subtle interactive 3D tilt + breathing on the bust
    if (groupRef.current) {
      groupRef.current.position.y = modelCtrl.posY + Math.sin(uniforms.uTime.value * 1.25) * 0.014;
      groupRef.current.position.x = isMobile.current ? 0 : modelCtrl.posX;
      if (!isMobile.current) {
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y,
          smoothMouse.current.x * 0.11,
          0.08
        );
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          -smoothMouse.current.y * 0.06,
          0.08
        );
      }
    }
  });

  // Portrait aspect ratio 768 x 1024 = 0.75
  const width = 2.05;
  const height = width / 0.75;

  return (
    <group
      ref={groupRef}
      position={[modelCtrl.posX, modelCtrl.posY, modelCtrl.posZ]}
      scale={modelCtrl.scale}
    >
      <mesh>
        <planeGeometry args={[width, height, 192, 256]} />
        <shaderMaterial
          transparent
          depthWrite={true}
          side={THREE.DoubleSide}
          uniforms={uniforms}
          vertexShader={`
            uniform sampler2D uDepth;
            uniform float uTime;
            uniform float uDepthStrength;
            uniform float uWindAmp;
            uniform vec2 uMouse;
            varying vec2 vUv;
            varying float vDepth;
            varying vec3 vViewPos;

            void main() {
              vUv = uv;
              float d = texture2D(uDepth, uv).r;
              vDepth = d;

              vec3 pos = position;
              // Real 3D relief displacement + subtle cylindrical torso wrap
              float curveBack = (uv.x - 0.5) * (uv.x - 0.5) * 0.42;
              pos.z += d * uDepthStrength - curveBack * step(0.02, d);

              // Subtle mouse parallax depth shift
              pos.x += uMouse.x * d * 0.035;
              pos.y += uMouse.y * d * 0.025;

              // Wind-flutter along hair crown & lower tee edges
              float hairBand = smoothstep(0.68, 0.9, uv.y);
              float clothBand = 1.0 - smoothstep(0.0, 0.35, uv.y);
              float flutter =
                  sin(pos.y * 6.0 + uTime * 2.8) * 0.6
                + sin(pos.x * 8.0 + uTime * 1.9) * 0.4;
              pos.x += flutter * uWindAmp * (hairBand * 0.9 + clothBand * 0.6) * d;
              pos.z += flutter * uWindAmp * 0.5 * (hairBand + clothBand) * d;

              vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
              vViewPos = -mvPosition.xyz;
              gl_Position = projectionMatrix * mvPosition;
            }
          `}
          fragmentShader={`
            uniform sampler2D uMap;
            uniform sampler2D uDepth;
            uniform float uDepthStrength;
            uniform float uRimIntensity;
            uniform vec2 uMouse;
            uniform vec2 uTexel;
            varying vec2 vUv;
            varying float vDepth;
            varying vec3 vViewPos;

            void main() {
              vec4 tex = texture2D(uMap, vUv);
              float cleanAlpha = smoothstep(0.18, 0.84, tex.a);
              if (cleanAlpha < 0.02) discard;

              // Finite-difference normal from depth map for real 3D lighting
              float dL = texture2D(uDepth, vUv - vec2(uTexel.x * 2.5, 0.0)).r;
              float dR = texture2D(uDepth, vUv + vec2(uTexel.x * 2.5, 0.0)).r;
              float dD = texture2D(uDepth, vUv - vec2(0.0, uTexel.y * 2.5)).r;
              float dU = texture2D(uDepth, vUv + vec2(0.0, uTexel.y * 2.5)).r;

              vec3 N = normalize(vec3((dL - dR) * uDepthStrength * 4.5, (dD - dU) * uDepthStrength * 4.5, 1.0));
              vec3 V = normalize(vViewPos);

              // Studio key & cool rim lighting
              vec3 keyDir = normalize(vec3(0.55 + uMouse.x * 0.25, 0.6 + uMouse.y * 0.2, 0.8));
              vec3 rimDir = normalize(vec3(-0.75, 0.35, 0.35));

              float keyDiff = max(dot(N, keyDir), 0.0);
              float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.8);

              // Suppress bright wall color contamination on semi-transparent hair fringe pixels
              float fringe = smoothstep(0.25, 0.85, tex.a);
              vec3 baseCol = mix(tex.rgb * 0.38, tex.rgb, fringe);

              vec3 col = baseCol * (0.86 + keyDiff * 0.22);
              // Cool slate-indigo rim highlight around solid inner silhouette
              col += vec3(0.45, 0.62, 0.92) * fresnel * uRimIntensity * 0.45 * fringe * smoothstep(0.08, 0.45, vDepth);
              // Warm key accent
              col += vec3(1.0, 0.86, 0.74) * max(dot(N, rimDir), 0.0) * 0.06 * fringe;

              // Smooth bottom atmospheric melt into the obsidian base
              float bottomEdge = smoothstep(0.04, 0.26, vUv.y);
              float alpha = cleanAlpha * bottomEdge;

              gl_FragColor = vec4(col, alpha);
            }
          `}
        />
      </mesh>
    </group>
  );
}
