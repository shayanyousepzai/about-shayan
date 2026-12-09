import { Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { EffectComposer, Bloom, DepthOfField } from '@react-three/postprocessing';
import { useControls } from 'leva';
import { SkyGradient } from './SkyGradient';
import { ShayanAvatar3D } from './ShayanAvatar3D';

function FloatingMotes() {
  const ref = useRef();
  const count = 90;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 6.5;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 4.5;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 3.5 - 0.5;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.018;
      ref.current.rotation.x += delta * 0.008;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.018}
        color="#d8e0f0"
        transparent
        opacity={0.35}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function PostEffects({ focusRef, frameRef }) {
  const dofRef = useRef();
  const ctrl = useControls(
    'Postprocessing',
    {
      bloomIntensity: { value: 0.22, min: 0, max: 2, step: 0.02 },
      bloomThreshold: { value: 0.92, min: 0, max: 1, step: 0.01 },
      dof: true,
      startBokeh: { value: 1.6, min: 0, max: 12, step: 0.1 },
      startRange: { value: 3.5, min: 0.1, max: 10, step: 0.1 },
      focusBokeh: { value: 4.5, min: 0, max: 12, step: 0.1 },
      focusRange: { value: 0.65, min: 0.05, max: 10, step: 0.05 },
      startBlendFrame: { value: 48, min: 1, max: 250, step: 1 },
      endBlendFrame: { value: 200, min: 1, max: 250, step: 1 },
    },
    { collapsed: true }
  );

  useFrame(() => {
    if (!dofRef.current || !ctrl.dof) return;
    const f = frameRef.current || 0;
    const span = Math.max(1, ctrl.endBlendFrame - ctrl.startBlendFrame);
    const t = THREE.MathUtils.smoothstep((f - ctrl.startBlendFrame) / span, 0, 1);
    dofRef.current.bokehScale = THREE.MathUtils.lerp(ctrl.startBokeh, ctrl.focusBokeh, t);
    if (dofRef.current.circleOfConfusionMaterial) {
      dofRef.current.circleOfConfusionMaterial.focusRange = THREE.MathUtils.lerp(
        ctrl.startRange,
        ctrl.focusRange,
        t
      );
    }
  });

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={ctrl.bloomIntensity}
        luminanceThreshold={ctrl.bloomThreshold}
        mipmapBlur
      />
      {ctrl.dof && (
        <DepthOfField
          ref={dofRef}
          target={focusRef.current}
          focalLength={0.035}
          bokehScale={ctrl.startBokeh}
        />
      )}
    </EffectComposer>
  );
}

export function SceneCanvas() {
  const focusRef = useRef(new THREE.Vector3(-0.42, 0.02, 0.15));
  const frameRef = useRef(0);

  return (
    <div className="scene-bg">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0.0, 0.08, 3.65], fov: 38, near: 0.1, far: 500 }}
        gl={{
          antialias: true,
          stencil: false,
          depth: true,
          toneMapping: THREE.ACESFilmicToneMapping,
        }}
      >
        <color attach="background" args={['#07090e']} />
        <Suspense fallback={null}>
          <SkyGradient />
          <FloatingMotes />
          <ShayanAvatar3D focusRef={focusRef} frameRef={frameRef} />
          <PostEffects focusRef={focusRef} frameRef={frameRef} />
        </Suspense>
      </Canvas>
    </div>
  );
}
