import { useMemo } from 'react';
import * as THREE from 'three';
import { useControls } from 'leva';

export function SkyGradient() {
  const { top, mid, bottom, glowColor, steep } = useControls(
    'Atmosphere',
    {
      top: { value: '#07090e', label: 'Zenith' },
      mid: { value: '#131824', label: 'Horizon' },
      bottom: { value: '#1f1b1d', label: 'Base' },
      glowColor: { value: '#2a3347', label: 'Studio Halo' },
      steep: { value: 1.6, min: 0.5, max: 6, step: 0.1, label: 'Gradient Steepness' },
    },
    { collapsed: true }
  );

  const uniforms = useMemo(
    () => ({
      uTop: { value: new THREE.Color(top) },
      uMid: { value: new THREE.Color(mid) },
      uBottom: { value: new THREE.Color(bottom) },
      uGlow: { value: new THREE.Color(glowColor) },
      uSteep: { value: steep },
    }),
    []
  );

  uniforms.uTop.value.set(top);
  uniforms.uMid.value.set(mid);
  uniforms.uBottom.value.set(bottom);
  uniforms.uGlow.value.set(glowColor);
  uniforms.uSteep.value = steep;

  return (
    <mesh scale={100}>
      <sphereGeometry args={[1, 32, 32]} />
      <shaderMaterial
        side={THREE.BackSide}
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={`
          varying vec3 vDir;
          void main() {
            vDir = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform vec3 uTop;
          uniform vec3 uMid;
          uniform vec3 uBottom;
          uniform vec3 uGlow;
          uniform float uSteep;
          varying vec3 vDir;
          void main() {
            float y = clamp(vDir.y * uSteep * 0.5 + 0.5, 0.0, 1.0);
            vec3 col = y < 0.5
              ? mix(uBottom, uMid, smoothstep(0.0, 0.5, y))
              : mix(uMid, uTop, smoothstep(0.5, 1.0, y));
            // Subtle studio halo behind center-right subject
            float halo = exp(-length(vDir.xy - vec2(0.14, 0.02)) * 3.8);
            col += uGlow * halo * 0.55;
            gl_FragColor = vec4(col, 1.0);
          }
        `}
      />
    </mesh>
  );
}
