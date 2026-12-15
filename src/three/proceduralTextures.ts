import * as THREE from 'three';

export type CoutureFinishKey = 'agbada' | 'ankara' | 'corporate' | 'luxury';

export interface CoutureFinishConfig {
  key: CoutureFinishKey;
  label: string;
  subtitle: string;
  torsoColor: number;
  accentColor: number;
  ringColor: number;
  fabricTexture: THREE.CanvasTexture;
}

function createCanvas(width: number, height: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not initialize 2D canvas context');
  }
  return [canvas, ctx];
}

export function createAnkaraTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 512);
  ctx.fillStyle = '#182436';
  ctx.fillRect(0, 0, 512, 512);

  // Geometric Nigerian wax-print motifs
  const tile = 64;
  for (let y = 0; y < 512; y += tile) {
    for (let x = 0; x < 512; x += tile) {
      const even = ((x + y) / tile) % 2 === 0;
      ctx.save();
      ctx.translate(x + tile / 2, y + tile / 2);

      // Diamond border
      ctx.strokeStyle = '#D4AF37';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, -26);
      ctx.lineTo(26, 0);
      ctx.lineTo(0, 26);
      ctx.lineTo(-26, 0);
      ctx.closePath();
      ctx.stroke();

      // Inner crimson/amber rosette
      ctx.fillStyle = even ? '#9E2A2B' : '#C98A2B';
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.fill();

      // Fine ivory stitch dots
      ctx.fillStyle = '#F5EFE2';
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(Math.cos(angle) * 18, Math.sin(angle) * 18, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 2);
  texture.anisotropy = maxAnisotropy;
  return texture;
}

export function createAgbadaDamaskTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 512);
  ctx.fillStyle = '#16161B';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle woven damask thread grid
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.16)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 512; i += 8) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  // Hand-embroidered golden chest knot motifs
  for (let y = 32; y < 512; y += 96) {
    for (let x = 32; x < 512; x += 96) {
      ctx.strokeStyle = '#DFBA5A';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(x - 28, y);
      ctx.lineTo(x + 28, y);
      ctx.moveTo(x, y - 28);
      ctx.lineTo(x, y + 28);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  texture.anisotropy = maxAnisotropy;
  return texture;
}

export function createCorporateWoolTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 512);
  ctx.fillStyle = '#1F232B';
  ctx.fillRect(0, 0, 512, 512);

  // Diagonal twill weave
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
  ctx.lineWidth = 1;
  for (let i = -512; i < 1024; i += 6) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 512, 512);
    ctx.stroke();
  }

  // Fine chalk-gold pinstripes
  ctx.strokeStyle = 'rgba(223, 186, 90, 0.35)';
  ctx.lineWidth = 1.5;
  for (let x = 16; x < 512; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 2);
  texture.anisotropy = maxAnisotropy;
  return texture;
}

export function createSilkIvoryTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 512);
  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, '#F6F1E6');
  grad.addColorStop(0.5, '#E9DFCA');
  grad.addColorStop(1, '#F6F1E6');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle metallic silk thread lines
  ctx.strokeStyle = 'rgba(176, 133, 37, 0.28)';
  ctx.lineWidth = 1.5;
  for (let y = 0; y < 512; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(170, y + 8, 340, y - 8, 512, y);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  texture.anisotropy = maxAnisotropy;
  return texture;
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(256, 256);
  const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
  grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.2)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function buildFinishPresets(maxAnisotropy: number): Record<CoutureFinishKey, CoutureFinishConfig> {
  return {
    agbada: {
      key: 'agbada',
      label: 'Agbada Damask',
      subtitle: 'Hand-embroidered gold thread weave',
      torsoColor: 0x1e1e24,
      accentColor: 0xd4af37,
      ringColor: 0xc9a23f,
      fabricTexture: createAgbadaDamaskTexture(maxAnisotropy),
    },
    ankara: {
      key: 'ankara',
      label: 'Royal Ankara',
      subtitle: 'Geometric heritage wax print',
      torsoColor: 0x1a2638,
      accentColor: 0xdfba5a,
      ringColor: 0xb88b28,
      fabricTexture: createAnkaraTexture(maxAnisotropy),
    },
    corporate: {
      key: 'corporate',
      label: 'Corporate Wool',
      subtitle: 'Precision pinstripe bespoke cut',
      torsoColor: 0x262a34,
      accentColor: 0xd1b161,
      ringColor: 0x9ca3af,
      fabricTexture: createCorporateWoolTexture(maxAnisotropy),
    },
    luxury: {
      key: 'luxury',
      label: 'Atelier Silk',
      subtitle: 'Champagne ivory draped silk',
      torsoColor: 0xe9e2d2,
      accentColor: 0xb08525,
      ringColor: 0xd4af37,
      fabricTexture: createSilkIvoryTexture(maxAnisotropy),
    },
  };
}
