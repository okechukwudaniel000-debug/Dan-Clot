import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import {
  buildFinishPresets,
  createContactShadowTexture,
  type CoutureFinishKey,
} from '../three/proceduralTextures';
import { createCoutureSculpture } from '../three/coutureModel';
import { useTheme } from '../context/ThemeContext';

interface Hero3DCanvasProps {
  activeFinish: CoutureFinishKey;
  scrollProgressRef: { current: number };
}

const _targetCamPos = new THREE.Vector3();
const _targetLookAt = new THREE.Vector3(0, 0.15, 0);
const _bgColorLight = new THREE.Color(0xeceeef);
const _bgColorDark = new THREE.Color(0x121216);
const _currentBg = new THREE.Color(0xeceeef);

function detectSoftwareWebGl(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export default function Hero3DCanvas({ activeFinish, scrollProgressRef }: Hero3DCanvasProps) {
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const finishRef = useRef<CoutureFinishKey>(activeFinish);
  const themeRef = useRef<'light' | 'dark'>('light');
  const applyFinishRef = useRef<((key: CoutureFinishKey) => void) | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const { theme } = useTheme();
  themeRef.current = theme;

  useEffect(() => {
    finishRef.current = activeFinish;
    applyFinishRef.current?.(activeFinish);
  }, [activeFinish]);

  useEffect(() => {
    const mount = canvasMountRef.current;
    if (!mount) return;

    // Respect prefers-reduced-motion gracefully while still showing static 3D frame
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = mount.clientWidth || 640;
    const height = mount.clientHeight || 540;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const initialBg = themeRef.current === 'dark' ? _bgColorDark : _bgColorLight;
    _currentBg.copy(initialBg);
    scene.background = _currentBg;
    scene.fog = new THREE.FogExp2(_currentBg.getHex(), 0.045);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 50);
    camera.position.set(0.35, 0.55, 4.4);
    camera.lookAt(_targetLookAt);

    // Mandatory Studio Environment Reflections (RoomEnvironment)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // 3-Point Warm/Cool Studio Lighting Rig (<= 3 shadow casters)
    const hemiLight = new THREE.HemisphereLight(0xdfe7f5, 0x3b352c, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
    keyLight.position.set(3.5, 5.2, 4.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 16;
    keyLight.shadow.camera.left = -2.5;
    keyLight.shadow.camera.right = 2.5;
    keyLight.shadow.camera.top = 2.5;
    keyLight.shadow.camera.bottom = -2.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf3d479, 1.35);
    rimLight.position.set(-3.2, 2.4, -3.5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xdce6f5, 0.65);
    fillLight.position.set(-3.5, 1.2, 2.8);
    scene.add(fillLight);

    // Studio Softboxes (skip on Software WebGL)
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softboxLeft = new THREE.RectAreaLight(0xfff5e0, 2.4, 2.2, 3.2);
      softboxLeft.position.set(-3.4, 1.5, 2.2);
      softboxLeft.lookAt(0, 0.2, 0);
      scene.add(softboxLeft);

      const softboxRight = new THREE.RectAreaLight(0xeef4ff, 1.8, 2.0, 2.8);
      softboxRight.position.set(3.6, 1.2, 2.0);
      softboxRight.lookAt(0, 0.2, 0);
      scene.add(softboxRight);
    }

    // Procedural Textures & Composite Couture Sculpture
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const finishPresets = buildFinishPresets(maxAniso);
    const contactShadowTex = createContactShadowTexture();
    const sculpture = createCoutureSculpture(
      finishPresets[finishRef.current],
      contactShadowTex,
      isSoftwareGl
    );
    scene.add(sculpture.root);

    applyFinishRef.current = (key: CoutureFinishKey) => {
      sculpture.applyFinish(finishPresets[key]);
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer interactivity (smooth damped parallax + drag spin)
    let targetPointerX = 0;
    let targetPointerY = 0;
    let dampedPointerX = 0;
    let dampedPointerY = 0;
    let dragOffset = 0;
    let isDragging = false;
    let lastClientX = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetPointerX = THREE.MathUtils.clamp(nx, -1, 1);
      targetPointerY = THREE.MathUtils.clamp(ny, -1, 1);
      if (isDragging) {
        dragOffset += (e.clientX - lastClientX) * 0.008;
        lastClientX = e.clientX;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastClientX = e.clientX;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    mount.addEventListener('pointermove', onPointerMove);
    mount.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);

    // Throttled resize observer
    let resizeRaf = 0;
    const handleResize = () => {
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        if (!mount || isDisposed) return;
        const w = mount.clientWidth || 640;
        const h = mount.clientHeight || 540;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(mount);

    // Context Loss Handling
    let contextLost = false;
    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const onContextRestored = () => {
      contextLost = false;
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // Animation loop (paced via afterDraw when Software WebGL)
    const clock = new THREE.Clock();
    let frameId = 0;
    let isDisposed = false;

    function afterDraw(cb: () => void) {
      if (isDisposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (isDisposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = prefersReducedMotion ? 0 : clock.getElapsedTime();

      if (!contextLost) {
        // Smooth theme background & fog color fade
        const desiredBg = themeRef.current === 'dark' ? _bgColorDark : _bgColorLight;
        _currentBg.lerp(desiredBg, Math.min(1, delta * 5));
        if (scene.fog instanceof THREE.FogExp2) {
          scene.fog.color.copy(_currentBg);
        }

        // Exponential damping for pointer and scroll camera choreography
        dampedPointerX = THREE.MathUtils.damp(dampedPointerX, targetPointerX, 5, delta);
        dampedPointerY = THREE.MathUtils.damp(dampedPointerY, targetPointerY, 5, delta);

        const scrollVal = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
        _targetCamPos.set(
          0.32 + dampedPointerX * 0.42,
          0.52 - dampedPointerY * 0.22 + scrollVal * 0.65,
          4.35 - scrollVal * 0.45
        );
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCamPos.x, 4.5, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCamPos.y, 4.5, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCamPos.z, 4.5, delta);
        camera.lookAt(_targetLookAt);

        sculpture.update(elapsed, dampedPointerX + dragOffset, dampedPointerY, scrollVal);
        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      cancelAnimationFrame(resizeRaf);
      clearTimeout(frameId);

      mount.removeEventListener('pointermove', onPointerMove);
      mount.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      sculpture.dispose();
      contactShadowTex.dispose();
      Object.values(finishPresets).forEach((preset) => preset.fabricTexture.dispose());
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  if (webglFailed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-studio text-center p-8">
        <div className="w-24 h-24 rounded-full border border-gold/40 flex items-center justify-center mb-4">
          <span className="font-display text-2xl text-gold">DC</span>
        </div>
        <p className="font-display text-lg tracking-wider text-primary">Atelier 3D Showcase</p>
        <p className="text-sm text-secondary mt-2 max-w-xs">
          Handcrafted Nigerian couture & modern corporate tailoring.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={canvasMountRef}
      className="w-full h-full cursor-grab active:cursor-grabbing select-none"
      aria-label="Interactive 3D Daniel Clothings Couture Form"
    />
  );
}
