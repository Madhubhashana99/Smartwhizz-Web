import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const MESSAGES = ['Ready to build!', 'AI · Cloud · Web', '24/7 Smart Ops'];

function createRoundedBoxGeometry(
  width: number,
  height: number,
  depth: number,
  radius: number,
  segments = 6
) {
  const shape = new THREE.Shape();
  const eps = 0.00001;
  const r = radius - eps;
  const w = width - radius * 2;
  const h = height - radius * 2;

  shape.absarc(-w / 2, -h / 2, r, Math.PI, Math.PI * 1.5, false);
  shape.absarc(w / 2, -h / 2, r, Math.PI * 1.5, Math.PI * 2, false);
  shape.absarc(w / 2, h / 2, r, 0, Math.PI * 0.5, false);
  shape.absarc(-w / 2, h / 2, r, Math.PI * 0.5, Math.PI, false);

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: depth - radius * 2,
    bevelEnabled: true,
    bevelSegments: segments,
    steps: 1,
    bevelSize: r,
    bevelThickness: r,
    curveSegments: segments,
  });

  geometry.center();
  return geometry;
}

export function RobotAnimation() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [msgIndex, setMsgIndex] = useState(0);
  const bounceTriggerRef = useRef(0);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 320;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.18, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(4, 7, 6);
    scene.add(keyLight);

    const rimLightLeft = new THREE.DirectionalLight(0xff4d4d, 1.3);
    rimLightLeft.position.set(-5, 3, -3);
    scene.add(rimLightLeft);

    const fillLight = new THREE.DirectionalLight(0xf4f4f5, 1.1);
    fillLight.position.set(-4, 2, 5);
    scene.add(fillLight);

    // Materials
    const glossyRedMat = new THREE.MeshPhysicalMaterial({
      color: 0xd91424,
      roughness: 0.16,
      metalness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });

    const satinBlackMat = new THREE.MeshStandardMaterial({
      color: 0x111115,
      roughness: 0.35,
      metalness: 0.5,
    });

    const darkVisorMat = new THREE.MeshPhysicalMaterial({
      color: 0x060609,
      roughness: 0.08,
      metalness: 0.35,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });

    const eyeGlowMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xfff0f0,
      emissiveIntensity: 1.4,
      roughness: 0.1,
    });

    const blushMat = new THREE.MeshBasicMaterial({
      color: 0xfb7185,
      transparent: true,
      opacity: 0.75,
    });

    const whiteAccentMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 0.4,
      roughness: 0.2,
    });

    // Root Robot Group
    const robotGroup = new THREE.Group();
    robotGroup.position.set(0, 0.05, 0);
    scene.add(robotGroup);

    // ========================
    // 1. BALANCED CUTE HEAD
    // ========================
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.78, 0);
    robotGroup.add(headGroup);

    // Well-proportioned rounded helmet
    const headMesh = new THREE.Mesh(
      createRoundedBoxGeometry(1.36, 1.04, 1.12, 0.38, 6),
      glossyRedMat
    );
    headGroup.add(headMesh);

    // Recessed glossy black face screen
    const visorMesh = new THREE.Mesh(
      createRoundedBoxGeometry(1.06, 0.72, 0.22, 0.22, 5),
      darkVisorMat
    );
    visorMesh.position.set(0, -0.02, 0.49);
    headGroup.add(visorMesh);

    // Cute expressive rounded eyes + white catchlight sparkle
    const buildEye = (xPos: number) => {
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(xPos, 0.03, 0.6);

      const irisGeo = new THREE.SphereGeometry(0.115, 24, 24);
      irisGeo.scale(0.95, 1.12, 0.4);
      const iris = new THREE.Mesh(irisGeo, eyeGlowMat);
      eyeGroup.add(iris);

      // Cute white highlight dot
      const sparkle = new THREE.Mesh(
        new THREE.SphereGeometry(0.032, 12, 12),
        whiteAccentMat
      );
      sparkle.position.set(-0.035, 0.045, 0.045);
      eyeGroup.add(sparkle);

      return eyeGroup;
    };

    const leftEye = buildEye(-0.24);
    headGroup.add(leftEye);

    const rightEye = buildEye(0.24);
    headGroup.add(rightEye);

    // Cute soft rosy blush cheeks
    const blushGeo = new THREE.CircleGeometry(0.065, 20);
    blushGeo.scale(1.35, 0.75, 1);

    const leftBlush = new THREE.Mesh(blushGeo, blushMat);
    leftBlush.position.set(-0.34, -0.11, 0.605);
    headGroup.add(leftBlush);

    const rightBlush = new THREE.Mesh(blushGeo, blushMat);
    rightBlush.position.set(0.34, -0.11, 0.605);
    headGroup.add(rightBlush);

    // Cute curved U-smile
    const smileGeo = new THREE.TorusGeometry(0.065, 0.016, 12, 24, Math.PI);
    const smileMesh = new THREE.Mesh(smileGeo, whiteAccentMat);
    smileMesh.rotation.z = Math.PI;
    smileMesh.position.set(0, -0.12, 0.605);
    headGroup.add(smileMesh);

    // Two small rounded cat-like antenna ears on top
    const earFinGeo = new THREE.ConeGeometry(0.075, 0.18, 16);
    const leftHorn = new THREE.Mesh(earFinGeo, glossyRedMat);
    leftHorn.position.set(-0.4, 0.54, -0.02);
    leftHorn.rotation.z = 0.28;
    headGroup.add(leftHorn);

    const rightHorn = new THREE.Mesh(earFinGeo, glossyRedMat);
    rightHorn.position.set(0.4, 0.54, -0.02);
    rightHorn.rotation.z = -0.28;
    headGroup.add(rightHorn);

    // Circular black headphone-style ear pods
    const earOuterGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.14, 28);
    earOuterGeo.rotateZ(Math.PI / 2);
    const earInnerGeo = new THREE.TorusGeometry(0.17, 0.028, 12, 28);
    earInnerGeo.rotateY(Math.PI / 2);

    const leftEar = new THREE.Mesh(earOuterGeo, satinBlackMat);
    leftEar.position.set(-0.7, -0.02, 0);
    headGroup.add(leftEar);
    const leftEarRing = new THREE.Mesh(earInnerGeo, glossyRedMat);
    leftEarRing.position.set(-0.76, -0.02, 0);
    headGroup.add(leftEarRing);

    const rightEar = new THREE.Mesh(earOuterGeo, satinBlackMat);
    rightEar.position.set(0.7, -0.02, 0);
    headGroup.add(rightEar);
    const rightEarRing = new THREE.Mesh(earInnerGeo, glossyRedMat);
    rightEarRing.position.set(0.76, -0.02, 0);
    headGroup.add(rightEarRing);

    // ========================
    // 2. NECK & PROPORTIONED TORSO
    // ========================
    const neckMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.24, 0.22, 24),
      satinBlackMat
    );
    neckMesh.position.set(0, 0.2, 0);
    robotGroup.add(neckMesh);

    // Upper chest armor (glossy red, wider & balanced with head)
    const chestMesh = new THREE.Mesh(
      createRoundedBoxGeometry(1.12, 0.86, 0.88, 0.28, 5),
      glossyRedMat
    );
    chestMesh.position.set(0, -0.26, 0);
    robotGroup.add(chestMesh);

    // Small chest heart/core badge
    const chestPlate = new THREE.Mesh(
      createRoundedBoxGeometry(0.46, 0.28, 0.12, 0.08, 4),
      satinBlackMat
    );
    chestPlate.position.set(0, -0.22, 0.42);
    robotGroup.add(chestPlate);

    const chestDot = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 16, 16),
      eyeGlowMat
    );
    chestDot.position.set(0, -0.22, 0.48);
    robotGroup.add(chestDot);

    // Ribbed black abdomen / waist
    for (let i = 0; i < 3; i++) {
      const rib = new THREE.Mesh(
        new THREE.CylinderGeometry(0.38 - i * 0.02, 0.38 - i * 0.02, 0.08, 24),
        satinBlackMat
      );
      rib.position.set(0, -0.72 - i * 0.09, 0);
      robotGroup.add(rib);
    }

    // ========================
    // 3. ARTICULATED ARMS
    // ========================
    const buildArm = (side: -1 | 1) => {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.72, -0.1, 0);

      const shoulderJoint = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 20, 20),
        satinBlackMat
      );
      pivot.add(shoulderJoint);

      const upperArm = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.13, 0.22, 10, 18),
        glossyRedMat
      );
      upperArm.position.set(side * 0.1, -0.2, 0);
      upperArm.rotation.z = side * 0.2;
      pivot.add(upperArm);

      const elbow = new THREE.Mesh(
        new THREE.SphereGeometry(0.115, 16, 16),
        satinBlackMat
      );
      elbow.position.set(side * 0.16, -0.39, 0.02);
      pivot.add(elbow);

      const forearm = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.14, 0.24, 10, 18),
        glossyRedMat
      );
      forearm.position.set(side * 0.19, -0.58, 0.06);
      forearm.rotation.z = side * 0.08;
      forearm.rotation.x = -0.15;
      pivot.add(forearm);

      const hand = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 18, 18),
        satinBlackMat
      );
      hand.position.set(side * 0.21, -0.79, 0.1);
      pivot.add(hand);

      return pivot;
    };

    const leftArmPivot = buildArm(-1);
    robotGroup.add(leftArmPivot);

    const rightArmPivot = buildArm(1);
    robotGroup.add(rightArmPivot);

    // ========================
    // 4. STURDY LEGS & BOOTS
    // ========================
    const buildLeg = (side: -1 | 1) => {
      const legGroup = new THREE.Group();
      legGroup.position.set(side * 0.31, -0.98, 0);

      const thigh = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.16, 0.24, 10, 18),
        glossyRedMat
      );
      thigh.position.set(0, -0.16, 0);
      legGroup.add(thigh);

      const knee = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.14, 0.1, 18),
        satinBlackMat
      );
      knee.position.set(0, -0.36, 0);
      legGroup.add(knee);

      const bootBody = new THREE.Mesh(
        createRoundedBoxGeometry(0.44, 0.3, 0.64, 0.13, 4),
        glossyRedMat
      );
      bootBody.position.set(side * 0.03, -0.54, 0.1);
      legGroup.add(bootBody);

      const bootSole = new THREE.Mesh(
        createRoundedBoxGeometry(0.47, 0.08, 0.68, 0.03, 3),
        satinBlackMat
      );
      bootSole.position.set(side * 0.03, -0.69, 0.1);
      legGroup.add(bootSole);

      return legGroup;
    };

    const leftLeg = buildLeg(-1);
    robotGroup.add(leftLeg);

    const rightLeg = buildLeg(1);
    robotGroup.add(rightLeg);

    // Ground Shadow Plane
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(64, 64, 10, 64, 64, 58);
      grad.addColorStop(0, 'rgba(9, 9, 11, 0.22)');
      grad.addColorStop(1, 'rgba(9, 9, 11, 0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 128, 128);
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(2.4, 2.4),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, -1.72, 0);
    scene.add(shadowPlane);

    // Pointer tracking
    const targetLook = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetLook.x = THREE.MathUtils.clamp(nx, -1.3, 1.3);
      targetLook.y = THREE.MathUtils.clamp(ny, -0.9, 0.9);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 320;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Animation Loop
    let frameId = 0;
    const clock = new THREE.Clock();
    let spinOffset = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const bounceY = Math.sin(t * 2.4) * 0.05;
      robotGroup.position.y = 0.05 + bounceY;

      const sScale = 1 - bounceY * 0.5;
      shadowPlane.scale.set(sScale, sScale, 1);

      if (bounceTriggerRef.current > 0) {
        spinOffset += 0.16;
        bounceTriggerRef.current = Math.max(0, bounceTriggerRef.current - 0.16);
      }
      robotGroup.rotation.y = Math.sin(t * 0.85) * 0.18 + spinOffset;

      // Head tracks cursor + cute slight head tilt
      headGroup.rotation.y = THREE.MathUtils.lerp(
        headGroup.rotation.y,
        targetLook.x * 0.36,
        0.08
      );
      headGroup.rotation.x = THREE.MathUtils.lerp(
        headGroup.rotation.x,
        -targetLook.y * 0.22,
        0.08
      );
      headGroup.rotation.z = Math.sin(t * 1.4) * 0.04;

      // Friendly waving left arm
      leftArmPivot.rotation.z = -0.32 + Math.sin(t * 4.2) * 0.24;
      rightArmPivot.rotation.z = Math.sin(t * 2.4) * 0.05;

      // Periodic eye blink
      const blinkCycle = t % 4.0;
      const eyeScaleY = blinkCycle > 3.84 && blinkCycle < 3.96 ? 0.1 : 1;
      leftEye.scale.y = eyeScaleY;
      rightEye.scale.y = eyeScaleY;

      eyeGlowMat.emissiveIntensity = 1.4 + Math.sin(t * 3.0) * 0.25;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      resizeObserver.disconnect();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleInteract = () => {
    setMsgIndex((prev) => (prev + 1) % MESSAGES.length);
    bounceTriggerRef.current += Math.PI * 2;
  };

  return (
    <div
      onClick={handleInteract}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleInteract();
        }
      }}
      title="Move your cursor or click to interact!"
      className="relative flex flex-col items-center justify-center select-none cursor-pointer group"
    >
      {/* Floating Status Pill */}
      <div className="mb-1 px-3.5 py-1.5 rounded-full bg-zinc-950 text-white text-xs font-mono font-medium shadow-md flex items-center gap-2 transition-transform group-hover:scale-105 z-10">
        <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
        <span className="w-2 h-2 rounded-full bg-red-500 -ml-4" />
        <span>{MESSAGES[msgIndex]}</span>
      </div>

      {/* 3D WebGL Canvas Container */}
      <div
        ref={mountRef}
        className="w-72 h-72 sm:w-80 sm:h-80"
        aria-label="Interactive 3D SmartWhizz Red and Black Robot"
      />
    </div>
  );
}
