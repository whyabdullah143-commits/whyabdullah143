import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export type GlobeFocus = 'overview' | 'pakistan' | 'us';

interface GlobeSceneProps {
  focus: GlobeFocus;
}

const _dummy = new THREE.Object3D();

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function latLngToVec3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

// Compute globe rotation Y/X so target lat/lng faces +Z viewer
function targetRotationForLatLng(lat: number, lng: number): { x: number; y: number } {
  const v = latLngToVec3(lat, lng, 1).normalize();
  const rotY = -Math.atan2(v.x, v.z);
  const rotX = Math.asin(THREE.MathUtils.clamp(v.y, -0.95, 0.95)) * 0.65;
  return { x: rotX, y: rotY };
}

export function GlobeScene({ focus }: GlobeSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const focusRef = useRef<GlobeFocus>(focus);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    focusRef.current = focus;
  }, [focus]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = container.clientWidth || 520;
    const height = container.clientHeight || 460;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
    camera.position.set(0, 0.4, 7.6);

    const ambient = new THREE.HemisphereLight('#C4D0E3', '#080C14', 0.9);
    const key = new THREE.DirectionalLight('#F5F7FA', 1.4);
    key.position.set(5, 5, 6);
    scene.add(ambient, key);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const RADIUS = 2.05;

    // Deep midnight inner core
    const coreGeo = new THREE.SphereGeometry(RADIUS - 0.03, 48, 36);
    const coreMat = new THREE.MeshStandardMaterial({
      color: '#0b1424',
      roughness: 0.72,
      metalness: 0.25,
      emissive: '#061523',
      emissiveIntensity: 0.55,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    globeGroup.add(coreMesh);

    // Subtle atmospheric Fresnel glow shell
    const haloGeo = new THREE.SphereGeometry(RADIUS + 0.14, 48, 36);
    const haloMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mv.xyz;
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vec3 n = normalize(vNormal);
          vec3 v = normalize(vViewPos);
          float rim = pow(clamp(0.72 - dot(n, -v), 0.0, 1.0), 2.8);
          gl_FragColor = vec4(0.0, 0.851, 0.773, rim * 0.42);
        }
      `,
    });
    globeGroup.add(new THREE.Mesh(haloGeo, haloMat));

    // Platinum latitude / longitude wireframe overlay
    const wireGeo = new THREE.SphereGeometry(RADIUS + 0.01, 24, 18);
    const wireMat = new THREE.MeshBasicMaterial({
      color: '#C4D0E3',
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

    // Fibonacci surface dot matrix via InstancedMesh
    const dotCount = isSoftwareGl ? 360 : 640;
    const dotGeo = new THREE.SphereGeometry(0.019, 6, 6);
    const dotMat = new THREE.MeshBasicMaterial({
      color: '#C4D0E3',
      transparent: true,
      opacity: 0.55,
    });
    const dots = new THREE.InstancedMesh(dotGeo, dotMat, dotCount);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < dotCount; i += 1) {
      const y = 1 - (i / (dotCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      _dummy.position.set(
        Math.cos(theta) * r * (RADIUS + 0.02),
        y * (RADIUS + 0.02),
        Math.sin(theta) * r * (RADIUS + 0.02),
      );
      _dummy.scale.setScalar(1);
      _dummy.updateMatrix();
      dots.setMatrixAt(i, _dummy.matrix);
    }
    dots.instanceMatrix.needsUpdate = true;
    dots.computeBoundingSphere();
    globeGroup.add(dots);

    // Geographic Beacons: Pakistan & United States
    const pkPos = latLngToVec3(30.3753, 69.3451, RADIUS + 0.05);
    const usPos = latLngToVec3(39.8283, -98.5795, RADIUS + 0.05);

    const makeBeacon = (pos: THREE.Vector3, colorHex: string) => {
      const group = new THREE.Group();
      group.position.copy(pos);
      const normal = pos.clone().normalize();
      group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);

      const core = new THREE.Mesh(
        new THREE.SphereGeometry(0.075, 16, 16),
        new THREE.MeshBasicMaterial({ color: colorHex }),
      );
      const ringA = new THREE.Mesh(
        new THREE.RingGeometry(0.11, 0.145, 32),
        new THREE.MeshBasicMaterial({
          color: colorHex,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.78,
        }),
      );
      const ringB = new THREE.Mesh(
        new THREE.RingGeometry(0.19, 0.215, 32),
        new THREE.MeshBasicMaterial({
          color: '#F5F7FA',
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.35,
        }),
      );
      group.add(core, ringA, ringB);
      return { group, ringA, ringB };
    };

    const pkBeacon = makeBeacon(pkPos, '#00D9C5');
    const usBeacon = makeBeacon(usPos, '#00D9C5');
    globeGroup.add(pkBeacon.group, usBeacon.group);

    // Elevated Great-Circle Bezier Arc connecting Pakistan <-> United States
    const midPoint = pkPos
      .clone()
      .add(usPos)
      .multiplyScalar(0.5)
      .normalize()
      .multiplyScalar(RADIUS * 1.65);

    const arcCurve = new THREE.QuadraticBezierCurve3(pkPos, midPoint, usPos);
    const arcTubeGeo = new THREE.TubeGeometry(arcCurve, 72, 0.016, 8, false);
    const arcTubeMat = new THREE.MeshBasicMaterial({
      color: '#00D9C5',
      transparent: true,
      opacity: 0.72,
    });
    globeGroup.add(new THREE.Mesh(arcTubeGeo, arcTubeMat));

    // Secondary softer orbital arc
    const midPointAlt = pkPos
      .clone()
      .add(usPos)
      .multiplyScalar(0.5)
      .normalize()
      .multiplyScalar(RADIUS * 1.48);
    const arcCurveAlt = new THREE.QuadraticBezierCurve3(pkPos, midPointAlt, usPos);
    const arcLineGeo = new THREE.BufferGeometry().setFromPoints(arcCurveAlt.getPoints(64));
    const arcLineMat = new THREE.LineBasicMaterial({
      color: '#F5F7FA',
      transparent: true,
      opacity: 0.25,
    });
    globeGroup.add(new THREE.Line(arcLineGeo, arcLineMat));

    // Traveling light packets along the arc
    const packets: THREE.Mesh[] = [];
    const packetGeo = new THREE.SphereGeometry(0.048, 10, 10);
    const packetMat = new THREE.MeshBasicMaterial({ color: '#F5F7FA' });
    for (let i = 0; i < 3; i += 1) {
      const m = new THREE.Mesh(packetGeo, packetMat);
      globeGroup.add(m);
      packets.push(m);
    }

    // Exterior orbital gyroscope ring
    const gyroRing = new THREE.Mesh(
      new THREE.TorusGeometry(RADIUS + 0.55, 0.008, 8, 128),
      new THREE.MeshBasicMaterial({ color: '#C4D0E3', transparent: true, opacity: 0.22 }),
    );
    gyroRing.rotation.x = Math.PI * 0.42;
    gyroRing.rotation.y = Math.PI * 0.14;
    scene.add(gyroRing);

    // Drag interaction state
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let dragOffsetY = 0;
    let dragOffsetX = 0;
    let userDraggedRecently = false;
    let frameId = 0;
    let disposed = false;

    const overviewTarget = targetRotationForLatLng(28, -12);
    const pkTarget = targetRotationForLatLng(30.3753, 69.3451);
    const usTarget = targetRotationForLatLng(39.8283, -98.5795);

    globeGroup.rotation.set(overviewTarget.x, overviewTarget.y, 0);

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      userDraggedRecently = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      dragOffsetY += dx * 0.0065;
      dragOffsetX = THREE.MathUtils.clamp(dragOffsetX + dy * 0.005, -0.75, 0.75);
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 520;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const el = renderer.domElement;
    el.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('resize', onResize);

    let lastFocus = focusRef.current;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 90);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 8);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 8);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (focusRef.current !== lastFocus) {
        lastFocus = focusRef.current;
        userDraggedRecently = false;
        dragOffsetX = 0;
        dragOffsetY = 0;
      }

      const activeTarget =
        focusRef.current === 'pakistan'
          ? pkTarget
          : focusRef.current === 'us'
            ? usTarget
            : overviewTarget;

      const gentleDrift =
        focusRef.current === 'overview' && !isDragging && !userDraggedRecently
          ? Math.sin(elapsed * 0.22) * 0.45
          : 0;

      const desiredX = activeTarget.x + dragOffsetX;
      const desiredY = activeTarget.y + dragOffsetY + gentleDrift;

      globeGroup.rotation.x = THREE.MathUtils.damp(globeGroup.rotation.x, desiredX, 3.8, delta);
      globeGroup.rotation.y = THREE.MathUtils.damp(globeGroup.rotation.y, desiredY, 3.8, delta);

      const targetZoom = focusRef.current === 'overview' ? 7.4 : 6.45;
      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZoom, 3.2, delta);

      // Animate beacon rings
      const pulse = 1 + Math.sin(elapsed * 2.4) * 0.18;
      pkBeacon.ringA.scale.setScalar(pulse);
      usBeacon.ringA.scale.setScalar(1 + Math.cos(elapsed * 2.4) * 0.18);
      pkBeacon.ringB.rotation.z = elapsed * 0.5;
      usBeacon.ringB.rotation.z = -elapsed * 0.5;

      // Move packets along Pakistan <-> US arc
      packets.forEach((p, idx) => {
        const t = (elapsed * 0.28 + idx / packets.length) % 1;
        arcCurve.getPointAt(t, p.position);
      });

      gyroRing.rotation.z = elapsed * 0.09;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      el.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh || (obj as THREE.Line).isLine) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
          const mats = Array.isArray(m.material) ? m.material : [m.material];
          mats.forEach((mat) => mat.dispose());
        }
      });
      renderer.dispose();
      if (el.parentNode === container) {
        container.removeChild(el);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div className="w-full h-[380px] md:h-[460px] rounded-2xl obsidian-panel flex flex-col items-center justify-center p-8 text-center">
        <div className="w-40 h-40 rounded-full border border-[#00D9C5]/35 flex items-center justify-center relative">
          <div className="w-28 h-28 rounded-full border border-[#C4D0E3]/25" />
          <span className="absolute top-6 right-7 text-xs font-mono-tabular text-[#00D9C5]">PK</span>
          <span className="absolute bottom-8 left-6 text-xs font-mono-tabular text-[#00D9C5]">US</span>
        </div>
        <p className="mt-6 text-sm text-[#C4D0E3]">Pakistan ↔ United States Digital Vision</p>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      data-cursor="Drag"
      className="w-full h-[360px] sm:h-[430px] lg:h-[500px] touch-none select-none cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D globe highlighting Pakistan and the United States"
    />
  );
}
