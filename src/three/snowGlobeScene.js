import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { FRIENDS } from '../data/friends.js';
import { createSnowflakeSprite, createBlizzardPuffSprite } from './textures.js';
import { createActionFigure, createPlaymobilElf, createPlaymobilSanta } from './actionFigures.js';
import { createFestiveRedBase } from './festiveBase.js';

const GLOBE_RADIUS = 2.68;
const GROUND_Y = -0.82;

/**
 * Hero 3D Snowman for Scene 1 (Front-Left with Friends #1 & #2)
 */
function createSnowman() {
  const group = new THREE.Group();
  const snowMat = new THREE.MeshStandardMaterial({ color: 0xf7fbff, roughness: 0.72 });
  const coalMat = new THREE.MeshStandardMaterial({ color: 0x181a20, roughness: 0.45 });
  const scarfRed = new THREE.MeshStandardMaterial({ color: 0xc62828, roughness: 0.85 });
  const scarfCream = new THREE.MeshStandardMaterial({ color: 0xf8f1e1, roughness: 0.85 });
  const twigMat = new THREE.MeshStandardMaterial({ color: 0x5c3b21, roughness: 0.92 });

  // Three organic slightly squashed snow spheres
  const bot = new THREE.Mesh(new THREE.SphereGeometry(0.27, 24, 18), snowMat);
  bot.scale.set(1.04, 0.92, 1.04);
  bot.position.y = 0.22;
  bot.castShadow = true;
  bot.receiveShadow = true;
  group.add(bot);

  const mid = new THREE.Mesh(new THREE.SphereGeometry(0.2, 22, 16), snowMat);
  mid.scale.set(1.02, 0.95, 1.02);
  mid.position.y = 0.56;
  mid.castShadow = true;
  group.add(mid);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.145, 22, 16), snowMat);
  head.position.y = 0.84;
  head.castShadow = true;
  group.add(head);

  // Bright sculpted orange carrot nose
  const carrot = new THREE.Mesh(
    new THREE.ConeGeometry(0.028, 0.14, 12),
    new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.5 })
  );
  carrot.rotation.x = Math.PI / 2;
  carrot.position.set(0, 0.84, 0.19);
  group.add(carrot);

  // Shiny coal eyes + cheerful dotted smile
  for (const ex of [-0.048, 0.048]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.017, 10, 8), coalMat);
    eye.position.set(ex, 0.88, 0.132);
    group.add(eye);
  }
  for (let i = -2; i <= 2; i++) {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.01, 8, 6), coalMat);
    const angle = i * 0.18;
    dot.position.set(Math.sin(angle) * 0.138, 0.79 - Math.cos(angle) * 0.015 + 0.012, Math.cos(angle) * 0.138);
    group.add(dot);
  }

  // Coal belly buttons
  for (const by of [0.48, 0.57, 0.65]) {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 8), coalMat);
    btn.position.set(0, by, 0.198);
    group.add(btn);
  }

  // Cozy knitted scarf around neck + fluttering tail
  const neckWrap = new THREE.Mesh(new THREE.TorusGeometry(0.138, 0.032, 10, 24), scarfRed);
  neckWrap.rotation.x = Math.PI / 2;
  neckWrap.position.y = 0.715;
  group.add(neckWrap);

  const stripe = new THREE.Mesh(new THREE.TorusGeometry(0.142, 0.014, 8, 24), scarfCream);
  stripe.rotation.x = Math.PI / 2;
  stripe.position.y = 0.715;
  group.add(stripe);

  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.09, 0.7, 0.1),
    new THREE.Vector3(0.13, 0.58, 0.16),
    new THREE.Vector3(0.16, 0.48, 0.17)
  ]);
  const scarfTail = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 10, 0.025, 8, false), scarfRed);
  scarfTail.scale.set(1.2, 1, 0.45);
  group.add(scarfTail);

  // Classic winter top hat with red band & golden holly accent
  const hatGroup = new THREE.Group();
  hatGroup.position.set(0, 0.96, 0);
  hatGroup.rotation.z = -0.1;
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.022, 22), coalMat);
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.105, 0.17, 22), coalMat);
  crown.position.y = 0.09;
  const ribbon = new THREE.Mesh(new THREE.CylinderGeometry(0.111, 0.109, 0.035, 22), scarfRed);
  ribbon.position.y = 0.03;
  hatGroup.add(brim, crown, ribbon);
  group.add(hatGroup);

  // Branched wooden twig arms
  for (const side of [-1, 1]) {
    const armCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.17, 0.59, 0),
      new THREE.Vector3(side * 0.34, 0.66, 0.04),
      new THREE.Vector3(side * 0.46, 0.76, 0.08)
    ]);
    const arm = new THREE.Mesh(new THREE.TubeGeometry(armCurve, 8, 0.014, 6, false), twigMat);
    group.add(arm);

    const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.011, 0.1, 6), twigMat);
    fork.position.set(side * 0.41, 0.76, 0.06);
    fork.rotation.z = side * -0.4;
    group.add(fork);
  }

  return group;
}

/**
 * Glowing Outdoor Winter Firepit & Timber Log for Scene 2 (Front-Right with Friends #3 & #4)
 */
function createWinterFirepit() {
  const group = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x5c6470, roughness: 0.88 });
  const logMat = new THREE.MeshStandardMaterial({ color: 0x4e2e19, roughness: 0.92 });

  // Circle of winter stones
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(0.065, 1), stoneMat);
    stone.scale.set(1.1, 0.65, 0.9);
    stone.position.set(Math.cos(a) * 0.21, 0.035, Math.sin(a) * 0.21);
    group.add(stone);
  }

  // Crossed firewood logs
  for (const rot of [0.3, 1.35, 2.35]) {
    const log = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.03, 0.28, 8), logMat);
    log.rotation.z = Math.PI / 2 - 0.18;
    log.rotation.y = rot;
    log.position.y = 0.06;
    group.add(log);
  }

  // Animated glowing stylized flames
  const flameOuter = new THREE.Mesh(
    new THREE.ConeGeometry(0.11, 0.28, 12),
    new THREE.MeshStandardMaterial({
      color: 0xff6b2b,
      emissive: 0xff5500,
      emissiveIntensity: 2.1,
      transparent: true,
      opacity: 0.9
    })
  );
  flameOuter.position.y = 0.18;
  group.add(flameOuter);

  const flameCore = new THREE.Mesh(
    new THREE.ConeGeometry(0.06, 0.19, 10),
    new THREE.MeshStandardMaterial({
      color: 0xffe484,
      emissive: 0xffd166,
      emissiveIntensity: 2.6
    })
  );
  flameCore.position.y = 0.15;
  group.add(flameCore);

  const fireLight = new THREE.PointLight(0xff9438, 1.65, 3.2);
  fireLight.position.set(0, 0.35, 0);
  group.add(fireLight);

  group.userData = { flameOuter, flameCore, fireLight };
  return group;
}

/**
 * Wooden Winter Toboggan Sled & Snowball Pile for Scene 3 (Back-Left with Friends #5 & #6)
 */
function createWinterSled() {
  const group = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x8b4c28, roughness: 0.7 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xd2dce6, roughness: 0.3, metalness: 0.7 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0xb8292f, roughness: 0.55 });

  // Two metal runners with curved front tips
  for (const side of [-0.14, 0.14]) {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.28, 0.02, side),
      new THREE.Vector3(0.2, 0.02, side),
      new THREE.Vector3(0.32, 0.08, side),
      new THREE.Vector3(0.34, 0.16, side)
    ]);
    const runner = new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.012, 6, false), steelMat);
    group.add(runner);
  }

  // Wooden deck slats
  for (let s = -0.11; s <= 0.11; s += 0.072) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.016, 0.048), woodMat);
    slat.position.set(-0.02, 0.095, s);
    slat.castShadow = true;
    group.add(slat);
  }

  // Cross bars & red festive pull cord
  for (const bx of [-0.18, 0.12]) {
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.07, 0.29), redMat);
    strut.position.set(bx, 0.06, 0);
    group.add(strut);
  }

  // Cute stack of snowballs next to the sled
  const snowMat = new THREE.MeshStandardMaterial({ color: 0xf7fbff, roughness: 0.72 });
  const ballCoords = [[-0.36, 0.04, 0.24], [-0.28, 0.04, 0.29], [-0.32, 0.04, 0.19], [-0.32, 0.1, 0.24]];
  for (const [x, y, z] of ballCoords) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), snowMat);
    b.position.set(x, y, z);
    group.add(b);
  }

  return group;
}

/**
 * Modern Nordic Glass-Front A-Frame Winter Chalet (Back Center-Right backdrop)
 */
function createModernChalet() {
  const chalet = new THREE.Group();
  const darkWood = new THREE.MeshStandardMaterial({ color: 0x262932, roughness: 0.72 });
  const warmTimber = new THREE.MeshStandardMaterial({ color: 0x8a5a36, roughness: 0.75 });
  const snowMat = new THREE.MeshStandardMaterial({ color: 0xf4f9ff, roughness: 0.65 });
  const glassGlow = new THREE.MeshStandardMaterial({
    color: 0xffdf99,
    emissive: 0xffb347,
    emissiveIntensity: 1.35,
    roughness: 0.18
  });

  // Modern A-frame triangular prism shell
  const roofShape = new THREE.Shape();
  roofShape.moveTo(-0.48, 0);
  roofShape.lineTo(0, 0.78);
  roofShape.lineTo(0.48, 0);
  roofShape.closePath();

  const extrude = new THREE.ExtrudeGeometry(roofShape, { depth: 0.62, bevelEnabled: false });
  extrude.translate(0, 0, -0.31);
  const frame = new THREE.Mesh(extrude, darkWood);
  frame.castShadow = true;
  chalet.add(frame);

  // Thick snow-blanketed modern roof slabs
  for (const side of [-1, 1]) {
    const slab = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.055, 0.72), snowMat);
    slab.position.set(side * 0.25, 0.42, 0);
    slab.rotation.z = side * -1.02;
    slab.castShadow = true;
    chalet.add(slab);
  }

  // Floor-to-ceiling glowing architectural glass gable front
  const winShape = new THREE.Shape();
  winShape.moveTo(-0.34, 0.05);
  winShape.lineTo(0, 0.62);
  winShape.lineTo(0.34, 0.05);
  winShape.closePath();
  const winMesh = new THREE.Mesh(new THREE.ShapeGeometry(winShape), glassGlow);
  winMesh.position.z = 0.315;
  chalet.add(winMesh);

  // Sleek timber mullions across the glass facade
  const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.57, 0.02), darkWood);
  vBar.position.set(0, 0.33, 0.322);
  const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.025, 0.02), darkWood);
  hBar.position.set(0, 0.28, 0.322);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.05, 0.85), warmTimber);
  deck.position.y = 0.025;
  chalet.add(vBar, hBar, deck);

  // Modern matte-black flue chimney
  const flue = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.32, 12), darkWood);
  flue.position.set(0.16, 0.72, -0.06);
  chalet.add(flue);

  return chalet;
}

/**
 * Layered, Snow-Dusted Pine Tree with Slowly Flickering Ornaments & Optional Star
 */
function createPineTree(scale = 1, isHero = false, ornamentRegistry = null) {
  const tree = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.085, 0.28, 12),
    new THREE.MeshStandardMaterial({ color: 0x54331d, roughness: 0.9 })
  );
  trunk.position.y = 0.14;
  tree.add(trunk);

  const pineMat = new THREE.MeshStandardMaterial({ color: 0x174d33, roughness: 0.82 });
  const snowCapMat = new THREE.MeshStandardMaterial({ color: 0xf4f9ff, roughness: 0.68 });

  const tiers = [
    { y: 0.42, r: 0.38, h: 0.48 },
    { y: 0.72, r: 0.30, h: 0.43 },
    { y: 0.98, r: 0.21, h: 0.36 },
    { y: 1.2, r: 0.12, h: 0.26 }
  ];

  for (const t of tiers) {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(t.r, t.h, 14), pineMat);
    cone.position.y = t.y;
    cone.castShadow = true;
    tree.add(cone);

    const cap = new THREE.Mesh(new THREE.ConeGeometry(t.r * 0.72, t.h * 0.4, 14), snowCapMat);
    cap.position.y = t.y + t.h * 0.31;
    tree.add(cap);
  }

  const orbColors = [
    0xffd86b, // warm gold
    0xff4d5a, // ruby red
    0xfff6d6, // warm white
    0x48e5e5, // ice cyan
    0xff9f43, // amber orange
    0x4ade80, // emerald green
    0xf472b6, // berry pink
    0xa78bfa, // festive violet
    0x60a5fa, // sky blue
    0xfb7185  // coral rose
  ];
  const orbCount = isHero ? 28 : 16;
  const orbGeo = new THREE.SphereGeometry(isHero ? 0.033 : 0.028, 10, 8);
  const tierPattern = [0, 0, 1, 0, 1, 2, 1, 2, 3, 0, 2, 1];
  const tierHeights = [0.33, 0.61, 0.88, 1.12];
  const tierRadii = [0.33, 0.25, 0.17, 0.095];

  for (let i = 0; i < orbCount; i++) {
    // Golden-angle spiral keeps doubled bulbs evenly spaced without crowding
    const angle = i * 2.39996 + (isHero ? 0.2 : 0.7);
    const tierIdx = tierPattern[i % tierPattern.length];
    const h = tierHeights[tierIdx] + ((i % 3) - 1) * 0.028;
    const rad = tierRadii[tierIdx];
    const col = orbColors[i % orbColors.length];
    const orbMat = new THREE.MeshStandardMaterial({
      color: col,
      emissive: col,
      emissiveIntensity: 0.85,
      roughness: 0.18,
      metalness: 0.25
    });
    const orb = new THREE.Mesh(orbGeo, orbMat);
    orb.position.set(Math.cos(angle) * rad, h, Math.sin(angle) * rad);
    tree.add(orb);

    if (ornamentRegistry) {
      ornamentRegistry.push({
        mesh: orb,
        mat: orbMat,
        phase: Math.random() * Math.PI * 2,
        speed: 0.55 + Math.random() * 0.75, // calm, unhurried fairy-light flash
        minGlow: 0.06,
        maxGlow: 2.35
      });
    }
  }

  if (isHero) {
    const starMat = new THREE.MeshStandardMaterial({
      color: 0xffe082,
      emissive: 0xffc947,
      emissiveIntensity: 1.6,
      roughness: 0.2
    });
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.085, 0), starMat);
    star.position.y = 1.38;
    tree.add(star);

    if (ornamentRegistry) {
      ornamentRegistry.push({
        mesh: star,
        mat: starMat,
        phase: 0,
        speed: 1.1,
        minGlow: 0.95,
        maxGlow: 2.5
      });
    }
  }

  tree.scale.setScalar(scale);
  return tree;
}

const GIFT_PALETTES = [
  [0xd62828, 0xf6d478], // crimson & gold
  [0x229954, 0xfff3d1], // emerald & cream
  [0x2e86de, 0xf6d478], // winter blue & gold
  [0xf39c12, 0xc0392b], // golden amber & red
  [0x9b59b6, 0xfef08a], // festive plum & gold
  [0xe84393, 0xfff5e6], // berry pink & snow cream
  [0x00a896, 0xf6d478], // frost teal & champagne gold
  [0xe17055, 0xfff7d6], // warm coral & ivory
  [0x1b7a43, 0xe63946], // holly green & ruby red
  [0xf8fafc, 0xd62828], // snow white & crimson
  [0x3b4cca, 0xe2e8f0], // midnight sapphire & silver
  [0xff6b6b, 0xffe66d]  // candy red & butter gold
];

/**
 * Open-Cockpit 3D Santa's Sleigh seating BOTH Full-Body Playmobil Santa & Full-Body Playmobil Elf Friend #9!
 * Built along +X (reindeer lead at +X, sleigh trails at -X) so +PI/2 rotation flies FORWARD along -Z!
 */
function createSantaSleigh(elfFriend) {
  const group = new THREE.Group();
  const redMat = new THREE.MeshPhysicalMaterial({ color: 0xc81e2b, roughness: 0.28, metalness: 0.14, clearcoat: 0.55 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf6d478, roughness: 0.24, metalness: 0.72 });
  const cushionMat = new THREE.MeshStandardMaterial({ color: 0x8f161f, roughness: 0.75 });
  const deerMat = new THREE.MeshStandardMaterial({ color: 0x8a5832, roughness: 0.72 });
  const antlerMat = new THREE.MeshStandardMaterial({ color: 0xd9c2a3, roughness: 0.75 });
  const sackMat = new THREE.MeshStandardMaterial({ color: 0x7c4a26, roughness: 0.88 });

  // --- Open-Cockpit Sleigh (-X side) so BOTH Santa & Elf's full seated bodies, legs & boots are clearly visible! ---
  const sleighGroup = new THREE.Group();
  sleighGroup.position.x = -0.35;
  group.add(sleighGroup);

  // Open floorboard deck
  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.045, 0.46), redMat);
  deck.position.set(0.02, -0.08, 0);
  sleighGroup.add(deck);

  // Low sculpted open side rails with gold top trim (leaves seated legs & boots fully visible!)
  for (const side of [-1, 1]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.075, 0.03), redMat);
    rail.position.set(0.0, -0.025, side * 0.215);
    sleighGroup.add(rail);

    const railTrim = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.022, 0.036), goldMat);
    railTrim.position.set(0.0, 0.018, side * 0.215);
    sleighGroup.add(railTrim);
  }

  // Cushioned sleigh bench seat + sloped backrest
  const bench = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.42), cushionMat);
  bench.position.set(-0.04, 0.0, 0);
  sleighGroup.add(bench);

  const backRest = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.28, 0.44), redMat);
  backRest.position.set(-0.18, 0.12, 0);
  backRest.rotation.z = 0.24;
  sleighGroup.add(backRest);

  // Curved front dashboard & golden scroll bar
  const frontDash = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 0.45), redMat);
  frontDash.position.set(0.36, -0.01, 0);
  frontDash.rotation.z = -0.25;
  sleighGroup.add(frontDash);

  const frontCurl = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.46, 14), goldMat);
  frontCurl.rotation.x = Math.PI / 2;
  frontCurl.position.set(0.39, 0.07, 0);
  sleighGroup.add(frontCurl);

  // Gold curved sleigh runners + vertical struts
  for (const rz of [-0.2, 0.2]) {
    const rCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.42, -0.17, rz),
      new THREE.Vector3(0.28, -0.17, rz),
      new THREE.Vector3(0.45, -0.08, rz),
      new THREE.Vector3(0.47, 0.03, rz)
    ]);
    const runner = new THREE.Mesh(new THREE.TubeGeometry(rCurve, 16, 0.018, 8, false), goldMat);
    sleighGroup.add(runner);

    for (const sx of [-0.22, 0.18]) {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.09, 8), goldMat);
      strut.position.set(sx, -0.125, rz);
      sleighGroup.add(strut);
    }
  }

  // Overflowing toy sack behind the bench seat
  const sack = new THREE.Mesh(new THREE.SphereGeometry(0.155, 14, 12), sackMat);
  sack.scale.set(0.85, 1.05, 1.15);
  sack.position.set(-0.31, 0.12, 0);
  sleighGroup.add(sack);

  for (let g = 0; g < 3; g++) {
    const [bCol] = GIFT_PALETTES[g];
    const miniGift = new THREE.Mesh(
      new THREE.BoxGeometry(0.075, 0.075, 0.075),
      new THREE.MeshStandardMaterial({ color: bCol, roughness: 0.4 })
    );
    miniGift.position.set(-0.31 + (g - 1) * 0.04, 0.25, (g - 1) * 0.08);
    miniGift.rotation.set(0.2 * g, 0.4 * g, 0.15);
    sleighGroup.add(miniGift);
  }

  // --- Full-Body Playmobil Santa Claus seated on inner bench side (-Z), facing forward (+X)! ---
  const santaFigure = createPlaymobilSanta();
  santaFigure.scale.setScalar(0.56);
  santaFigure.position.set(-0.02, 0.07, -0.105);
  santaFigure.rotation.y = Math.PI / 2; // Local +Z faces +X (flying forward toward reindeer!)
  sleighGroup.add(santaFigure);

  // --- Full-Body Playmobil Elf Co-Pilot (Friend #9) seated on outer viewer-facing side (+Z)! ---
  let elfFigure = null;
  if (elfFriend) {
    elfFigure = createPlaymobilElf(elfFriend);
    elfFigure.scale.setScalar(0.56);
    elfFigure.position.set(-0.01, 0.07, 0.105);
    // Seated facing forward-outward so his full seated Playmobil body, legs, curled boots & face shine!
    elfFigure.rotation.y = Math.PI * 0.36;
    sleighGroup.add(elfFigure);
  }

  // --- 2x2 Team of Four Galloping Reindeer Leading Forward (+X) ---
  const reindeerMeshes = [];
  const rowX = [0.40, 0.88];
  const colZ = [-0.095, 0.095];

  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 2; col++) {
      const deer = new THREE.Group();
      const dx = rowX[row];
      const dz = colZ[col];

      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.175, 8, 12), deerMat);
      body.rotation.z = Math.PI / 2;
      deer.add(body);

      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.044, 0.115, 10), deerMat);
      neck.position.set(0.105, 0.075, 0);
      neck.rotation.z = -0.35;
      deer.add(neck);

      const dHead = new THREE.Mesh(new THREE.SphereGeometry(0.054, 12, 10), deerMat);
      dHead.scale.set(1.3, 0.9, 0.85);
      dHead.position.set(0.16, 0.13, 0);
      deer.add(dHead);

      for (const side of [-1, 1]) {
        const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.01, 0.115, 6), antlerMat);
        ant.position.set(0.138, 0.21, side * 0.032);
        ant.rotation.x = side * 0.42;
        ant.rotation.z = 0.25;
        deer.add(ant);
      }

      for (const [lx, lz, rotZ] of [[-0.075, -0.042, 0.45], [-0.075, 0.042, 0.2], [0.085, -0.042, -0.45], [0.085, 0.042, -0.2]]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.009, 0.14, 8), deerMat);
        leg.position.set(lx, -0.085, lz);
        leg.rotation.z = rotZ;
        deer.add(leg);
      }

      const harness = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.011, 8, 14), redMat);
      harness.rotation.y = Math.PI / 2;
      harness.position.set(0.07, 0.028, 0);
      deer.add(harness);

      // Glowing gold nose on all 4 reindeer
      const nose = new THREE.Mesh(
        new THREE.SphereGeometry(0.024, 10, 8),
        new THREE.MeshStandardMaterial({
          color: 0xffd700,
          emissive: 0xdaa520,
          emissiveIntensity: 0.8,
          roughness: 0.24,
          metalness: 0.72
        })
      );
      nose.position.set(0.23, 0.13, 0);
      deer.add(nose);

      deer.position.set(dx, 0.02 + row * 0.04, dz);
      reindeerMeshes.push(deer);
      group.add(deer);
    }
  }

  // Dual golden reins connecting Santa's hands to both left & right columns of the 2x2 reindeer team
  const reinPairs = [
    { startZ: -0.15, targetZ: colZ[0] },
    { startZ: -0.04, targetZ: colZ[1] }
  ];
  for (const { startZ, targetZ } of reinPairs) {
    const pts = [
      new THREE.Vector3(-0.22, 0.2, startZ),
      new THREE.Vector3(0.46, 0.09, targetZ),
      new THREE.Vector3(0.95, 0.13, targetZ)
    ];
    const rein = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color: 0xf6d478 })
    );
    group.add(rein);
  }

  group.scale.setScalar(1.25);
  group.userData = { reindeerMeshes, elfFigure, santaFigure };
  return group;
}

// Shared geometries & cached palette materials for dropped presents (zero WebGL leaks on retirement)
let sharedGiftAssets = null;
function getSharedGiftAssets() {
  if (sharedGiftAssets) return sharedGiftAssets;
  const s = 0.125;
  sharedGiftAssets = {
    boxGeo: new THREE.BoxGeometry(s, s * 0.92, s),
    r1Geo: new THREE.BoxGeometry(s + 0.008, s * 0.96, 0.024),
    r2Geo: new THREE.BoxGeometry(0.024, s * 0.96, s + 0.008),
    loopGeo: new THREE.TorusGeometry(0.024, 0.008, 8, 12),
    materials: GIFT_PALETTES.map(([boxCol, ribCol]) => ({
      boxMat: new THREE.MeshPhysicalMaterial({ color: boxCol, roughness: 0.28, clearcoat: 0.55 }),
      ribMat: new THREE.MeshPhysicalMaterial({ color: ribCol, roughness: 0.25, metalness: 0.35, clearcoat: 0.5 })
    }))
  };
  return sharedGiftAssets;
}

/**
 * Builds a cute miniature glossy wrapped Christmas present dropped directly from Elf Friend #9's hand!
 */
function createDroppedGift(colorIdx = 0) {
  const assets = getSharedGiftAssets();
  const { boxMat, ribMat } = assets.materials[colorIdx % assets.materials.length];

  const gift = new THREE.Group();
  const s = 0.125;
  const box = new THREE.Mesh(assets.boxGeo, boxMat);
  box.castShadow = true;
  const r1 = new THREE.Mesh(assets.r1Geo, ribMat);
  const r2 = new THREE.Mesh(assets.r2Geo, ribMat);
  gift.add(box, r1, r2);

  for (const side of [-1, 1]) {
    const loop = new THREE.Mesh(assets.loopGeo, ribMat);
    loop.position.set(side * 0.022, s * 0.52, 0);
    loop.rotation.z = side * -0.4;
    gift.add(loop);
  }
  return gift;
}

/**
 * Modern 3D Snow Globe Scene Controller
 */
export class SnowGlobeScene {
  constructor(canvas, { onShakeTriggered } = {}) {
    this.canvas = canvas;
    this.onShakeTriggered = onShakeTriggered || (() => {});

    this.figures = [];
    this.treeOrnaments = [];
    this.starLayers = [];
    this.droppedGifts = [];
    this.lastGiftPaletteIdx = -1;
    this.nextGiftDropIn = 3.5 + Math.random() * 4.5; // First gift toss arrives naturally after load
    this.elfThrow = { active: false, phase: 0, released: false, paletteIdx: 0 };
    this.selectedId = null;
    this.shakeEnergy = 0;
    this.shakeRamp = 0;       // Progressive 0 -> 1 ramp-in timer for silky smooth onset
    this.shakeTarget = 0;
    this.whiteout = 0;
    this.whiteoutTarget = 0;
    this.wobbleActive = false;
    this.wobbleTime = 0;
    this.wobbleStrength = 1;
    this.clock = new THREE.Clock();
    this.targetCamPos = null;
    this.targetLookAt = null;
    this.userInteracted = false;
    this.isPageHidden = typeof document !== 'undefined' ? document.hidden : false;
    this._elfPos = new THREE.Vector3();
    this._lookPoint = new THREE.Vector3();
    this._camDir = new THREE.Vector3();
    this._desiredCam = new THREE.Vector3();
    this.globeBoundPoints = this.buildGlobeBoundsPoints();
    this.framingCam = new THREE.PerspectiveCamera(39, 1, 0.1, 100);
    this.defaultLookAt = new THREE.Vector3(0, 0.24, 0);
    this.defaultCamPos = new THREE.Vector3(0, 1.65, 10.0);

    this.initScene();
    this.buildBackdropStars();
    this.buildModernGlobeAssembly();
    this.buildSnowSystem();
    this.refreshInitialFraming(true);
    this.bindInteractions();
    this.animate();
  }

  /**
   * Precomputes exact 3D outer silhouette sample points of the glass dome + flared red base
   * so initial framing maintains crisp 2-font-size margins on any screen size.
   */
  buildGlobeBoundsPoints() {
    const pts = [];
    const domeR = GLOBE_RADIUS + 0.014;
    const domeY = 0.24;

    // YZ meridian of glass dome (captures exact top & front/back silhouette under camera pitch)
    for (let i = 0; i <= 36; i++) {
      const a = -Math.PI * 0.68 + (i / 36) * Math.PI * 1.36;
      pts.push(new THREE.Vector3(0, domeY + Math.cos(a) * domeR, Math.sin(a) * domeR));
    }
    // XY meridian of glass dome (captures exact left/right silhouette)
    for (let i = 0; i <= 24; i++) {
      const a = -Math.PI * 0.68 + (i / 24) * Math.PI * 1.36;
      pts.push(new THREE.Vector3(Math.sin(a) * domeR, domeY + Math.cos(a) * domeR, 0));
    }
    // Flared red base bottom rings & front ornament relief envelope
    const baseRings = [
      { y: -2.20, r: 2.60 },
      { y: -2.14, r: 2.67 },
      { y: -1.80, r: 2.66 }
    ];
    for (const ring of baseRings) {
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.sin(a) * ring.r, ring.y, Math.cos(a) * ring.r));
      }
    }
    return pts;
  }

  /**
   * Computes exact default camera distance & vertical aim so the snow globe sits between
   * the top title and bottom controls with 2 font-size (2rem) spacing on PC, tablet & mobile.
   */
  computeDefaultFraming(width, height) {
    const w = Math.max(1, width);
    const h = Math.max(1, height);
    const rootFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const gapPx = rootFontSize * 2;

    const titleEl = document.querySelector('.christmas-title') || document.querySelector('.page-header');
    const controlsEl = document.querySelector('.controls-row') || document.querySelector('.roster-strip') || document.querySelector('.bottom-chrome');
    const headerBottom = titleEl ? titleEl.getBoundingClientRect().bottom : 68;
    const bottomTop = controlsEl ? controlsEl.getBoundingClientRect().top : h - 96;

    const desiredTop = headerBottom + gapPx;
    const desiredBottom = bottomTop - gapPx;
    const desiredHeight = Math.max(110, desiredBottom - desiredTop);
    const desiredCenterY = (desiredTop + desiredBottom) * 0.5;
    const horizMargin = Math.max(12, Math.min(28, w * 0.035));
    const desiredMaxWidth = Math.max(110, w - horizMargin * 2);

    const pitch = 0.145; // Gentle elevated angle (~8.3°) into the winter diorama
    const sinP = Math.sin(pitch);
    const cosP = Math.cos(pitch);
    const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(39) / 2);

    this.framingCam.fov = 39;
    this.framingCam.aspect = w / h;
    this.framingCam.updateProjectionMatrix();

    let dist = 9.8;
    let targetY = 0.25;
    const v = new THREE.Vector3();

    for (let iter = 0; iter < 18; iter++) {
      this.framingCam.position.set(0, targetY + dist * sinP, dist * cosP);
      this.framingCam.lookAt(0, targetY, 0);
      this.framingCam.updateMatrixWorld(true);

      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      for (const pt of this.globeBoundPoints) {
        v.copy(pt).project(this.framingCam);
        const sx = (v.x * 0.5 + 0.5) * w;
        const sy = (-v.y * 0.5 + 0.5) * h;
        if (sx < minX) minX = sx;
        if (sx > maxX) maxX = sx;
        if (sy < minY) minY = sy;
        if (sy > maxY) maxY = sy;
      }

      const curHeight = Math.max(1, maxY - minY);
      const curWidth = Math.max(1, maxX - minX);
      const curCenterY = (minY + maxY) * 0.5;

      const scale = Math.max(curHeight / desiredHeight, curWidth / desiredMaxWidth);
      dist = THREE.MathUtils.clamp(dist * (0.15 + 0.85 * scale), 4.4, 24.0);

      const worldPerPx = (2 * dist * tanHalfFov) / h;
      const deltaPx = curCenterY - desiredCenterY;
      targetY -= deltaPx * worldPerPx * 0.85;
    }

    const camPos = new THREE.Vector3(0, targetY + dist * sinP, dist * cosP);
    const lookAt = new THREE.Vector3(0, targetY, 0);
    return { camPos, lookAt, dist };
  }

  refreshInitialFraming(applyToCamera = false) {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    const { camPos, lookAt, dist } = this.computeDefaultFraming(w, h);
    this.defaultCamPos.copy(camPos);
    this.defaultLookAt.copy(lookAt);

    if (this.controls) {
      this.controls.maxDistance = Math.max(13.5, dist * 1.45);
    }
    if (applyToCamera || (!this.userInteracted && this.selectedId === null)) {
      this.camera.position.copy(this.defaultCamPos);
      this.controls.target.copy(this.defaultLookAt);
      this.controls.update();
    }
  }

  initScene() {
    this.scene = new THREE.Scene();

    const width = this.canvas.clientWidth || window.innerWidth;
    const height = this.canvas.clientHeight || window.innerHeight;

    this.camera = new THREE.PerspectiveCamera(39, width / height, 0.1, 100);
    this.camera.position.copy(this.defaultCamPos);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(width, height, false);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;

    this.controls = new OrbitControls(this.camera, this.canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.065;
    this.controls.enablePan = false;
    this.controls.minDistance = 4.2;
    this.controls.maxDistance = 12.8;
    this.controls.minPolarAngle = 0.42;
    this.controls.maxPolarAngle = Math.PI * 0.56;
    this.controls.target.copy(this.defaultLookAt);

    // Clean modern Nordic gallery lighting
    const hemi = new THREE.HemisphereLight(0xd9ecff, 0x1b2436, 1.05);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff5e4, 1.65);
    keyLight.position.set(4.2, 6.4, 5.4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    keyLight.shadow.camera.left = -3.6;
    keyLight.shadow.camera.right = 3.6;
    keyLight.shadow.camera.top = 3.6;
    keyLight.shadow.camera.bottom = -3.6;
    keyLight.shadow.bias = -0.0005;
    this.scene.add(keyLight);

    // Crisp cool rim light for glass silhouette
    const rimLight = new THREE.DirectionalLight(0x88ccff, 1.0);
    rimLight.position.set(-4.8, 3.8, -4.6);
    this.scene.add(rimLight);

    // Soft warm interior ambiance
    const warmFill = new THREE.PointLight(0xffd28e, 0.85, 7);
    warmFill.position.set(0, 0.9, 1.4);
    this.scene.add(warmFill);
  }

  buildBackdropStars() {
    const sprite = createSnowflakeSprite();

    // Rich 3-layer twinkling starry night sky (~1,600 bright, crisp stars across the night sky)
    const configs = [
      { count: 900, color: 0xffffff, size: 0.22, baseOpacity: 0.92, speed: 0.85, phase: 0.0 },
      { count: 440, color: 0xffe6a3, size: 0.32, baseOpacity: 0.88, speed: 1.35, phase: 2.1 },
      { count: 260, color: 0xb6dcff, size: 0.38, baseOpacity: 0.82, speed: 0.65, phase: 4.2 }
    ];

    this.starSkyGroup = new THREE.Group();
    this.scene.add(this.starSkyGroup);

    for (const cfg of configs) {
      const positions = new Float32Array(cfg.count * 3);
      for (let i = 0; i < cfg.count; i++) {
        const r = 15 + Math.random() * 24;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.cos(phi);
        positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const mat = new THREE.PointsMaterial({
        map: sprite,
        color: cfg.color,
        size: cfg.size,
        transparent: true,
        opacity: cfg.baseOpacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      const pts = new THREE.Points(geo, mat);
      this.starSkyGroup.add(pts);
      this.starLayers.push({ pts, mat, ...cfg });
    }

    // Subtle shooting star streaking gracefully across the starry sky from time to time
    const trailPts = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(-1.8, 0.65, 0)];
    const trailGeo = new THREE.BufferGeometry().setFromPoints(trailPts);
    this.shootingStarMat = new THREE.LineBasicMaterial({
      color: 0xfff8dc,
      transparent: true,
      opacity: 0
    });
    this.shootingStar = new THREE.Line(trailGeo, this.shootingStarMat);
    this.shootingStar.position.set(-10, 7, -18);
    this.scene.add(this.shootingStar);
    this.shootingStarTimer = 3.0;
    this.shootingStarLife = 0;
  }

  buildModernGlobeAssembly() {
    this.globeRoot = new THREE.Group();
    this.scene.add(this.globeRoot);

    // --- 1. Flared Glossy Red Festive Base with 3D Gold Bow, Holly Garland & Ornaments ---
    const festiveBase = createFestiveRedBase();
    this.globeRoot.add(festiveBase);

    // --- 2. Sculpted Snowy Winter Terrain Inside the Globe (tucked cleanly into red top rim) ---
    const snowMat = new THREE.MeshStandardMaterial({
      color: 0xf7fbff,
      roughness: 0.72,
      metalness: 0.02
    });

    const floorMesh = new THREE.Mesh(new THREE.CylinderGeometry(2.40, 2.26, 0.34, 48), snowMat);
    floorMesh.position.y = GROUND_Y - 0.17;
    floorMesh.receiveShadow = true;
    this.globeRoot.add(floorMesh);

    // Gentle rolling snowy hill toward the back for sledding & chalet elevation
    const backSlope = new THREE.Mesh(new THREE.SphereGeometry(2.05, 32, 18), snowMat);
    backSlope.scale.set(1.06, 0.2, 0.68);
    backSlope.position.set(0, GROUND_Y - 0.04, -0.88);
    backSlope.receiveShadow = true;
    this.globeRoot.add(backSlope);

    // --- 3. Four Interactive Winter Diorama Scenes ---
    const diorama = new THREE.Group();
    diorama.position.y = GROUND_Y;
    this.globeRoot.add(diorama);

    // Scene 1 Centerpiece: Hero 3D Snowman (between Friends #1 & #2)
    const snowman = createSnowman();
    snowman.position.set(-0.84, 0.0, 0.9);
    snowman.rotation.y = 0.12;
    diorama.add(snowman);

    // Scene 2 Centerpiece: Glowing Fireside Firepit (between Friends #3 & #4)
    this.firepit = createWinterFirepit();
    this.firepit.position.set(0.95, 0.0, 0.85);
    diorama.add(this.firepit);

    // Scene 3 Centerpiece: Wooden Toboggan Sled & Snowballs in front of Joca (#5) & Rodrigo (#6)
    const sled = createWinterSled();
    sled.position.set(-0.68, 0.33, -0.42);
    sled.rotation.set(0.14, 0.42, 0);
    sled.scale.setScalar(1.24);
    diorama.add(sled);

    // Scene 4 Centerpiece: Modern Nordic A-Frame Chalet & Hero Decorated Pine Tree (by Friends #7 & #8)
    const chalet = createModernChalet();
    chalet.position.set(0.12, 0.16, -1.62);
    chalet.rotation.y = 0.08;
    diorama.add(chalet);

    const heroTree = createPineTree(1.22, true, this.treeOrnaments);
    heroTree.position.set(1.28, 0.12, -1.08);
    diorama.add(heroTree);

    // Lush snow-dusted perimeter pine trees framing the winter wonderland
    const perimeterTrees = [
      [-1.78, 0.05, -0.82, 1.08],
      [-1.12, 0.14, -1.56, 1.24],
      [-1.92, -0.01, 0.12, 0.85],
      [1.88, 0.0, -0.05, 0.92],
      [1.76, 0.04, -0.78, 0.96]
    ];
    for (const [tx, ty, tz, ts] of perimeterTrees) {
      const tree = createPineTree(ts, false, this.treeOrnaments);
      tree.position.set(tx, ty, tz);
      diorama.add(tree);
    }

    // --- 4. All 8 Ground Friends as Playmobil Action Figures ---
    this.figuresGroup = new THREE.Group();
    this.figuresGroup.position.y = GROUND_Y;
    this.globeRoot.add(this.figuresGroup);

    const elfFriend = FRIENDS.find((f) => f.isElfOnSleigh);
    for (const friend of FRIENDS) {
      if (friend.isElfOnSleigh) continue;
      const fig = createActionFigure(friend);
      this.figures.push(fig);
      this.figuresGroup.add(fig);
    }

    // --- 5. Larger, Forward-Flying Santa's Sleigh with Friend #9 as Elf Co-Pilot! ---
    this.santaOrbit = new THREE.Group();
    this.santaOrbit.position.y = 1.44;
    this.santaSleigh = createSantaSleigh(elfFriend);
    // Place on orbital radius 1.28; +PI/2 points +X reindeer nose straight toward -Z (FORWARD along +Y orbit!)
    this.santaSleigh.position.set(1.28, 0, 0);
    this.santaSleigh.rotation.y = Math.PI / 2;
    this.santaOrbit.add(this.santaSleigh);
    // Start Santa & Elf prominently visible right toward the front sky!
    this.santaOrbit.rotation.y = -Math.PI * 0.42;
    this.globeRoot.add(this.santaOrbit);

    // Register Elf Friend #9 so the bottom Face Finder tracks him live on the sleigh!
    this.elfFigure = this.santaSleigh.userData.elfFigure;
    if (this.elfFigure) {
      this.figures.push(this.elfFigure);
    }

    // Group holding miniature Christmas presents dropped periodically by Elf Friend #9!
    this.droppedGiftsGroup = new THREE.Group();
    this.globeRoot.add(this.droppedGiftsGroup);

    // --- 6. Ultra-Clear Modern Optical Glass Orb (seated flush into the red pedestal rim) ---
    const glassGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 64, 48, 0, Math.PI * 2, 0, Math.PI * 0.68);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6f4ff,
      transparent: true,
      opacity: 0.14,
      roughness: 0.04,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 0.95,
      depthWrite: false
    });
    this.glassDome = new THREE.Mesh(glassGeo, glassMat);
    this.glassDome.position.y = 0.24;
    this.glassDome.renderOrder = 10;
    this.globeRoot.add(this.glassDome);

    // Subtle contemporary optical fresnel rim glow
    const rimGeo = new THREE.SphereGeometry(GLOBE_RADIUS + 0.014, 48, 36, 0, Math.PI * 2, 0, Math.PI * 0.68);
    const rimMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        glowColor: { value: new THREE.Color(0xd6eeff) }
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform vec3 glowColor;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          float fresnel = pow(1.0 - max(dot(vNormal, vViewDir), 0.0), 3.6);
          gl_FragColor = vec4(glowColor, fresnel * 0.38);
        }
      `
    });
    const rimMesh = new THREE.Mesh(rimGeo, rimMat);
    rimMesh.position.y = 0.24;
    rimMesh.renderOrder = 11;
    this.globeRoot.add(rimMesh);
  }

  buildSnowSystem() {
    // Scale snow particle budget on compact touch phones for smooth 60fps while preserving lush visual density
    const isCompactTouch = typeof window !== 'undefined'
      && window.matchMedia?.('(pointer: coarse)')?.matches
      && Math.min(window.innerWidth, window.innerHeight) < 768;

    this.snowFineCount = isCompactTouch ? 3000 : 5500;
    this.snowFluffyCount = isCompactTouch ? 1900 : 3500;
    this.snowPuffCount = isCompactTouch ? 450 : 700;
    this.snowSizeBoost = isCompactTouch ? 1.12 : 1.0;
    this.snowCount = this.snowFineCount + this.snowFluffyCount + this.snowPuffCount;

    const finePos = new Float32Array(this.snowFineCount * 3);
    const fluffyPos = new Float32Array(this.snowFluffyCount * 3);
    const puffPos = new Float32Array(this.snowPuffCount * 3);

    this.snowVelocities = new Float32Array(this.snowCount * 3);
    this.snowSeeds = new Float32Array(this.snowCount * 2);

    for (let i = 0; i < this.snowCount; i++) {
      this.snowSeeds[i * 2] = Math.random() * Math.PI * 2;
      this.snowSeeds[i * 2 + 1] = Math.random() * Math.PI * 2;

      if (i < this.snowFineCount) {
        this.resetSnowflake(i, finePos, i, true);
      } else if (i < this.snowFineCount + this.snowFluffyCount) {
        this.resetSnowflake(i, fluffyPos, i - this.snowFineCount, true);
      } else {
        this.resetSnowflake(i, puffPos, i - this.snowFineCount - this.snowFluffyCount, true);
      }
    }

    const sprite = createSnowflakeSprite();
    const puffSprite = createBlizzardPuffSprite();

    // Layer 1: Crisp fine snow
    const fineGeo = new THREE.BufferGeometry();
    fineGeo.setAttribute('position', new THREE.BufferAttribute(finePos, 3));
    this.snowFineMat = new THREE.PointsMaterial({
      map: sprite,
      color: 0xffffff,
      size: 0.08,
      transparent: true,
      opacity: 0.9,
      depthWrite: false
    });
    this.snowFinePoints = new THREE.Points(fineGeo, this.snowFineMat);
    this.snowFinePoints.renderOrder = 8;
    this.globeRoot.add(this.snowFinePoints);

    // Layer 2: Fluffy larger snow crystals
    const fluffyGeo = new THREE.BufferGeometry();
    fluffyGeo.setAttribute('position', new THREE.BufferAttribute(fluffyPos, 3));
    this.snowFluffyMat = new THREE.PointsMaterial({
      map: sprite,
      color: 0xf4faff,
      size: 0.13,
      transparent: true,
      opacity: 0.85,
      depthWrite: false
    });
    this.snowFluffyPoints = new THREE.Points(fluffyGeo, this.snowFluffyMat);
    this.snowFluffyPoints.renderOrder = 9;
    this.globeRoot.add(this.snowFluffyPoints);

    // Layer 3: Billowing storm blizzard flurries (invisible at rest, dense swirling whiteout on shake!)
    const puffGeo = new THREE.BufferGeometry();
    puffGeo.setAttribute('position', new THREE.BufferAttribute(puffPos, 3));
    this.snowPuffMat = new THREE.PointsMaterial({
      map: puffSprite,
      color: 0xf7fbff,
      size: 0.72,
      transparent: true,
      opacity: 0.0,
      depthWrite: false
    });
    this.snowPuffPoints = new THREE.Points(puffGeo, this.snowPuffMat);
    this.snowPuffPoints.renderOrder = 10;
    this.globeRoot.add(this.snowPuffPoints);

    // Momentary Storm Whiteout Veil inside the glass dome (obscures interior during peak blizzard, then clears!)
    this.stormVeilMat = new THREE.MeshBasicMaterial({
      color: 0xf0f7ff,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      side: THREE.FrontSide
    });
    this.stormVeil = new THREE.Mesh(
      new THREE.SphereGeometry(GLOBE_RADIUS - 0.05, 40, 28, 0, Math.PI * 2, 0, Math.PI * 0.675),
      this.stormVeilMat
    );
    this.stormVeil.position.y = 0.24;
    this.stormVeil.renderOrder = 9;
    this.globeRoot.add(this.stormVeil);
  }

  resetSnowflake(globalIdx, positions, localIdx, randomHeight = false) {
    const maxR = GLOBE_RADIUS - 0.12;
    const centerY = 0.24;
    let x = 0;
    let y = 1.4;
    let z = 0;

    if (randomHeight) {
      // Uniformly fill the ENTIRE 3D sphere volume above GROUND_Y (zero banding!)
      for (let attempt = 0; attempt < 16; attempt++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2.0 * Math.random() - 1.0);
        const r = Math.cbrt(Math.random()) * maxR;
        x = r * Math.sin(phi) * Math.cos(theta);
        y = r * Math.cos(phi) + centerY;
        z = r * Math.sin(phi) * Math.sin(theta);
        if (y > GROUND_Y + 0.06) break;
      }
    } else {
      y = centerY + 0.35 + Math.random() * (maxR - 0.45);
      const dy = y - centerY;
      const diskR = Math.sqrt(Math.max(0.04, maxR * maxR - dy * dy));
      const r = Math.sqrt(Math.random()) * diskR;
      const angle = Math.random() * Math.PI * 2;
      x = Math.cos(angle) * r;
      z = Math.sin(angle) * r;
    }

    const lx = localIdx * 3;
    const gx = globalIdx * 3;
    positions[lx] = x;
    positions[lx + 1] = Math.max(GROUND_Y + 0.06, y);
    positions[lx + 2] = z;

    this.snowVelocities[gx] = (Math.random() - 0.5) * 0.2;
    this.snowVelocities[gx + 1] = -(0.14 + Math.random() * 0.22);
    this.snowVelocities[gx + 2] = (Math.random() - 0.5) * 0.2;
  }

  /**
   * Starts Elf Friend #9's full-arm gift-tossing choreography (grab -> overhead throw -> release from hand!)
   */
  startElfGiftThrow() {
    if (!this.elfFigure || this.elfThrow.active) return;
    // Pick a random wrapping paper + ribbon palette, avoiding repeating the previous drop
    let paletteIdx = Math.floor(Math.random() * GIFT_PALETTES.length);
    if (paletteIdx === this.lastGiftPaletteIdx) {
      paletteIdx = (paletteIdx + 1 + Math.floor(Math.random() * (GIFT_PALETTES.length - 1))) % GIFT_PALETTES.length;
    }
    this.lastGiftPaletteIdx = paletteIdx;

    const [boxCol, ribCol] = GIFT_PALETTES[paletteIdx];
    this.elfFigure.userData.heldBoxMat.color.setHex(boxCol);
    this.elfFigure.userData.heldRibMat.color.setHex(ribCol);
    this.elfFigure.userData.heldGiftGroup.visible = true;

    this.elfThrow = {
      active: true,
      phase: 0,
      released: false,
      paletteIdx
    };
  }

  /**
   * Releases the exact present directly from Elf Friend #9's outstretched Playmobil hand!
   */
  releaseGiftFromElfHand(paletteIdx) {
    if (!this.elfFigure || !this.droppedGiftsGroup) return;

    const handAnchor = this.elfFigure.userData.throwHandAnchor;
    handAnchor.updateWorldMatrix(true, false);
    const handWorldPos = new THREE.Vector3();
    handAnchor.getWorldPosition(handWorldPos);
    const localStart = this.globeRoot.worldToLocal(handWorldPos.clone());

    // Gentle outward throw impulse directed along the elf's throwing side (steered clear of the firepit!)
    const outDir = new THREE.Vector3(localStart.x, 0, localStart.z).normalize();
    let vx = outDir.x * 0.22 + (Math.random() - 0.5) * 0.14;
    let vz = outDir.z * 0.22 + (Math.random() - 0.5) * 0.14;

    const fireDx = localStart.x - 0.95;
    const fireDz = localStart.z - 0.85;
    const fireDist = Math.hypot(fireDx, fireDz);
    if (fireDist < 0.72) {
      const nx = fireDist > 0.01 ? fireDx / fireDist : -0.7;
      const nz = fireDist > 0.01 ? fireDz / fireDist : -0.7;
      vx += nx * 0.32;
      vz += nz * 0.32;
    }

    const mesh = createDroppedGift(paletteIdx);
    mesh.position.copy(localStart);
    this.droppedGiftsGroup.add(mesh);

    this.droppedGifts.push({
      mesh,
      vel: new THREE.Vector3(
        vx,
        0.24, // natural upward release arc right from his fingertips!
        vz
      ),
      rotVel: new THREE.Vector3(
        (Math.random() - 0.5) * 3.4,
        (Math.random() - 0.5) * 3.4,
        (Math.random() - 0.5) * 3.4
      ),
      landed: false,
      age: 0,
      bounced: false
    });

    // Keep snow ground tidy: retire oldest gift once > 7 accumulate
    if (this.droppedGifts.length > 7) {
      const oldest = this.droppedGifts.shift();
      this.droppedGiftsGroup.remove(oldest.mesh);
    }
  }

  /**
   * Triggers a silky-smooth, progressive Snow Globe shake & Whiteout Blizzard Storm!
   * Ramps up organically over ~0.65s (no abrupt jump), swells into a full-dome storm,
   * and then gracefully clears & slowly settles over ~18 seconds.
   */
  shake(strength = 1.15, isUserGesture = true) {
    const isFullStorm = isUserGesture && strength >= 0.8;

    // Set smooth ramp targets instead of snapping instantly on frame 0
    this.shakeTarget = Math.min(4.6, Math.max(this.shakeTarget, strength * 3.6));
    this.shakeRamp = isFullStorm ? 0.72 : 0.45;
    if (isFullStorm) {
      this.whiteoutTarget = 1.0;
    }

    // Start smooth progressive globe wobble envelope (or smoothly boost if already wobbling)
    if (isUserGesture) {
      if (!this.wobbleActive) {
        this.wobbleActive = true;
        this.wobbleTime = 0;
      } else {
        // Keep mid-shake momentum without snapping back to phase 0
        this.wobbleTime = Math.min(this.wobbleTime, 0.42);
      }
      this.wobbleStrength = Math.min(1.35, strength);
    }

    // Gentle initial snow wake nudge (main swirling lift builds progressively in animate!)
    const finePos = this.snowFinePoints.geometry.attributes.position.array;
    const fluffyPos = this.snowFluffyPoints.geometry.attributes.position.array;
    const puffPos = this.snowPuffPoints.geometry.attributes.position.array;

    for (let i = 0; i < this.snowCount; i++) {
      let posArr;
      let localIdx;
      if (i < this.snowFineCount) {
        posArr = finePos;
        localIdx = i;
      } else if (i < this.snowFineCount + this.snowFluffyCount) {
        posArr = fluffyPos;
        localIdx = i - this.snowFineCount;
      } else {
        posArr = puffPos;
        localIdx = i - this.snowFineCount - this.snowFluffyCount;
      }

      const lx = localIdx * 3;
      const gx = i * 3;
      const x = posArr[lx];
      const z = posArr[lx + 2];
      const r = Math.hypot(x, z) + 0.05;
      const tx = -z / r;
      const tz = x / r;

      // Soft initial nudge (smoothly amplified over the next 0.7s!)
      const nudge = (0.7 + Math.random() * 0.9) * strength;
      this.snowVelocities[gx] += tx * nudge;
      this.snowVelocities[gx + 1] += (0.55 + Math.random() * 1.1) * strength;
      this.snowVelocities[gx + 2] += tz * nudge;
    }

    if (isUserGesture && navigator.vibrate) {
      try { navigator.vibrate([25, 25, 45]); } catch (_) {}
    }
    this.onShakeTriggered(isUserGesture);
  }

  /**
   * Toggle focus on a friend via the Face Finder (clicking the same friend again resets to full globe!)
   */
  toggleFriendFocus(id) {
    if (this.selectedId === id) {
      this.resetCamera();
      return null;
    }

    const found = this.figures.find((f) => f.userData.friendId === id);
    if (!found) {
      this.resetCamera();
      return null;
    }

    this.selectedId = id;
    for (const fig of this.figures) {
      fig.userData.glowRing.material.opacity = fig.userData.friendId === id ? 0.92 : 0.0;
    }

    // Special live-tracking mode when Elf Friend #9 on Santa's moving sleigh is selected!
    if (found.userData.isElfOnSleigh) {
      this.trackingElf = true;
      this.targetCamPos = null;
      this.targetLookAt = null;
      return found.userData.friend;
    }
    this.trackingElf = false;

    // Position camera smoothly in front of that friend's facing direction outside the dome!
    const worldPos = new THREE.Vector3();
    found.getWorldPosition(worldPos);
    const focusPoint = worldPos.clone().add(new THREE.Vector3(0, 0.72, 0));

    // Blend outward radial direction + friend's front facing vector so we always see their smiling face!
    const facing = new THREE.Vector3(Math.sin(found.rotation.y), 0.16, Math.cos(found.rotation.y)).normalize();
    const radial = new THREE.Vector3(worldPos.x, 0.2, Math.max(0.5, worldPos.z + 1.2)).normalize();
    const camDir = facing.multiplyScalar(0.65).add(radial.multiplyScalar(0.35)).normalize();

    this.targetLookAt = focusPoint;
    this.targetCamPos = focusPoint.clone().add(camDir.multiplyScalar(4.6));
    return found.userData.friend;
  }

  resetCamera() {
    this.selectedId = null;
    this.trackingElf = false;
    this.userInteracted = false;
    for (const fig of this.figures) {
      fig.userData.glowRing.material.opacity = 0.0;
    }
    this.targetCamPos = this.defaultCamPos.clone();
    this.targetLookAt = this.defaultLookAt.clone();
  }

  bindInteractions() {
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const activePointers = new Set();
    let downPos = { x: 0, y: 0 };
    let lastDragX = 0;
    let dragReversals = 0;
    let lastDragDir = 0;
    let lastShakeTime = 0;
    let lastTapTime = 0;
    let lastTapPos = { x: 0, y: 0 };
    let multiTouchCooldownUntil = 0;

    this.canvas.addEventListener('pointerdown', (e) => {
      activePointers.add(e.pointerId);
      if (activePointers.size > 1) {
        dragReversals = 0;
        lastDragDir = 0;
        lastTapTime = 0;
        multiTouchCooldownUntil = performance.now() + 350;
      } else {
        downPos = { x: e.clientX, y: e.clientY };
        lastDragX = e.clientX;
        dragReversals = 0;
        lastDragDir = 0;
      }
      this.userInteracted = true;
      this.trackingElf = false;
      this.targetCamPos = null;
      this.targetLookAt = null;
    });

    this.canvas.addEventListener('wheel', () => {
      this.userInteracted = true;
    }, { passive: true });

    // Vigorous left-right drag wiggle also shakes the globe (single-pointer only, never during pinch-to-zoom)
    this.canvas.addEventListener('pointermove', (e) => {
      if (e.buttons === 0 && e.pointerType === 'mouse') return;
      if (activePointers.size > 1 || performance.now() < multiTouchCooldownUntil) {
        dragReversals = 0;
        lastDragDir = 0;
        return;
      }
      const dx = e.clientX - lastDragX;
      if (Math.abs(dx) > 18) {
        const dir = Math.sign(dx);
        if (lastDragDir !== 0 && dir !== lastDragDir) {
          dragReversals++;
          const now = performance.now();
          if (dragReversals >= 3 && now - lastShakeTime > 900) {
            lastShakeTime = now;
            dragReversals = 0;
            this.shake(1.15, true);
          }
        }
        lastDragDir = dir;
        lastDragX = e.clientX;
      }
    });

    this.canvas.addEventListener('pointercancel', (e) => {
      activePointers.delete(e.pointerId);
      dragReversals = 0;
      lastDragDir = 0;
      lastTapTime = 0;
    });

    // Double-clicking or double-tapping directly on the snow globe activates the shake + snow effect!
    this.canvas.addEventListener('pointerup', (e) => {
      const wasMultiTouch = activePointers.size > 1 || performance.now() < multiTouchCooldownUntil;
      activePointers.delete(e.pointerId);
      if (wasMultiTouch) {
        multiTouchCooldownUntil = performance.now() + 350;
        lastTapTime = 0;
        return;
      }
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      const moved = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
      if (moved > 10) {
        lastTapTime = 0;
        return; // Was a 360° orbit drag, not a tap
      }

      const rect = this.canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, this.camera);
      const hits = raycaster.intersectObjects(this.globeRoot.children, true);
      if (hits.length === 0) {
        lastTapTime = 0;
        return;
      }

      const now = performance.now();
      const tapDist = Math.hypot(e.clientX - lastTapPos.x, e.clientY - lastTapPos.y);
      if (now - lastTapTime <= 380 && tapDist <= 38) {
        lastTapTime = 0;
        this.shake(1.25, true);
      } else {
        lastTapTime = now;
        lastTapPos = { x: e.clientX, y: e.clientY };
      }
    });

    const handleLayoutUpdate = () => {
      const w = this.canvas.clientWidth || window.innerWidth;
      const h = this.canvas.clientHeight || window.innerHeight;
      this.camera.aspect = w / Math.max(1, h);
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h, false);
      this.refreshInitialFraming(false);
    };

    window.addEventListener('resize', handleLayoutUpdate);

    // Pause WebGL simulation & rendering while tab is hidden to save battery and prevent dt spikes
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        this.isPageHidden = document.hidden;
        if (!document.hidden) {
          this.clock.getDelta();
        }
      });
    }

    // Re-frame once the roster strip is populated & web fonts finish loading
    requestAnimationFrame(() => this.refreshInitialFraming(false));
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => this.refreshInitialFraming(false));
    }
    if (typeof ResizeObserver !== 'undefined') {
      this.uiObserver = new ResizeObserver(() => this.refreshInitialFraming(false));
      const headerEl = document.querySelector('.page-header');
      const bottomEl = document.querySelector('.bottom-chrome');
      if (headerEl) this.uiObserver.observe(headerEl);
      if (bottomEl) this.uiObserver.observe(bottomEl);
    }
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    if (this.isPageHidden) return;
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.elapsedTime;

    // Smooth progressive Globe Wobble Envelope (gentle ramp-in -> natural sway -> silky ease-out)
    if (this.wobbleActive) {
      this.wobbleTime += dt;
      const duration = 1.65;
      if (this.wobbleTime >= duration) {
        this.wobbleActive = false;
      } else {
        const t = this.wobbleTime;
        // Smooth cubic ramp-in over 0.42s, smooth ease-out over last 0.75s
        const inT = THREE.MathUtils.clamp(t / 0.42, 0, 1);
        const easeIn = inT * inT * (3 - 2 * inT);
        const outT = THREE.MathUtils.clamp((duration - t) / 0.75, 0, 1);
        const easeOut = outT * outT * (3 - 2 * outT);
        const env = easeIn * easeOut * this.wobbleStrength;

        // Progressive frequency gently accelerates from calm sway to lively shake
        const phase = t * (12.5 + 3.5 * easeIn);
        const targetZ = Math.sin(phase) * 0.088 * env;
        const targetX = Math.sin(phase * 0.72) * 0.036 * env;
        this.globeRoot.rotation.z = THREE.MathUtils.lerp(this.globeRoot.rotation.z, targetZ, Math.min(1, dt * 14));
        this.globeRoot.rotation.x = THREE.MathUtils.lerp(this.globeRoot.rotation.x, targetX, Math.min(1, dt * 14));
      }
    } else {
      this.globeRoot.rotation.z *= Math.exp(-dt * 8);
      this.globeRoot.rotation.x *= Math.exp(-dt * 8);
    }

    // Progressive Storm Energy & Whiteout Ramp-In -> Smooth 18s Decay
    if (this.shakeRamp > 0) {
      this.shakeRamp = Math.max(0, this.shakeRamp - dt);
      this.shakeEnergy = THREE.MathUtils.lerp(this.shakeEnergy, this.shakeTarget, Math.min(1, dt * 4.2));
      this.whiteout = THREE.MathUtils.lerp(this.whiteout, this.whiteoutTarget, Math.min(1, dt * 3.2));
      if (this.shakeRamp === 0) {
        this.shakeTarget = 0;
        this.whiteoutTarget = 0;
      }
    } else {
      if (this.shakeEnergy > 0.005) {
        this.shakeEnergy = Math.max(0, this.shakeEnergy * Math.exp(-dt * 0.19) - dt * 0.018);
      } else {
        this.shakeEnergy = 0;
      }
      if (this.whiteout > 0.002) {
        this.whiteout = Math.max(0, this.whiteout * Math.exp(-dt * 0.34) - dt * 0.014);
      } else {
        this.whiteout = 0;
      }
    }

    const stormCurve = Math.pow(this.whiteout, 0.78);
    const szBoost = this.snowSizeBoost || 1.0;
    this.stormVeilMat.opacity = stormCurve * 0.54;
    this.snowPuffMat.opacity = stormCurve * 0.72;
    this.snowPuffMat.size = (0.55 + stormCurve * 0.45) * szBoost;
    this.snowFineMat.size = (0.08 + stormCurve * 0.07) * szBoost;
    this.snowFluffyMat.size = (0.13 + stormCurve * 0.14) * szBoost;

    // Serene, slow, forward Santa flight around the upper snow globe sky!
    const santaSpeed = 0.14 + Math.min(0.14, this.shakeEnergy * 0.09);
    this.santaOrbit.rotation.y += dt * santaSpeed;
    this.santaSleigh.position.y = Math.sin(elapsed * 1.4) * 0.07;

    // Gentle galloping bob on the two reindeer
    const deerList = this.santaSleigh.userData?.reindeerMeshes || [];
    deerList.forEach((deer, idx) => {
      deer.rotation.z = Math.sin(elapsed * 4.2 + idx * 1.4) * 0.09;
    });

    // Subtle warm firepit flicker in Scene 2
    if (this.firepit?.userData) {
      const { flameOuter, flameCore, fireLight } = this.firepit.userData;
      const flick = 0.9 + Math.sin(elapsed * 11) * 0.12 + Math.cos(elapsed * 17) * 0.06;
      flameOuter.scale.set(1, flick, 1);
      flameCore.scale.set(1, flick * 1.05, 1);
      fireLight.intensity = 1.55 * flick;
    }

    // Random, well-spaced full-arm gift tosses from Elf Friend #9 (8s–22s between drops)
    if (!this.elfThrow.active) {
      this.nextGiftDropIn -= dt;
      if (this.nextGiftDropIn <= 0) {
        this.startElfGiftThrow();
        this.nextGiftDropIn = 8.0 + Math.random() * 14.0;
      }
    }

    // Gentle lifelike idle movement on ground friends + FULL 3-Stage Arm Throw on Elf Friend #9!
    for (const fig of this.figures) {
      if (fig.userData.isElfOnSleigh) {
        const { leftArm, rightArm, torsoGroup, headGroup, heldGiftGroup } = fig.userData;
        if (this.elfThrow.active) {
          // 1.35-second expressive full-arm throw choreography!
          this.elfThrow.phase += dt / 1.35;
          const p = this.elfThrow.phase;

          if (p < 0.35) {
            // Stage 1: Reach back toward the gift sack & wind up holding the present
            const u = p / 0.35;
            const ease = u * u * (3 - 2 * u);
            rightArm.shoulder.rotation.x = THREE.MathUtils.lerp(-1.2, 0.75, ease);
            rightArm.shoulder.rotation.z = THREE.MathUtils.lerp(0.35, 0.62, ease);
            torsoGroup.rotation.y = THREE.MathUtils.lerp(0, -0.32, ease);
            torsoGroup.rotation.x = THREE.MathUtils.lerp(0, -0.1, ease);
          } else if (p < 0.62) {
            // Stage 2: Big sweeping overhead/outward throw arc!
            const u = (p - 0.35) / 0.27;
            const ease = 1 - Math.pow(1 - u, 3);
            rightArm.shoulder.rotation.x = THREE.MathUtils.lerp(0.75, -2.55, ease);
            rightArm.shoulder.rotation.z = THREE.MathUtils.lerp(0.62, 0.85, ease);
            torsoGroup.rotation.y = THREE.MathUtils.lerp(-0.32, 0.35, ease);
            torsoGroup.rotation.x = THREE.MathUtils.lerp(-0.1, 0.18, ease);

            // Release the present cleanly right from his outstretched hand at peak swing!
            if (!this.elfThrow.released && p >= 0.54) {
              this.elfThrow.released = true;
              heldGiftGroup.visible = false;
              this.releaseGiftFromElfHand(this.elfThrow.paletteIdx);
            }
          } else if (p < 1.0) {
            // Stage 3: Smooth follow-through & return to joyful wave
            const u = (p - 0.62) / 0.38;
            const ease = u * u * (3 - 2 * u);
            rightArm.shoulder.rotation.x = THREE.MathUtils.lerp(-2.55, -1.2, ease);
            rightArm.shoulder.rotation.z = THREE.MathUtils.lerp(0.85, 0.35, ease);
            torsoGroup.rotation.y = THREE.MathUtils.lerp(0.35, 0, ease);
            torsoGroup.rotation.x = THREE.MathUtils.lerp(0.18, 0, ease);
          } else {
            this.elfThrow.active = false;
            heldGiftGroup.visible = false;
            torsoGroup.rotation.set(0, 0, 0);
          }
          // Left arm balances cheerfully during the toss
          leftArm.shoulder.rotation.x = -0.85 + Math.sin(p * Math.PI) * 0.35;
        } else {
          // Joyful idle wave between gift drops!
          rightArm.shoulder.rotation.x = -1.65;
          rightArm.shoulder.rotation.z = 0.4 + Math.sin(elapsed * 4.8) * 0.24;
          leftArm.shoulder.rotation.x = -0.65;
          torsoGroup.rotation.y *= 0.9;
          torsoGroup.rotation.x *= 0.9;
        }
        headGroup.rotation.z = Math.sin(elapsed * 2.2) * 0.05;
        continue;
      }
      const p = fig.userData.phase;
      const isSelected = fig.userData.friendId === this.selectedId;
      fig.userData.headGroup.rotation.z = Math.sin(elapsed * 1.2 + p) * 0.025;
      fig.userData.torsoGroup.rotation.z = Math.sin(elapsed * 0.9 + p) * 0.015;
      const lift = isSelected ? Math.abs(Math.sin(elapsed * 3.8)) * 0.05 : 0;
      fig.position.y = fig.userData.baseY + lift;
    }

    // Animate falling & softly landing miniature Christmas presents
    const giftFloorBase = GROUND_Y + 0.065;
    const giftMaxR = GLOBE_RADIUS - 0.45;
    const fireX = 0.95;
    const fireZ = 0.85;
    const fireSafeR = 0.46;

    for (const item of this.droppedGifts) {
      item.age += dt;
      if (item.landed) {
        // Gentle scale pop-in/settle on snow
        continue;
      }

      // Soft snow-globe gravity + slight sway + blizzard wind push when shaken!
      item.vel.y -= 1.05 * dt;
      item.vel.y = Math.max(-0.95, item.vel.y);
      if (this.shakeEnergy > 0.35) {
        const gx = item.mesh.position.x;
        const gz = item.mesh.position.z;
        const gr = Math.hypot(gx, gz) + 0.01;
        item.vel.x += (-gz / gr) * this.shakeEnergy * 0.55 * dt;
        item.vel.z += (gx / gr) * this.shakeEnergy * 0.55 * dt;
      }
      item.vel.x *= 0.98;
      item.vel.z *= 0.98;

      item.mesh.position.x += item.vel.x * dt;
      item.mesh.position.y += item.vel.y * dt;
      item.mesh.position.z += item.vel.z * dt;

      // Steer falling presents away from the glowing firepit so none ever land in the fire
      if (item.mesh.position.y < GROUND_Y + 0.65) {
        const fdx = item.mesh.position.x - fireX;
        const fdz = item.mesh.position.z - fireZ;
        const fDist = Math.hypot(fdx, fdz);
        if (fDist < fireSafeR) {
          const nx = fDist > 0.005 ? fdx / fDist : -0.7;
          const nz = fDist > 0.005 ? fdz / fDist : -0.7;
          item.mesh.position.x = fireX + nx * fireSafeR;
          item.mesh.position.z = fireZ + nz * fireSafeR;
          const radialVel = item.vel.x * nx + item.vel.z * nz;
          if (radialVel < 0.18) {
            item.vel.x += nx * (0.28 - radialVel);
            item.vel.z += nz * (0.28 - radialVel);
          }
        }
      }

      // Keep inside snowy terrain radius
      const horizDist = Math.hypot(item.mesh.position.x, item.mesh.position.z);
      if (horizDist > giftMaxR) {
        const s = giftMaxR / horizDist;
        item.mesh.position.x *= s;
        item.mesh.position.z *= s;
      }

      item.mesh.rotation.x += item.rotVel.x * dt;
      item.mesh.rotation.y += item.rotVel.y * dt;
      item.mesh.rotation.z += item.rotVel.z * dt;

      // Estimate local snow height (slightly higher on back hill!)
      const backLift = item.mesh.position.z < -0.2 ? Math.min(0.14, (-0.2 - item.mesh.position.z) * 0.14) : 0;
      const landingY = giftFloorBase + backLift;

      if (item.mesh.position.y <= landingY) {
        item.mesh.position.y = landingY;
        if (!item.bounced) {
          item.bounced = true;
          item.vel.y = 0.32;
          item.vel.x *= 0.4;
          item.vel.z *= 0.4;
          item.rotVel.multiplyScalar(0.35);
        } else {
          item.landed = true;
          item.mesh.rotation.x = 0;
          item.mesh.rotation.z = 0;
        }
      }
    }

    // Full-Volume 3D Blizzard Storm & Slow Settling Physics (ZERO middle banding!)
    const finePos = this.snowFinePoints.geometry.attributes.position.array;
    const fluffyPos = this.snowFluffyPoints.geometry.attributes.position.array;
    const puffPos = this.snowPuffPoints.geometry.attributes.position.array;
    const maxR = GLOBE_RADIUS - 0.11;
    const centerY = 0.24;
    const vortexPower = this.shakeEnergy;

    for (let i = 0; i < this.snowCount; i++) {
      let posArr;
      let localIdx;
      if (i < this.snowFineCount) {
        posArr = finePos;
        localIdx = i;
      } else if (i < this.snowFineCount + this.snowFluffyCount) {
        posArr = fluffyPos;
        localIdx = i - this.snowFineCount;
      } else {
        posArr = puffPos;
        localIdx = i - this.snowFineCount - this.snowFluffyCount;
      }

      const lx = localIdx * 3;
      const gx = i * 3;
      const s1 = this.snowSeeds[i * 2];
      const s2 = this.snowSeeds[i * 2 + 1];

      let x = posArr[lx];
      let y = posArr[lx + 1];
      let z = posArr[lx + 2];

      const horizR = Math.hypot(x, z) + 0.001;
      const tx = -z / horizR;
      const tz = x / horizR;

      if (vortexPower > 0.08) {
        // Full-sphere 3D swirling blizzard turbulence (different eddies across all heights & radii!)
        const swirlAccel = vortexPower * (3.2 + 1.8 * Math.sin(s1 + elapsed * 2.1));
        this.snowVelocities[gx] += tx * swirlAccel * dt;
        this.snowVelocities[gx + 2] += tz * swirlAccel * dt;

        // 3D curl-like chaotic gusts so flakes spread evenly from floor to very top of dome!
        const gustX = Math.sin(y * 2.3 + elapsed * 3.1 + s1) * vortexPower * 2.2;
        const gustY = Math.cos(x * 1.9 - z * 1.9 + elapsed * 2.7 + s2) * vortexPower * 2.4;
        const gustZ = Math.cos(y * 2.1 - elapsed * 2.9 + s2) * vortexPower * 2.2;
        this.snowVelocities[gx] += gustX * dt;
        this.snowVelocities[gx + 1] += (gustY + (vortexPower - 0.9) * 0.45 - 0.26) * dt;
        this.snowVelocities[gx + 2] += gustZ * dt;
      } else {
        // Dreamy, ultra-slow liquid-suspended snow-globe settling
        const targetFall = -(0.11 + (s1 / (Math.PI * 2)) * 0.13);
        this.snowVelocities[gx + 1] += (targetFall - this.snowVelocities[gx + 1]) * dt * 1.3;
      }

      const drag = vortexPower > 0.5 ? 0.962 : 0.938;
      this.snowVelocities[gx] *= drag;
      this.snowVelocities[gx + 2] *= drag;
      this.snowVelocities[gx + 1] = Math.max(-0.55, Math.min(3.4, this.snowVelocities[gx + 1] * 0.98));

      const flutter = vortexPower > 0.25 ? 0.16 : 0.055;
      x += (this.snowVelocities[gx] + Math.sin(elapsed * 0.95 + s1) * flutter) * dt;
      y += this.snowVelocities[gx + 1] * dt;
      z += (this.snowVelocities[gx + 2] + Math.cos(elapsed * 0.88 + s2) * flutter) * dt;

      // Reflect smoothly off the inside of the glass dome so snow fills right up to the edges
      const dy = y - centerY;
      const distSq = x * x + dy * dy + z * z;
      if (distSq > maxR * maxR) {
        const dist = Math.sqrt(distSq);
        const nx = x / dist;
        const ny = dy / dist;
        const nz = z / dist;
        x = nx * (maxR - 0.02);
        y = centerY + ny * (maxR - 0.02);
        z = nz * (maxR - 0.02);
        const dot = this.snowVelocities[gx] * nx + this.snowVelocities[gx + 1] * ny + this.snowVelocities[gx + 2] * nz;
        if (dot > 0) {
          this.snowVelocities[gx] -= 1.45 * dot * nx;
          this.snowVelocities[gx + 1] -= 1.45 * dot * ny;
          this.snowVelocities[gx + 2] -= 1.45 * dot * nz;
        }
      }

      // Ground bounce during storm, slow calm settling afterwards
      if (y < GROUND_Y + 0.03) {
        if (vortexPower > 0.45) {
          y = GROUND_Y + 0.05;
          this.snowVelocities[gx + 1] = 0.9 + Math.random() * 1.9 * Math.min(2.2, vortexPower);
          this.snowVelocities[gx] += tx * 1.9;
          this.snowVelocities[gx + 2] += tz * 1.9;
        } else {
          if (i % 3 === 0) {
            this.resetSnowflake(i, posArr, localIdx, false);
            continue;
          } else {
            y = GROUND_Y + 0.025;
            this.snowVelocities[gx] = 0;
            this.snowVelocities[gx + 1] = 0;
            this.snowVelocities[gx + 2] = 0;
          }
        }
      }

      posArr[lx] = x;
      posArr[lx + 1] = y;
      posArr[lx + 2] = z;
    }

    this.snowFinePoints.geometry.attributes.position.needsUpdate = true;
    this.snowFluffyPoints.geometry.attributes.position.needsUpdate = true;
    this.snowPuffPoints.geometry.attributes.position.needsUpdate = true;

    // Calm, smooth fairy-light flashing across all doubled tree ornaments
    for (const orb of this.treeOrnaments) {
      const wave = 0.5 + 0.5 * Math.sin(elapsed * orb.speed + orb.phase);
      const calmFlash = Math.pow(wave, 2.2);
      orb.mat.emissiveIntensity = orb.minGlow + calmFlash * (orb.maxGlow - orb.minGlow);
      const sc = 0.94 + calmFlash * 0.14;
      orb.mesh.scale.setScalar(sc);
    }

    // Slow starry night sky drift, gentle star twinkling & occasional shooting star
    this.starSkyGroup.rotation.y += dt * 0.008;
    for (const layer of this.starLayers) {
      layer.mat.opacity = layer.baseOpacity * (0.68 + 0.32 * Math.sin(elapsed * layer.speed + layer.phase));
    }

    this.shootingStarTimer -= dt;
    if (this.shootingStarTimer <= 0 && this.shootingStarLife <= 0) {
      this.shootingStarLife = 1.0;
      this.shootingStar.position.set(-10 + Math.random() * 8, 5 + Math.random() * 4.5, -17 - Math.random() * 6);
      this.shootingStarTimer = 6.5 + Math.random() * 6.0;
    }
    if (this.shootingStarLife > 0) {
      this.shootingStarLife = Math.max(0, this.shootingStarLife - dt * 1.05);
      this.shootingStar.position.x += dt * 14;
      this.shootingStar.position.y -= dt * 4.8;
      this.shootingStarMat.opacity = Math.sin(this.shootingStarLife * Math.PI) * 0.85;
    } else {
      this.shootingStarMat.opacity = 0;
    }

    // Live camera tracking for Elf Friend #9 riding Santa's sleigh (zero per-frame allocations!)
    if (this.trackingElf && this.elfFigure) {
      this.elfFigure.getWorldPosition(this._elfPos);
      this._lookPoint.set(this._elfPos.x, this._elfPos.y + 0.22, this._elfPos.z);
      // Blend outward radial vector + forward flight tangent so we see Elf & Santa's smiling faces in 3/4 front view!
      const horizLen = Math.hypot(this._elfPos.x, this._elfPos.z) + 0.001;
      const outX = this._elfPos.x / horizLen;
      const outZ = this._elfPos.z / horizLen;
      // Counter-clockwise +Y orbit tangent is (outZ, -outX)
      const fwdX = outZ;
      const fwdZ = -outX;
      this._camDir.set(outX * 0.78 + fwdX * 0.62, 0.32, outZ * 0.78 + fwdZ * 0.62).normalize();
      this._desiredCam.copy(this._lookPoint).addScaledVector(this._camDir, 4.1);
      this.camera.position.lerp(this._desiredCam, 0.075);
      this.controls.target.lerp(this._lookPoint, 0.09);
    } else if (this.targetCamPos && this.targetLookAt) {
      this.camera.position.lerp(this.targetCamPos, 0.075);
      this.controls.target.lerp(this.targetLookAt, 0.085);
      if (this.camera.position.distanceTo(this.targetCamPos) < 0.04) {
        this.targetCamPos = null;
        this.targetLookAt = null;
      }
    }

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }
}
