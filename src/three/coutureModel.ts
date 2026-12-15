import * as THREE from 'three';
import type { CoutureFinishConfig } from './proceduralTextures';

export interface CoutureSculptureHandles {
  root: THREE.Group;
  ringsGroup: THREE.Group;
  outerRing: THREE.Mesh;
  innerRing: THREE.Mesh;
  drapeMesh: THREE.Mesh;
  bustMaterial: THREE.MeshPhysicalMaterial;
  drapeMaterial: THREE.MeshPhysicalMaterial;
  goldMaterial: THREE.MeshPhysicalMaterial;
  particlesMesh: THREE.InstancedMesh;
  particleData: Array<{
    angle: number;
    radius: number;
    height: number;
    speed: number;
    scale: number;
  }>;
  applyFinish: (finish: CoutureFinishConfig) => void;
  update: (elapsed: number, pointerX: number, pointerY: number, scrollRatio: number) => void;
  dispose: () => void;
}

const _dummy = new THREE.Object3D();

export function createCoutureSculpture(
  initialFinish: CoutureFinishConfig,
  contactShadowTex: THREE.CanvasTexture,
  isSoftwareGl: boolean
): CoutureSculptureHandles {
  const root = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  // Shared PBR Materials
  const plinthMat = new THREE.MeshStandardMaterial({
    color: 0x141418,
    roughness: 0.35,
    metalness: 0.25,
  });
  materials.push(plinthMat);

  const goldMaterial = new THREE.MeshPhysicalMaterial({
    color: initialFinish.accentColor,
    metalness: 0.94,
    roughness: 0.18,
    anisotropy: 0.8,
    anisotropyRotation: Math.PI * 0.25,
    clearcoat: 0.4,
    clearcoatRoughness: 0.2,
  });
  materials.push(goldMaterial);

  const bustMaterial = new THREE.MeshPhysicalMaterial({
    color: initialFinish.torsoColor,
    roughness: 0.78,
    metalness: 0.05,
    sheen: 0.85,
    sheenRoughness: 0.45,
    sheenColor: new THREE.Color(0xe6d2a2),
  });
  materials.push(bustMaterial);

  const drapeMaterial = new THREE.MeshPhysicalMaterial({
    map: initialFinish.fabricTexture,
    roughness: 0.62,
    metalness: 0.14,
    sheen: 0.95,
    sheenRoughness: 0.35,
    sheenColor: new THREE.Color(0xf5d67b),
    side: THREE.DoubleSide,
  });

  // Living cloth wave displacement shader via onBeforeCompile
  drapeMaterial.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = { value: 0 };
    drapeMaterial.userData.shader = shader;
    shader.vertexShader = 'uniform float uTime;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `
      #include <begin_vertex>
      float wave = sin(position.y * 3.4 + uTime * 1.45) * 0.028 + cos(position.x * 2.8 + uTime * 1.1) * 0.018;
      transformed.z += wave * smoothstep(-0.3, 1.4, position.y);
      transformed.x += wave * 0.35;
      `
    );
  };
  materials.push(drapeMaterial);

  // 1. Contact shadow plane grounded at y = 0.005
  const shadowGeo = new THREE.PlaneGeometry(3.4, 3.4);
  geometries.push(shadowGeo);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: contactShadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.42,
  });
  materials.push(shadowMat);
  const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.005;
  root.add(shadowPlane);

  // 2. Stepped Pedestal Base (bottom-center grounded at y = 0)
  const baseGeo = new THREE.CylinderGeometry(0.86, 0.96, 0.14, 48);
  geometries.push(baseGeo);
  const baseMesh = new THREE.Mesh(baseGeo, plinthMat);
  baseMesh.position.y = 0.07;
  baseMesh.receiveShadow = !isSoftwareGl;
  root.add(baseMesh);

  // 3. Pedestal Gold Rim Trim
  const baseTrimGeo = new THREE.TorusGeometry(0.88, 0.022, 16, 64);
  geometries.push(baseTrimGeo);
  const baseTrim = new THREE.Mesh(baseTrimGeo, goldMaterial);
  baseTrim.rotation.x = Math.PI / 2;
  baseTrim.position.y = 0.14;
  root.add(baseTrim);

  // 4. Fluted Column Stand (LatheGeometry)
  const standPoints = [
    new THREE.Vector2(0.0, 0.14),
    new THREE.Vector2(0.24, 0.14),
    new THREE.Vector2(0.11, 0.24),
    new THREE.Vector2(0.06, 0.65),
    new THREE.Vector2(0.09, 0.95),
    new THREE.Vector2(0.0, 0.95),
  ];
  const standGeo = new THREE.LatheGeometry(standPoints, 32);
  geometries.push(standGeo);
  const standMesh = new THREE.Mesh(standGeo, goldMaterial);
  standMesh.castShadow = !isSoftwareGl;
  root.add(standMesh);

  // 5. Tailored Couture Torso / Bust (LatheGeometry with sculpted shoulders/waist)
  const torsoPoints = [
    new THREE.Vector2(0.0, 0.92),
    new THREE.Vector2(0.32, 0.94),
    new THREE.Vector2(0.36, 1.12),
    new THREE.Vector2(0.28, 1.38), // tapered waist
    new THREE.Vector2(0.39, 1.72), // tailored chest
    new THREE.Vector2(0.45, 2.02), // structured shoulders
    new THREE.Vector2(0.21, 2.2),  // collar base
    new THREE.Vector2(0.14, 2.34), // neck
    new THREE.Vector2(0.0, 2.36),
  ];
  const torsoGeo = new THREE.LatheGeometry(torsoPoints, 48);
  torsoGeo.scale(1.16, 1.0, 0.72); // Anatomical oval cross-section
  torsoGeo.computeVertexNormals();
  geometries.push(torsoGeo);

  const torsoMesh = new THREE.Mesh(torsoGeo, bustMaterial);
  torsoMesh.castShadow = !isSoftwareGl;
  torsoMesh.receiveShadow = !isSoftwareGl;
  root.add(torsoMesh);

  // 6. Sculptural Gold Neckline Collar
  const collarGeo = new THREE.TorusGeometry(0.19, 0.025, 16, 48);
  geometries.push(collarGeo);
  const collarMesh = new THREE.Mesh(collarGeo, goldMaterial);
  collarMesh.rotation.x = Math.PI / 2 + 0.14;
  collarMesh.position.set(0, 2.21, 0.02);
  collarMesh.scale.set(1.08, 0.85, 1);
  root.add(collarMesh);

  // 7. Flowing Agbada / Sash Shoulder Drape (Curved Ribbon BufferGeometry)
  const drapeGeo = new THREE.PlaneGeometry(0.95, 1.48, 28, 36);
  const posAttr = drapeGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const u = posAttr.getX(i); // -0.475 to 0.475
    const v = posAttr.getY(i); // -0.74 to 0.74
    const fold = Math.sin(u * 10.5) * 0.065 * (0.6 - v * 0.4);
    const wrapX = u * 0.92 + Math.sin((v + 0.74) * 1.4) * 0.14;
    const wrapZ = 0.24 + Math.cos(u * 2.2) * 0.16 + fold;
    const wrapY = 1.54 + v - Math.pow(u, 2) * 0.32;
    posAttr.setXYZ(i, wrapX, wrapY, wrapZ);
  }
  drapeGeo.computeVertexNormals();
  geometries.push(drapeGeo);

  const drapeMesh = new THREE.Mesh(drapeGeo, drapeMaterial);
  drapeMesh.rotation.y = 0.24;
  drapeMesh.rotation.z = -0.1;
  drapeMesh.castShadow = !isSoftwareGl;
  root.add(drapeMesh);

  // 8. Waist Couture Belt & Beveled Medallion Crest (ExtrudeGeometry)
  const beltGeo = new THREE.TorusGeometry(0.305, 0.022, 16, 48);
  geometries.push(beltGeo);
  const beltMesh = new THREE.Mesh(beltGeo, goldMaterial);
  beltMesh.rotation.x = Math.PI / 2;
  beltMesh.scale.set(1.16, 0.76, 1);
  beltMesh.position.y = 1.38;
  root.add(beltMesh);

  const crestShape = new THREE.Shape();
  crestShape.moveTo(0, 0.11);
  crestShape.lineTo(0.085, 0);
  crestShape.lineTo(0, -0.11);
  crestShape.lineTo(-0.085, 0);
  crestShape.closePath();

  const crestGeo = new THREE.ExtrudeGeometry(crestShape, {
    depth: 0.025,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.01,
    bevelSegments: 3,
  });
  crestGeo.center();
  geometries.push(crestGeo);

  const crestMesh = new THREE.Mesh(crestGeo, goldMaterial);
  crestMesh.position.set(0, 1.38, 0.25);
  crestMesh.castShadow = !isSoftwareGl;
  root.add(crestMesh);

  // 9. Orbiting Architectural Couture Rings
  const ringsGroup = new THREE.Group();
  ringsGroup.position.set(0, 1.56, 0);

  const outerRingGeo = new THREE.TorusGeometry(1.18, 0.013, 16, 96);
  geometries.push(outerRingGeo);
  const outerRing = new THREE.Mesh(outerRingGeo, goldMaterial);
  outerRing.rotation.set(Math.PI * 0.34, Math.PI * 0.16, 0);
  ringsGroup.add(outerRing);

  const innerRingGeo = new THREE.TorusGeometry(0.92, 0.01, 16, 84);
  geometries.push(innerRingGeo);
  const innerRing = new THREE.Mesh(innerRingGeo, goldMaterial);
  innerRing.rotation.set(-Math.PI * 0.28, -Math.PI * 0.24, 0);
  ringsGroup.add(innerRing);

  root.add(ringsGroup);

  // 10. InstancedMesh Floating Gold Thread Shimmer Diamonds
  const particleCount = 36;
  const particleGeo = new THREE.OctahedronGeometry(0.024, 0);
  geometries.push(particleGeo);
  const particleMat = new THREE.MeshStandardMaterial({
    color: 0xdfba5a,
    metalness: 0.9,
    roughness: 0.2,
  });
  materials.push(particleMat);

  const particlesMesh = new THREE.InstancedMesh(particleGeo, particleMat, particleCount);
  particlesMesh.frustumCulled = false;

  const particleData: CoutureSculptureHandles['particleData'] = [];
  for (let i = 0; i < particleCount; i++) {
    const angle = (i / particleCount) * Math.PI * 2 + (i % 3) * 0.4;
    const radius = 0.85 + (i % 5) * 0.18;
    const height = 0.4 + ((i * 0.23) % 2.1);
    const speed = 0.18 + (i % 4) * 0.07;
    const scale = 0.65 + (i % 3) * 0.35;
    particleData.push({ angle, radius, height, speed, scale });

    _dummy.position.set(Math.cos(angle) * radius, height, Math.sin(angle) * radius);
    _dummy.scale.setScalar(scale);
    _dummy.updateMatrix();
    particlesMesh.setMatrixAt(i, _dummy.matrix);
  }
  particlesMesh.instanceMatrix.needsUpdate = true;
  particlesMesh.computeBoundingSphere();
  root.add(particlesMesh);

  // Center the vertical composition slightly down so full bust + plinth frame cleanly
  root.position.y = -1.25;

  const applyFinish = (finish: CoutureFinishConfig) => {
    bustMaterial.color.setHex(finish.torsoColor);
    goldMaterial.color.setHex(finish.accentColor);
    drapeMaterial.map = finish.fabricTexture;
    drapeMaterial.needsUpdate = true;
  };

  const update = (elapsed: number, pointerX: number, pointerY: number, scrollRatio: number) => {
    if (drapeMaterial.userData.shader) {
      drapeMaterial.userData.shader.uniforms.uTime.value = elapsed;
    }

    // Gentle mannequin rotation + pointer & scroll offset
    root.rotation.y = elapsed * 0.16 + pointerX * 0.38 + scrollRatio * Math.PI * 0.5;
    root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, pointerY * 0.08, 0.08);

    outerRing.rotation.z = elapsed * 0.18;
    innerRing.rotation.z = -elapsed * 0.24;
    ringsGroup.rotation.y = Math.sin(elapsed * 0.3) * 0.2;

    for (let i = 0; i < particleCount; i++) {
      const p = particleData[i];
      const a = p.angle + elapsed * p.speed;
      const y = p.height + Math.sin(elapsed * 1.1 + i) * 0.09;
      _dummy.position.set(Math.cos(a) * p.radius, y, Math.sin(a) * p.radius);
      _dummy.rotation.set(elapsed * 0.6 + i, elapsed * 0.9, 0);
      _dummy.scale.setScalar(p.scale);
      _dummy.updateMatrix();
      particlesMesh.setMatrixAt(i, _dummy.matrix);
    }
    particlesMesh.instanceMatrix.needsUpdate = true;
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
  };

  return {
    root,
    ringsGroup,
    outerRing,
    innerRing,
    drapeMesh,
    bustMaterial,
    drapeMaterial,
    goldMaterial,
    particlesMesh,
    particleData,
    applyFinish,
    update,
    dispose,
  };
}
