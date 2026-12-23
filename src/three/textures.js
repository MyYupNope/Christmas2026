import * as THREE from 'three';

function overlayKnitStitches(ctx, w, h, alpha = 0.08) {
  ctx.save();
  ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
  ctx.lineWidth = 1.2;
  for (let y = 0; y < h; y += 8) {
    for (let x = 0; x < w; x += 10) {
      ctx.beginPath();
      ctx.moveTo(x + 1, y + 1);
      ctx.lineTo(x + 5, y + 7);
      ctx.lineTo(x + 9, y + 1);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawSnowflake(ctx, cx, cy, r, color) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2.2, r * 0.16);
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r);
    ctx.moveTo(0, -r * 0.55);
    ctx.lineTo(-r * 0.28, -r * 0.8);
    ctx.moveTo(0, -r * 0.55);
    ctx.lineTo(r * 0.28, -r * 0.8);
    ctx.stroke();
  }
  ctx.restore();
}

function drawReindeer(ctx, cx, cy, scale, color) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  const pixels = [
    [-2, -5], [-1, -4], [2, -5], [1, -4],
    [0, -3], [1, -3], [2, -2], [1, -2], [0, -2],
    [-4, -1], [-3, -1], [-2, -1], [-1, -1], [0, -1],
    [-4, 0], [-3, 0], [-2, 0], [-1, 0], [0, 0],
    [-4, 1], [-3, 1], [0, 1],
    [-4, 2], [-2, 2], [0, 2], [1, 2]
  ];
  for (const [px, py] of pixels) {
    ctx.fillRect(px * 6, py * 6, 5.5, 5.5);
  }
  ctx.restore();
}

function drawRibbedBorder(ctx, w, y, h, baseColor, stripeColor) {
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, y, w, h);
  ctx.fillStyle = stripeColor;
  ctx.fillRect(0, y + 4, w, 5);
  ctx.fillRect(0, y + h - 9, w, 5);
  ctx.fillStyle = 'rgba(0,0,0,0.08)';
  for (let x = 0; x < w; x += 12) {
    ctx.fillRect(x, y, 4, h);
  }
}

/**
 * Generates 8 bright, light-colored Playmobil-style knitted Christmas sweater textures!
 */
export function createSweaterTexture(style) {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  switch (style) {
    case 'playmobil-rose-reindeer': {
      // Bright snow-white & cheerful rosy-crimson Fair Isle reindeer knit
      ctx.fillStyle = '#fff6f2';
      ctx.fillRect(0, 0, size, size);
      ctx.fillStyle = '#e55353';
      ctx.fillRect(0, 155, size, 175);
      ctx.fillStyle = '#48a878';
      ctx.fillRect(0, 95, size, 32);
      ctx.fillRect(0, 355, size, 32);
      for (let x = 44; x < size; x += 116) {
        drawReindeer(ctx, x, 245, 1.38, '#ffffff');
        drawSnowflake(ctx, x + 58, 195, 13, '#ffe58f');
      }
      for (let x = 24; x < size; x += 48) {
        drawSnowflake(ctx, x, 111, 9, '#ffffff');
        drawSnowflake(ctx, x, 371, 9, '#ffffff');
      }
      drawRibbedBorder(ctx, size, 0, 52, '#e55353', '#ffe58f');
      drawRibbedBorder(ctx, size, size - 52, 52, '#48a878', '#ffffff');
      break;
    }

    case 'playmobil-powder-blue': {
      // Light powder-blue & champagne-gold winter starlight sweater
      ctx.fillStyle = '#a8d1f0';
      ctx.fillRect(0, 0, size, size);
      ctx.fillStyle = '#7bb4e3';
      ctx.fillRect(0, 155, size, 180);
      for (let x = 32; x < size; x += 64) {
        drawSnowflake(ctx, x, 245, 22, '#ffffff');
        drawSnowflake(ctx, x + 32, 185, 12, '#ffdf7e');
        drawSnowflake(ctx, x + 32, 305, 12, '#ffdf7e');
      }
      ctx.fillStyle = '#ffffff';
      for (let x = 16; x < size; x += 32) {
        ctx.beginPath();
        ctx.arc(x, 120, 5, 0, Math.PI * 2);
        ctx.arc(x, 370, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      drawRibbedBorder(ctx, size, 0, 50, '#6ba6d9', '#ffffff');
      drawRibbedBorder(ctx, size, size - 50, 50, '#6ba6d9', '#ffdf7e');
      break;
    }

    case 'playmobil-mint-tartan': {
      // Fresh light mint-pine & warm cream festive tartan plaid
      ctx.fillStyle = '#8ad1ae';
      ctx.fillRect(0, 0, size, size);
      ctx.fillStyle = 'rgba(232, 92, 92, 0.72)';
      ctx.fillRect(0, 165, size, 165);
      for (let x = 0; x < size; x += 64) {
        ctx.fillStyle = 'rgba(72, 156, 114, 0.65)';
        ctx.fillRect(x, 165, 24, 165);
        ctx.fillStyle = '#fff5d6';
        ctx.fillRect(x + 10, 165, 5, 165);
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 200, size, 6);
      ctx.fillRect(0, 290, size, 6);
      ctx.fillStyle = '#ffe17d';
      ctx.fillRect(0, 244, size, 5);
      for (let x = 42; x < size; x += 84) {
        drawSnowflake(ctx, x, 118, 14, '#ffffff');
        drawSnowflake(ctx, x, 378, 14, '#ffffff');
      }
      drawRibbedBorder(ctx, size, 0, 50, '#59b086', '#ffffff');
      drawRibbedBorder(ctx, size, size - 50, 50, '#59b086', '#ffe17d');
      break;
    }

    case 'playmobil-cream-holly': {
      // Soft ivory-cream knit with bright green holly & ruby berries
      ctx.fillStyle = '#fbf4e4';
      ctx.fillRect(0, 0, size, size);
      ctx.strokeStyle = '#e56b6f';
      ctx.lineWidth = 8;
      for (const baseY of [130, 360]) {
        ctx.beginPath();
        for (let x = 0; x <= size; x += 32) {
          ctx.lineTo(x, baseY + (x % 64 === 0 ? -12 : 12));
        }
        ctx.stroke();
      }
      for (let x = 52; x < size; x += 102) {
        ctx.save();
        ctx.translate(x, 246);
        ctx.fillStyle = '#3da367';
        for (const ang of [-0.45, 0.45]) {
          ctx.save();
          ctx.rotate(ang);
          ctx.beginPath();
          ctx.ellipse(20, 0, 22, 11, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.fillStyle = '#eb444e';
        ctx.beginPath();
        ctx.arc(0, -4, 7, 0, Math.PI * 2);
        ctx.arc(-7, 5, 7, 0, Math.PI * 2);
        ctx.arc(7, 5, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      drawRibbedBorder(ctx, size, 0, 50, '#e56b6f', '#ffe28a');
      drawRibbedBorder(ctx, size, size - 50, 50, '#3da367', '#ffffff');
      break;
    }

    case 'playmobil-ice-nordic': {
      // Crisp glacier-white & sky-blue Nordic diamond knit
      ctx.fillStyle = '#f4faff';
      ctx.fillRect(0, 0, size, size);
      ctx.fillStyle = '#6db5e8';
      ctx.fillRect(0, 90, size, 90);
      ctx.fillRect(0, 320, size, 75);
      ctx.fillStyle = '#4f99d4';
      ctx.fillRect(0, 215, size, 70);
      for (let x = 32; x < size; x += 64) {
        drawSnowflake(ctx, x, 136, 20, '#ffffff');
        drawSnowflake(ctx, x + 32, 250, 17, '#e2f3ff');
        drawSnowflake(ctx, x, 358, 16, '#ffffff');
      }
      drawRibbedBorder(ctx, size, 0, 48, '#4f99d4', '#ffffff');
      drawRibbedBorder(ctx, size, size - 48, 48, '#4f99d4', '#ffffff');
      break;
    }

    case 'playmobil-coral-santa': {
      // Bright cheerful Playmobil coral-red Santa sweater with white fluffy trim & gold buckle
      ctx.fillStyle = '#ef4747';
      ctx.fillRect(0, 0, size, size);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(size * 0.44, 0, size * 0.12, size);
      ctx.fillStyle = '#374151';
      ctx.fillRect(0, 285, size, 58);
      ctx.strokeStyle = '#ffd666';
      ctx.lineWidth = 14;
      ctx.strokeRect(size * 0.41, 280, size * 0.18, 68);
      ctx.fillStyle = '#374151';
      for (const y of [130, 195, 250]) {
        ctx.beginPath();
        ctx.arc(size * 0.5, y, 9, 0, Math.PI * 2);
        ctx.fill();
      }
      drawRibbedBorder(ctx, size, 0, 56, '#ffffff', '#f3f4f6');
      drawRibbedBorder(ctx, size, size - 56, 56, '#ffffff', '#f3f4f6');
      break;
    }

    case 'playmobil-vanilla-tree': {
      // Warm vanilla-cream cable knit with a bright cheerful Christmas tree
      ctx.fillStyle = '#fff9ed';
      ctx.fillRect(0, 0, size, size);
      ctx.fillStyle = 'rgba(215, 194, 156, 0.25)';
      for (let x = 20; x < size; x += 48) {
        ctx.fillRect(x, 0, 12, size);
      }
      const cx = size * 0.5;
      ctx.fillStyle = '#a06a42';
      ctx.fillRect(cx - 14, 340, 28, 38);
      ctx.fillStyle = '#38a169';
      for (const [y, halfW, h] of [[125, 42, 72], [180, 62, 82], [244, 82, 98]]) {
        ctx.beginPath();
        ctx.moveTo(cx, y);
        ctx.lineTo(cx - halfW, y + h);
        ctx.lineTo(cx + halfW, y + h);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = '#ffd659';
      ctx.beginPath();
      ctx.arc(cx, 118, 14, 0, Math.PI * 2);
      ctx.fill();
      const bulbs = [[-22, 200, '#ff595e'], [24, 224, '#ffd659'], [-36, 286, '#4cc9f0'], [34, 294, '#ff595e'], [0, 256, '#ffffff'], [-12, 318, '#ffd659'], [20, 326, '#ff7b7b']];
      for (const [dx, by, col] of bulbs) {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(cx + dx, by, 8, 0, Math.PI * 2);
        ctx.fill();
      }
      for (const sx of [68, 444]) {
        drawSnowflake(ctx, sx, 220, 18, '#e55353');
        drawSnowflake(ctx, sx, 310, 14, '#38a169');
      }
      drawRibbedBorder(ctx, size, 0, 48, '#38a169', '#ff595e');
      drawRibbedBorder(ctx, size, size - 48, 48, '#ff595e', '#38a169');
      break;
    }

    case 'playmobil-pearl-lights':
    default: {
      // Light pearl-silver & pastel fairy-lights sweater
      ctx.fillStyle = '#e5ebf3';
      ctx.fillRect(0, 0, size, size);
      const bulbColors = ['#ff595e', '#ffca3a', '#38bdf8', '#38b000', '#ff9f1c'];
      for (const rowY of [160, 265, 355]) {
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 4;
        ctx.beginPath();
        for (let x = 0; x <= size; x += 16) {
          ctx.lineTo(x, rowY + Math.sin((x / size) * Math.PI * 4) * 16);
        }
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
          const bx = i * 64 + 28;
          const by = rowY + Math.sin((bx / size) * Math.PI * 4) * 16 + 11;
          const col = bulbColors[(i + rowY) % bulbColors.length];
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.ellipse(bx, by, 9, 13, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      drawRibbedBorder(ctx, size, 0, 48, '#94a3b8', '#ffca3a');
      drawRibbedBorder(ctx, size, size - 48, 48, '#94a3b8', '#ff595e');
      break;
    }
  }

  overlayKnitStitches(ctx, size, size, 0.08);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a sleek modern lacquered Christmas-red & brushed champagne-gold base badge texture
 */
export function createPlaqueTexture(title, subtitle) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 180;
  const ctx = c.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 1024, 0);
  grad.addColorStop(0, '#96151b');
  grad.addColorStop(0.5, '#ba1c23');
  grad.addColorStop(1, '#96151b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 180);

  ctx.strokeStyle = 'rgba(248, 224, 158, 0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 16, 976, 148);

  ctx.fillStyle = '#fff3d1';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '600 44px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillText(title, 512, 72);

  ctx.font = '500 22px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillStyle = 'rgba(255, 244, 218, 0.82)';
  ctx.fillText(subtitle, 512, 124);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Soft glowing radial snowflake sprite texture
 */
export function createSnowflakeSprite() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.45, 'rgba(242,249,255,0.88)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);

  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Soft billowing blizzard flurry puff sprite for momentary whiteout snowstorms
 */
export function createBlizzardPuffSprite() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  // Soft multi-lobe powdery snow gust cloud
  const lobes = [
    [64, 64, 52, 0.55],
    [48, 56, 34, 0.35],
    [82, 60, 32, 0.35],
    [60, 78, 34, 0.3]
  ];
  for (const [x, y, r, alpha] of lobes) {
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, `rgba(255,255,255,${alpha})`);
    g.addColorStop(0.55, `rgba(240,248,255,${alpha * 0.45})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function createCrescentMoonCanvas() {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  // Draw clean crescent cutout on an offscreen canvas first
  const moonCanvas = document.createElement('canvas');
  moonCanvas.width = size;
  moonCanvas.height = size;
  const m = moonCanvas.getContext('2d');

  const moonGrad = m.createRadialGradient(110, 118, 12, 128, 128, 86);
  moonGrad.addColorStop(0, '#fffdf2');
  moonGrad.addColorStop(0.75, '#fae4a2');
  moonGrad.addColorStop(1, '#e8c468');
  m.fillStyle = moonGrad;
  m.beginPath();
  m.arc(128, 128, 76, 0, Math.PI * 2);
  m.fill();

  // Transparent cutout for the crescent hollow (blends 100% seamlessly into the starry sky!)
  m.globalCompositeOperation = 'destination-out';
  m.beginPath();
  m.arc(162, 112, 66, 0, Math.PI * 2);
  m.fill();

  // Soft outer moonlight halo behind the crescent
  const halo = ctx.createRadialGradient(122, 130, 30, 128, 128, 124);
  halo.addColorStop(0, 'rgba(255, 244, 198, 0.36)');
  halo.addColorStop(0.55, 'rgba(180, 215, 255, 0.14)');
  halo.addColorStop(1, 'rgba(180, 215, 255, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, size, size);

  ctx.drawImage(moonCanvas, 0, 0);
  return c;
}

/**
 * Clean transparent glowing crescent moon sprite (no dark eclipse disc!)
 */
export function createCrescentMoonSprite() {
  const tex = new THREE.CanvasTexture(createCrescentMoonCanvas());
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createCrescentMoonDataUrl() {
  return createCrescentMoonCanvas().toDataURL('image/png');
}

/**
 * Generates a bright, smooth spherical Playmobil head texture.
 * Centered at UV u=0.5 (x=256) with clean blending into light porcelain-peach Playmobil skin!
 */
export function createHeadFaceTexture(imageUrl, skinTone = '#f2c8ad') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');

  ctx.fillStyle = skinTone;
  ctx.fillRect(0, 0, 512, 256);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    ctx.fillStyle = skinTone;
    ctx.fillRect(0, 0, 512, 256);

    // Clean 1:1 natural proportion face printed smoothly onto the front of the rounded Playmobil head
    const faceW = 168;
    const faceH = 176;
    const cx = 256;
    const cy = 132;
    const fx = cx - faceW / 2;
    const fy = cy - faceH / 2;

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, cy, faceW * 0.44, faceH * 0.45, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(img, fx, fy, faceW, faceH);
    ctx.restore();

    // Smooth radial blend into light Playmobil skin tone
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(faceW * 0.48, faceH * 0.48);
    const edgeGrad = ctx.createRadialGradient(0, 0, 0.62, 0, 0, 1.0);
    edgeGrad.addColorStop(0, 'rgba(0,0,0,0)');
    edgeGrad.addColorStop(0.62, 'rgba(0,0,0,0)');
    edgeGrad.addColorStop(1, skinTone);
    ctx.fillStyle = edgeGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 1.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    tex.needsUpdate = true;
  };
  img.src = imageUrl;

  return tex;
}
