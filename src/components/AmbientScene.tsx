import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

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

export function AmbientScene() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setFallbackActive(true);
      return;
    }

    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: true,
      });
    } catch {
      setFallbackActive(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = false;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#080C14');
    scene.fog = new THREE.FogExp2('#080C14', 0.042);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 120);
    camera.position.set(0, 0.4, 14);

    // Warm/cool cinematic three-point lighting
    const hemiLight = new THREE.HemisphereLight('#8db4d9', '#080C14', 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#F5F7FA', 1.65);
    keyLight.position.set(8, 10, 9);
    scene.add(keyLight);

    const tealRim = new THREE.PointLight('#00D9C5', 14, 34, 1.5);
    tealRim.position.set(-7, 3, 5);
    scene.add(tealRim);

    const navyFill = new THREE.PointLight('#2b5c9e', 10, 32, 1.6);
    navyFill.position.set(9, -4, 4);
    scene.add(navyFill);

    // --- Composite Floating Metallic Sculpture Group ---
    const heroSculpture = new THREE.Group();
    heroSculpture.position.set(3.2, 0.25, -4.5);
    scene.add(heroSculpture);

    // Liquid metallic sphere with vertex wave displacement shader extension
    const liquidGeo = new THREE.IcosahedronGeometry(1.75, 4);
    const liquidMat = new THREE.MeshPhysicalMaterial({
      color: '#111D30',
      metalness: 0.92,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      emissive: '#002c2a',
      emissiveIntensity: 0.35,
    });
    const liquidUniforms = { uTime: { value: 0 } };
    liquidMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = liquidUniforms.uTime;
      shader.vertexShader = 'uniform float uTime;\n' + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        float waveA = sin(position.x * 2.2 + uTime * 0.9) * cos(position.y * 1.9 - uTime * 0.7);
        float waveB = sin(position.z * 2.6 + uTime * 0.65);
        transformed += normal * ((waveA * 0.08) + (waveB * 0.045));
        `,
      );
    };
    const liquidMesh = new THREE.Mesh(liquidGeo, liquidMat);
    heroSculpture.add(liquidMesh);

    // Wireframe platinum shell overlay
    const wireGeo = new THREE.IcosahedronGeometry(2.15, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: '#C4D0E3',
      wireframe: true,
      transparent: true,
      opacity: 0.09,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    heroSculpture.add(wireMesh);

    // Three orbital metallic rings with varied roughness
    const ringConfigs = [
      { radius: 2.85, tube: 0.025, color: '#00D9C5', opacity: 0.75, rx: 1.15, ry: 0.35 },
      { radius: 3.35, tube: 0.018, color: '#C4D0E3', opacity: 0.42, rx: 0.45, ry: 1.05 },
      { radius: 3.9, tube: 0.012, color: '#00D9C5', opacity: 0.25, rx: 1.48, ry: -0.5 },
    ];
    const ringMeshes: THREE.Mesh[] = [];
    ringConfigs.forEach((cfg) => {
      const rGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 12, 96);
      const rMat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        metalness: 0.95,
        roughness: 0.22,
        emissive: cfg.color === '#00D9C5' ? '#00D9C5' : '#080C14',
        emissiveIntensity: cfg.color === '#00D9C5' ? 0.55 : 0,
        transparent: true,
        opacity: cfg.opacity,
      });
      const ring = new THREE.Mesh(rGeo, rMat);
      ring.rotation.set(cfg.rx, cfg.ry, 0);
      heroSculpture.add(ring);
      ringMeshes.push(ring);
    });

    // Satellite beveled nodes (composite metallic accents)
    const satGroup = new THREE.Group();
    const satGeo = new THREE.OctahedronGeometry(0.16, 0);
    const satMat = new THREE.MeshPhysicalMaterial({
      color: '#F5F7FA',
      metalness: 0.9,
      roughness: 0.14,
      emissive: '#00D9C5',
      emissiveIntensity: 0.35,
    });
    for (let i = 0; i < 6; i += 1) {
      const sat = new THREE.Mesh(satGeo, satMat);
      const angle = (i / 6) * Math.PI * 2;
      sat.position.set(Math.cos(angle) * 3.35, Math.sin(angle) * 1.4, Math.sin(angle) * 2.2);
      satGroup.add(sat);
    }
    heroSculpture.add(satGroup);

    // Secondary floating geometric cluster (depth parallax)
    const leftCluster = new THREE.Group();
    leftCluster.position.set(-7.5, -2.2, -9);
    const prismGeo = new THREE.DodecahedronGeometry(0.95, 0);
    const prismMat = new THREE.MeshPhysicalMaterial({
      color: '#111D30',
      metalness: 0.85,
      roughness: 0.28,
      wireframe: false,
    });
    const prismMesh = new THREE.Mesh(prismGeo, prismMat);
    const prismWire = new THREE.Mesh(
      new THREE.DodecahedronGeometry(1.18, 0),
      new THREE.MeshBasicMaterial({ color: '#00D9C5', wireframe: true, transparent: true, opacity: 0.14 }),
    );
    leftCluster.add(prismMesh, prismWire);
    scene.add(leftCluster);

    // Subtle holographic horizon grid
    const gridHelper = new THREE.GridHelper(64, 40, '#00D9C5', '#1b2c47');
    gridHelper.position.y = -7.2;
    const gridMats = Array.isArray(gridHelper.material) ? gridHelper.material : [gridHelper.material];
    gridMats.forEach((m, idx) => {
      m.transparent = true;
      m.opacity = idx === 0 ? 0.16 : 0.11;
    });
    scene.add(gridHelper);

    // Instanced particle field (interactive depth)
    const particleCount = isSoftwareGl ? 180 : 320;
    const pGeo = new THREE.SphereGeometry(0.032, 6, 6);
    const pMat = new THREE.MeshBasicMaterial({ color: '#F5F7FA' });
    const particles = new THREE.InstancedMesh(pGeo, pMat, particleCount);
    particles.frustumCulled = false;

    const particleBase = new Float32Array(particleCount * 4);
    for (let i = 0; i < particleCount; i += 1) {
      const x = (Math.random() - 0.5) * 34;
      const y = (Math.random() - 0.5) * 22;
      const z = -Math.random() * 20 - 1;
      const scale = 0.55 + Math.random() * 1.15;
      particleBase[i * 4] = x;
      particleBase[i * 4 + 1] = y;
      particleBase[i * 4 + 2] = z;
      particleBase[i * 4 + 3] = scale;

      _dummy.position.set(x, y, z);
      _dummy.scale.setScalar(scale);
      _dummy.updateMatrix();
      particles.setMatrixAt(i, _dummy.matrix);

      if (i % 4 === 0) _color.set('#00D9C5');
      else if (i % 3 === 0) _color.set('#C4D0E3');
      else _color.set('#F5F7FA');
      particles.setColorAt(i, _color);
    }
    particles.instanceMatrix.needsUpdate = true;
    if (particles.instanceColor) particles.instanceColor.needsUpdate = true;
    particles.computeBoundingSphere();
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer and scroll state (refs, no React re-renders)
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let scrollProgress = 0;
    let frameId = 0;
    let disposed = false;

    const onPointerMove = (e: PointerEvent) => {
      targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
    };

    const onContextRestored = () => {
      if (!disposed) tick();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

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

      currentPointer.x = THREE.MathUtils.damp(currentPointer.x, targetPointer.x, 3.2, delta);
      currentPointer.y = THREE.MathUtils.damp(currentPointer.y, targetPointer.y, 3.2, delta);

      liquidUniforms.uTime.value = elapsed;
      liquidMesh.rotation.y = elapsed * 0.14;
      liquidMesh.rotation.x = Math.sin(elapsed * 0.2) * 0.18;

      wireMesh.rotation.y = -elapsed * 0.09;
      wireMesh.rotation.z = elapsed * 0.05;

      ringMeshes[0].rotation.z = elapsed * 0.22;
      ringMeshes[1].rotation.x = 0.45 + elapsed * 0.16;
      ringMeshes[2].rotation.y = -0.5 - elapsed * 0.12;
      satGroup.rotation.y = elapsed * 0.28;

      // Scroll-linked sculpture migration & depth shift
      const targetSculptureX = 3.6 - scrollProgress * 8.2 + currentPointer.x * 0.65;
      const targetSculptureY = 0.35 - Math.sin(scrollProgress * Math.PI * 1.4) * 1.8 + currentPointer.y * 0.45;
      const targetSculptureZ = -4.5 - scrollProgress * 4.2;

      heroSculpture.position.x = THREE.MathUtils.damp(heroSculpture.position.x, targetSculptureX, 2.8, delta);
      heroSculpture.position.y = THREE.MathUtils.damp(heroSculpture.position.y, targetSculptureY, 2.8, delta);
      heroSculpture.position.z = THREE.MathUtils.damp(heroSculpture.position.z, targetSculptureZ, 2.8, delta);

      leftCluster.rotation.x = elapsed * 0.18;
      leftCluster.rotation.y = elapsed * 0.22;
      leftCluster.position.y = -2.2 + Math.cos(elapsed * 0.4) * 0.35 + scrollProgress * 4.2;

      // Subtle camera parallax & horizon glide
      camera.position.x = THREE.MathUtils.damp(camera.position.x, currentPointer.x * 0.9, 2.4, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.4 + currentPointer.y * 0.55 - scrollProgress * 1.1, 2.4, delta);
      camera.lookAt(0, -scrollProgress * 0.4, -5);

      gridHelper.position.z = (elapsed * 0.65) % 1.6;
      particles.rotation.y = elapsed * 0.015 + currentPointer.x * 0.06;
      particles.rotation.x = currentPointer.y * 0.04;

      // Cursor-responsive teal lighting sweep
      tealRim.position.x = -5 + currentPointer.x * 6;
      tealRim.position.y = 2 + currentPointer.y * 3;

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
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
          const mats = Array.isArray(m.material) ? m.material : [m.material];
          mats.forEach((mat) => mat.dispose());
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#080C14]"
    >
      {fallbackActive ? (
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 72% 28%, rgba(0,217,197,0.14) 0%, rgba(17,29,48,0.45) 38%, rgba(8,12,20,1) 78%)',
          }}
        />
      ) : (
        <div ref={mountRef} className="w-full h-full" />
      )}
      {/* Measured ambient edge vignette for effortless text contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, transparent 32%, rgba(8,12,20,0.68) 100%)',
        }}
      />
    </div>
  );
}
