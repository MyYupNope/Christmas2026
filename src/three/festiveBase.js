import * as THREE from 'three';

/**
 * Helper to create a 5-pointed extruded star mesh
 */
function createStarGeometry(outerR = 0.1, innerR = 0.044, depth = 0.03) {
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i * Math.PI) / 5 + Math.PI / 2;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2
  });
  geo.center();
  return geo;
}

/**
 * Cute sculpted golden-tan Christmas tree relief with green polka dots (like reference photo!)
 */
function createTreeRelief(goldMat, greenMat) {
  const group = new THREE.Group();
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.24);
  shape.lineTo(-0.11, 0.11);
  shape.lineTo(-0.055, 0.11);
  shape.lineTo(-0.15, -0.02);
  shape.lineTo(-0.08, -0.02);
  shape.lineTo(-0.18, -0.15);
  shape.lineTo(-0.035, -0.15);
  shape.lineTo(-0.035, -0.22);
  shape.lineTo(0.035, -0.22);
  shape.lineTo(0.035, -0.15);
  shape.lineTo(0.18, -0.15);
  shape.lineTo(0.08, -0.02);
  shape.lineTo(0.15, -0.02);
  shape.lineTo(0.055, 0.11);
  shape.lineTo(0.11, 0.11);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.045,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.012,
    bevelSegments: 3
  });
  geo.center();
  const treeMesh = new THREE.Mesh(geo, goldMat);
  treeMesh.castShadow = true;
  group.add(treeMesh);

  // Cute raised forest-green polka dots on the tree relief
  const dots = [
    [0, 0.14],
    [-0.055, 0.04],
    [0.055, 0.03],
    [-0.08, -0.08],
    [0.01, -0.07],
    [0.09, -0.09]
  ];
  for (const [dx, dy] of dots) {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 8), greenMat);
    dot.position.set(dx, dy, 0.032);
    group.add(dot);
  }
  return group;
}

/**
 * Glossy metallic apple-green striped Christmas bauble with silver cap & loop
 */
function createStripedBauble() {
  const group = new THREE.Group();

  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#6db34a';
  ctx.fillRect(0, 0, 256, 256);
  // Diagonal silver-white festive stripes
  ctx.strokeStyle = '#e8f4ec';
  ctx.lineWidth = 18;
  for (let i = -256; i < 512; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 128, 256);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;

  const baubleMat = new THREE.MeshPhysicalMaterial({
    map: tex,
    roughness: 0.2,
    metalness: 0.35,
    clearcoat: 0.85,
    clearcoatRoughness: 0.1
  });
  const silverMat = new THREE.MeshStandardMaterial({
    color: 0xdce4ee,
    roughness: 0.22,
    metalness: 0.82
  });

  const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.21, 28, 22), baubleMat);
  sphere.scale.set(1, 1, 0.65);
  sphere.castShadow = true;
  group.add(sphere);

  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.052, 0.055, 16), silverMat);
  cap.position.set(0.055, 0.2, 0);
  cap.rotation.z = -0.3;
  group.add(cap);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.034, 0.009, 8, 16), silverMat);
  ring.position.set(0.072, 0.245, 0);
  ring.rotation.z = -0.3;
  group.add(ring);

  return group;
}

/**
 * Mustard-gold polka-dot wrapped gift with forest-green ribbon & bow
 */
function createPolkaGift(greenMat) {
  const group = new THREE.Group();

  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#dea03c';
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = '#fff5dc';
  for (let y = 16; y < 128; y += 32) {
    for (let x = 16; x < 128; x += 32) {
      ctx.beginPath();
      ctx.arc(x + ((y / 32) % 2) * 14, y, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;

  const boxMat = new THREE.MeshPhysicalMaterial({
    map: tex,
    roughness: 0.32,
    clearcoat: 0.45
  });

  const box = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 0.11), boxMat);
  box.castShadow = true;
  group.add(box);

  // Dark green ribbon cross
  const vRib = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.35, 0.125), greenMat);
  const hRib = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.034, 0.125), greenMat);
  hRib.position.y = 0.03;
  group.add(vRib, hRib);

  // Cute green bow loops on top
  for (const side of [-1, 1]) {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.015, 8, 14), greenMat);
    loop.position.set(side * 0.048, 0.19, 0.02);
    loop.rotation.z = side * -0.45;
    group.add(loop);
  }
  return group;
}

/**
 * Silvery-lilac metallic Christmas bell relief
 */
function createChristmasBell() {
  const group = new THREE.Group();
  const bellMat = new THREE.MeshPhysicalMaterial({
    color: 0xd2c4dc,
    roughness: 0.22,
    metalness: 0.62,
    clearcoat: 0.7
  });

  const pts = [
    new THREE.Vector2(0.0, 0.18),
    new THREE.Vector2(0.045, 0.175),
    new THREE.Vector2(0.095, 0.12),
    new THREE.Vector2(0.125, -0.02),
    new THREE.Vector2(0.165, -0.14),
    new THREE.Vector2(0.175, -0.17),
    new THREE.Vector2(0.0, -0.17)
  ];
  const bell = new THREE.Mesh(new THREE.LatheGeometry(pts, 24), bellMat);
  bell.scale.set(1, 1, 0.55);
  bell.castShadow = true;
  group.add(bell);

  const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 10), bellMat);
  clapper.position.set(0, -0.185, 0);
  group.add(clapper);

  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.012, 8, 14), bellMat);
  handle.position.set(0, 0.21, 0);
  group.add(handle);

  return group;
}

/**
 * Sculpted 3D Metallic Gold Ribbon Bow for the front center of the red base!
 */
function createGoldBow(goldMat) {
  const bow = new THREE.Group();

  // Central sculpted ribbon knot
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.092, 18, 14), goldMat);
  knot.scale.set(1.05, 0.92, 0.8);
  knot.castShadow = true;
  bow.add(knot);

  // Two lush puffed ribbon loops left & right
  for (const side of [-1, 1]) {
    const loopCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.04, 0.01, 0.02),
      new THREE.Vector3(side * 0.26, 0.14, 0.06),
      new THREE.Vector3(side * 0.44, 0.02, 0.01),
      new THREE.Vector3(side * 0.28, -0.12, 0.04),
      new THREE.Vector3(side * 0.04, -0.02, 0.02)
    ]);
    const loop = new THREE.Mesh(new THREE.TubeGeometry(loopCurve, 24, 0.056, 12, false), goldMat);
    loop.scale.set(1, 1.15, 0.48);
    loop.castShadow = true;
    bow.add(loop);

    // Flowing ribbon tail angled downward left & right
    const tailShape = new THREE.Shape();
    tailShape.moveTo(0, 0.045);
    tailShape.lineTo(0.62, 0.055);
    tailShape.lineTo(0.54, 0.0);
    tailShape.lineTo(0.62, -0.055);
    tailShape.lineTo(0, -0.045);
    tailShape.closePath();

    const tailGeo = new THREE.ExtrudeGeometry(tailShape, {
      depth: 0.026,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.006,
      bevelSegments: 2
    });
    const tail = new THREE.Mesh(tailGeo, goldMat);
    tail.position.set(side * 0.04, -0.04, 0.015);
    if (side === -1) {
      tail.scale.x = -1;
    }
    tail.rotation.z = side * -0.34;
    tail.rotation.y = side * -0.18;
    tail.castShadow = true;
    bow.add(tail);
  }

  return bow;
}

/**
 * Helper to place a 3D relief ornament cleanly onto the sloped curved wall of the flared red base
 */
function placeOnFlaredBase(baseGroup, obj, angleRad, yPos, extraRotZ = 0, radiusOffset = 0.02) {
  // Base wall linearly flares from r=2.30 at y=-1.18 to r=2.59 at y=-2.04
  const t = THREE.MathUtils.clamp((-1.18 - yPos) / (-1.18 - -2.04), 0, 1);
  const r = THREE.MathUtils.lerp(2.30, 2.59, t) + radiusOffset;
  const slopeAngle = Math.atan2(2.59 - 2.30, 0.86); // ~0.32 rad outward tilt

  const holder = new THREE.Group();
  holder.position.set(Math.sin(angleRad) * r, yPos, Math.cos(angleRad) * r);
  holder.rotation.y = angleRad;
  holder.rotation.x = -slopeAngle;
  obj.rotation.z += extraRotZ;
  holder.add(obj);
  baseGroup.add(holder);
}

/**
 * Builds the entire Flared Glossy Red Christmas Snow Globe Base inspired by the user's reference photo!
 */
export function createFestiveRedBase() {
  const group = new THREE.Group();

  // Glossy lacquered festive crimson-red resin material
  const redResinMat = new THREE.MeshPhysicalMaterial({
    color: 0xb6171e,
    roughness: 0.22,
    metalness: 0.08,
    clearcoat: 0.82,
    clearcoatRoughness: 0.14
  });

  // Warm metallic brushed champagne-gold material (ribbon, bow, stars)
  const goldRibbonMat = new THREE.MeshPhysicalMaterial({
    color: 0xe6be72,
    roughness: 0.26,
    metalness: 0.72,
    clearcoat: 0.45
  });

  // Soft warm gold-tan material for the wooden Christmas tree relief
  const treeGoldMat = new THREE.MeshStandardMaterial({
    color: 0xd4c298,
    roughness: 0.42,
    metalness: 0.2
  });

  // Forest-green holly & gift ribbon material
  const hollyGreenMat = new THREE.MeshPhysicalMaterial({
    color: 0x1a5e34,
    roughness: 0.34,
    clearcoat: 0.4
  });

  // Bright glossy holly berry red
  const berryMat = new THREE.MeshPhysicalMaterial({
    color: 0xe5242a,
    roughness: 0.18,
    clearcoat: 0.85
  });

  // --- 1. Flared Classic Snow-Globe Pedestal Profile (hugs glass flush at top, flares smoothly to wider bottom lip!) ---
  const lathePts = [
    new THREE.Vector2(0.0, -2.20),
    new THREE.Vector2(2.60, -2.20),   // flat sturdy bottom
    new THREE.Vector2(2.67, -2.14),   // rounded bottom lip
    new THREE.Vector2(2.66, -2.06),
    new THREE.Vector2(2.59, -2.02),   // step into main flared red body
    new THREE.Vector2(2.30, -1.18),   // smooth upward inward flare
    new THREE.Vector2(2.36, -1.12),   // subtle rolled upper rim hugging glass flush
    new THREE.Vector2(2.30, -1.06),
    new THREE.Vector2(2.18, -1.08),   // recessed seat for glass dome
    new THREE.Vector2(0.0, -1.08)
  ];
  const baseMesh = new THREE.Mesh(new THREE.LatheGeometry(lathePts, 64), redResinMat);
  baseMesh.receiveShadow = true;
  baseMesh.castShadow = true;
  group.add(baseMesh);

  // --- 2. Metallic Gold Ribbon Wrapped Around Upper Base + 3D Front Bow ---
  const ribbonBand = new THREE.Mesh(
    new THREE.CylinderGeometry(2.345, 2.388, 0.12, 64, 1, true),
    goldRibbonMat
  );
  ribbonBand.position.y = -1.33;
  group.add(ribbonBand);

  const frontBow = createGoldBow(goldRibbonMat);
  placeOnFlaredBase(group, frontBow, 0, -1.35, 0, 0.055);

  // --- 3. 360° Sculpted Holly Leaf & Red Berry Garland Around the Lower Rim ---
  const hollyCount = 26;
  const leafGeo = new THREE.SphereGeometry(0.075, 10, 8);
  leafGeo.scale(1.45, 0.65, 0.35);
  const berryGeo = new THREE.SphereGeometry(0.032, 10, 8);

  for (let i = 0; i < hollyCount; i++) {
    const angle = (i / hollyCount) * Math.PI * 2;
    const sprig = new THREE.Group();

    // Two angled dark-green holly leaves
    for (const side of [-1, 1]) {
      const leaf = new THREE.Mesh(leafGeo, hollyGreenMat);
      leaf.position.set(side * 0.075, side * 0.02, 0.01);
      leaf.rotation.z = side * 0.45;
      sprig.add(leaf);
    }
    const topLeaf = new THREE.Mesh(leafGeo, hollyGreenMat);
    topLeaf.position.set(0, 0.07, 0.01);
    topLeaf.rotation.z = Math.PI / 2;
    sprig.add(topLeaf);

    // Trio of glossy red holly berries
    for (const [bx, by] of [[0, 0.01], [-0.036, -0.02], [0.036, -0.02]]) {
      const berry = new THREE.Mesh(berryGeo, berryMat);
      berry.position.set(bx, by, 0.038);
      sprig.add(berry);
    }

    placeOnFlaredBase(group, sprig, angle, -1.94, 0, 0.025);
  }

  // --- 4. Hero Front Sculpted Ornaments (inspired directly by your attached photo!) ---
  // Front-Left: Glossy green striped bauble
  placeOnFlaredBase(group, createStripedBauble(), -0.22, -1.83, 0.14, 0.04);

  // Front-Center-Right: Cute warm-gold Christmas tree with green dots
  placeOnFlaredBase(group, createTreeRelief(treeGoldMat, hollyGreenMat), 0.12, -1.82, -0.1, 0.035);

  // Right-Front: Mustard polka-dot wrapped gift with green bow
  placeOnFlaredBase(group, createPolkaGift(hollyGreenMat), 0.72, -1.78, 0.12, 0.035);

  // Left-Front: Silvery-lilac tilted Christmas bell (proud 3D relief!)
  placeOnFlaredBase(group, createChristmasBell(), -0.78, -1.77, -0.35, 0.085);

  // --- 5. Continue Ornaments Around Sides & Back for Rich 360° Spin! ---
  placeOnFlaredBase(group, createStripedBauble(), 1.58, -1.82, -0.12, 0.04);
  placeOnFlaredBase(group, createTreeRelief(treeGoldMat, hollyGreenMat), 2.38, -1.82, 0.08, 0.035);
  placeOnFlaredBase(group, createPolkaGift(hollyGreenMat), Math.PI, -1.78, -0.08, 0.035);
  placeOnFlaredBase(group, createChristmasBell(), -2.35, -1.77, 0.32, 0.085);
  placeOnFlaredBase(group, createStripedBauble(), -1.55, -1.82, 0.15, 0.04);

  // --- 6. Scattered Raised Metallic Gold Stars ---
  const starGeo = createStarGeometry(0.082, 0.036, 0.025);
  const starPlacements = [
    [0.32, -1.62, 0.15],
    [-0.56, -1.54, -0.2],
    [1.16, -1.58, 0.25],
    [1.98, -1.60, -0.15],
    [2.78, -1.56, 0.18],
    [-2.75, -1.58, -0.22],
    [-1.96, -1.56, 0.12],
    [-1.18, -1.60, -0.18]
  ];
  for (const [ang, sy, rot] of starPlacements) {
    const star = new THREE.Mesh(starGeo, goldRibbonMat);
    placeOnFlaredBase(group, star, ang, sy, rot, 0.028);
  }

  return group;
}
