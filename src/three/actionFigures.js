import * as THREE from 'three';
import { createSweaterTexture, createHeadFaceTexture } from './textures.js';

/**
 * Glossy satin injection-molded Playmobil toy plastic material
 */
function playmobilPlastic(color, extra = {}) {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.22,
    metalness: 0.01,
    clearcoat: 0.65,
    clearcoatRoughness: 0.16,
    ...extra
  });
}

/**
 * Iconic Smooth Rounded Playmobil Torso (soft rounded bell/trapezoid silhouette, zero sharp boxy edges!)
 */
function createPlaymobilTorsoGeometry() {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.148, 0.0),      // clean smooth rounded bottom waist hem
    new THREE.Vector2(0.158, 0.03),
    new THREE.Vector2(0.148, 0.16),     // gentle smooth Playmobil waist taper
    new THREE.Vector2(0.138, 0.28),     // chest
    new THREE.Vector2(0.128, 0.345),    // rounded Playmobil shoulders
    new THREE.Vector2(0.095, 0.378),    // smooth shoulder curve
    new THREE.Vector2(0.056, 0.388),    // neck socket
    new THREE.Vector2(0.0, 0.388)
  ];
  const geo = new THREE.LatheGeometry(pts, 36);
  // Signature Playmobil oval torso depth (wider side-to-side, smooth rounded front-to-back)
  geo.scale(1.12, 1.0, 0.72);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Iconic Playmobil Smooth Curved Tubular Arm + Swivel Wrist Cuff + U-Shaped Gripping Hand!
 */
function createPlaymobilArm(side, sweaterMat, skinTone) {
  const shoulder = new THREE.Group();

  // Smooth rounded Playmobil shoulder ball
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.052, 16, 14), sweaterMat);
  shoulder.add(ball);

  // Classic Playmobil straight cylindrical arm descending cleanly from shoulder ball
  const sleeve = new THREE.Mesh(
    new THREE.CylinderGeometry(0.042, 0.039, 0.225, 16),
    sweaterMat
  );
  sleeve.position.set(side * 0.01, -0.112, 0);
  sleeve.rotation.z = side * 0.085;
  sleeve.castShadow = true;
  shoulder.add(sleeve);

  // Signature Playmobil rotating wrist ring cuff (aligned straight with arm, zero kink!)
  const wrist = new THREE.Group();
  wrist.position.set(side * 0.02, -0.225, 0);
  wrist.rotation.z = side * 0.085;
  shoulder.add(wrist);

  const cuff = new THREE.Mesh(
    new THREE.CylinderGeometry(0.041, 0.041, 0.028, 16),
    playmobilPlastic(0xffffff)
  );
  wrist.add(cuff);

  const handMat = playmobilPlastic(skinTone);

  // Smooth cylindrical Playmobil wrist stem emerging straight from the cuff
  const wristStem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.026, 0.034, 14),
    handMat
  );
  wristStem.position.set(0, -0.026, 0);
  wrist.add(wristStem);

  // Iconic Playmobil rounded C-grip swivel hand aligned straight with the arm!
  const handAnchor = new THREE.Group();
  handAnchor.position.set(0, -0.072, 0);
  wrist.add(handAnchor);

  const handClaw = new THREE.Group();
  // Center the C-opening straight down (-Y) in the arm's plane, matching classic Playmobil silhouette
  handClaw.rotation.z = -Math.PI * 0.23;
  handAnchor.add(handClaw);

  // Rounded palm bridge where the wrist stem joins the top of the C-arc
  const palmBridge = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 10), handMat);
  palmBridge.scale.set(1.12, 0.9, 0.92);
  palmBridge.position.set(0, 0.036, 0);
  handAnchor.add(palmBridge);

  const gripRadius = 0.041;
  const gripTube = 0.0165;
  const gripArc = Math.PI * 1.46;
  const handGrip = new THREE.Mesh(
    new THREE.TorusGeometry(gripRadius, gripTube, 12, 26, gripArc),
    handMat
  );
  handGrip.castShadow = true;
  handClaw.add(handGrip);

  // Smooth rounded finger tips aligned directly at both ends of the C-arc
  for (const ang of [0, gripArc]) {
    const tip = new THREE.Mesh(new THREE.SphereGeometry(gripTube, 12, 10), handMat);
    tip.position.set(Math.cos(ang) * gripRadius, Math.sin(ang) * gripRadius, 0);
    tip.castShadow = true;
    handClaw.add(tip);
  }

  return { shoulder, wrist, handAnchor };
}

/**
 * Iconic Playmobil Smooth Rounded Tapered Legs + Rounded Stubby Boots (zero boxy LEGO corners!)
 */
function createPlaymobilLegs(pantsColor, bootColor) {
  const group = new THREE.Group();
  const pantsMat = playmobilPlastic(pantsColor);
  const bootMat = playmobilPlastic(bootColor);

  // Smooth rounded Playmobil hip/pelvis block
  const pelvis = new THREE.Mesh(new THREE.SphereGeometry(0.145, 22, 16), pantsMat);
  pelvis.scale.set(1.06, 0.56, 0.72);
  pelvis.position.y = 0.36;
  group.add(pelvis);

  const buildLeg = (side) => {
    const legPivot = new THREE.Group();
    legPivot.position.set(side * 0.072, 0.34, 0);

    // Smooth rounded Playmobil leg cylinder tapering gently toward ankle
    const legTube = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.048, 0.24, 20), pantsMat);
    legTube.position.y = -0.12;
    legTube.castShadow = true;
    legPivot.add(legTube);

    // Classic Playmobil smooth rounded stubby winter boot + light fur collar!
    const bootTop = new THREE.Mesh(
      new THREE.TorusGeometry(0.048, 0.014, 10, 18),
      playmobilPlastic(0xfdfaf4, { roughness: 0.45 })
    );
    bootTop.rotation.x = Math.PI / 2;
    bootTop.position.y = -0.235;
    legPivot.add(bootTop);

    const bootAnkle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.052, 0.08, 18), bootMat);
    bootAnkle.position.y = -0.275;
    legPivot.add(bootAnkle);

    const bootFoot = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.068, 8, 16), bootMat);
    bootFoot.rotation.x = Math.PI / 2;
    bootFoot.position.set(0, -0.305, 0.032);
    bootFoot.scale.set(0.98, 1.0, 0.82);
    bootFoot.castShadow = true;
    legPivot.add(bootFoot);

    return legPivot;
  };

  const leftLeg = buildLeg(-1);
  const rightLeg = buildLeg(1);
  leftLeg.rotation.x = -0.07;
  rightLeg.rotation.x = 0.07;

  group.add(leftLeg, rightLeg);
  return group;
}

/**
 * Iconic Playmobil Smooth Molded Click-On Hairpiece (snug rounded Playmobil wig silhouette!)
 */
function buildPlaymobilHair(style, hairColor) {
  const group = new THREE.Group();
  const mat = playmobilPlastic(hairColor, { roughness: 0.26, clearcoat: 0.55 });

  // Classic Playmobil rounded molded hair dome hugging the spherical head smoothly (zero gaps!)
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(0.168, 28, 22, 0, Math.PI * 2, 0, Math.PI * 0.56),
    mat
  );
  dome.scale.set(1.0, 1.06, 1.03);
  dome.position.set(0, 0.028, -0.022);
  dome.rotation.x = -0.34;
  dome.castShadow = true;
  group.add(dome);

  // Smooth rounded rear hair cap wrapping cleanly behind the ears
  const backCap = new THREE.Mesh(new THREE.SphereGeometry(0.164, 24, 18), mat);
  backCap.scale.set(0.99, 1.02, 0.78);
  backCap.position.set(0, 0.0, -0.052);
  group.add(backCap);

  if (style === 'long-dark' || style === 'medium-wavy' || style === 'shoulder-glasses') {
    const drop = style === 'long-dark' ? 0.24 : 0.16;
    // Playmobil smooth molded hair bob/waves hugging tightly along the temples & cheeks!
    for (const side of [-1, 1]) {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.115, 0.11, 0.01),
        new THREE.Vector3(side * 0.142, 0.01, -0.018),
        new THREE.Vector3(side * 0.14, -0.08 - drop * 0.5, -0.032)
      ]);
      const lock = new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.048, 12, false), mat);
      lock.castShadow = true;
      group.add(lock);
    }
    // Rounded Playmobil rear hair sweep
    const backSweep = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.168, drop + 0.12, 20), mat);
    backSweep.position.set(0, -0.08 - drop * 0.3, -0.085);
    backSweep.scale.set(1.0, 1.0, 0.55);
    backSweep.castShadow = true;
    group.add(backSweep);
  } else if (style === 'shoulder-swept') {
    // Classic Playmobil medium swept-back hairpiece (Friend #4)
    for (const side of [-1, 1]) {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.115, 0.105, 0.01),
        new THREE.Vector3(side * 0.142, 0.01, -0.018),
        new THREE.Vector3(side * 0.142, -0.1, -0.04)
      ]);
      const lock = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.044, 12, false), mat);
      group.add(lock);
    }
    const backMid = new THREE.Mesh(new THREE.CylinderGeometry(0.138, 0.155, 0.18, 18), mat);
    backMid.position.set(0, -0.08, -0.085);
    backMid.scale.set(1.0, 1.0, 0.52);
    group.add(backMid);
  } else if (style === 'short-crop' || style === 'short-parted' || style === 'short-full') {
    // Signature Playmobil rounded molded short-hair side-part tuft!
    const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.115, 18, 14), mat);
    tuft.scale.set(1.38, 0.48, 1.12);
    tuft.position.set(0.01, 0.148, 0.025);
    group.add(tuft);
  } else if (style === 'buzz-glasses') {
    // Clean Playmobil close-cropped rounded cap
    dome.scale.set(0.98, 0.96, 0.98);
    dome.position.set(0, 0.036, -0.016);
  }

  return group;
}

/**
 * Light-colored Playmobil Winter Accessories snapped smoothly into Playmobil hands!
 */
function attachPlaymobilProp(prop, arm) {
  const handAnchor = arm.handAnchor;
  // Computes the exact local quaternion needed to keep a prop upright (+Y) regardless of arm pose
  const getUprightQuat = () => {
    const qShoulder = new THREE.Quaternion().setFromEuler(arm.shoulder.rotation);
    const qWrist = new THREE.Quaternion().setFromEuler(arm.wrist.rotation);
    return qShoulder.multiply(qWrist).invert();
  };

  if (prop === 'wine') {
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.72,
      roughness: 0.08,
      clearcoat: 1.0
    });
    const wineMat = playmobilPlastic(0xb91c1c, { roughness: 0.16 });
    const goblet = new THREE.Group();
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.034, 0.01, 14), glassMat);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.06, 10), glassMat);
    stem.position.y = 0.035;
    const cup = new THREE.Mesh(new THREE.SphereGeometry(0.038, 16, 12, 0, Math.PI * 2, Math.PI * 0.35, Math.PI * 0.65), glassMat);
    cup.position.y = 0.092;
    const fill = new THREE.Mesh(new THREE.SphereGeometry(0.032, 14, 10, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.45), wineMat);
    fill.position.y = 0.088;
    goblet.add(foot, stem, cup, fill);
    goblet.position.set(0, -0.01, 0.02);
    goblet.quaternion.copy(getUprightQuat());
    handAnchor.add(goblet);
  } else if (prop === 'mug') {
    const mug = new THREE.Group();
    const cupMat = playmobilPlastic(0xfff7ed);
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.041, 0.082, 18), cupMat);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.0435, 0.022, 18), playmobilPlastic(0xdc2626));

    // Raised white ceramic lip around the top edge so the cocoa looks recessed inside the cup
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.0405, 0.0045, 10, 22), cupMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.042;

    // Rich chocolate-colored cocoa surface sitting cleanly above the cylinder cap inside the rim
    const cocoa = new THREE.Mesh(
      new THREE.CircleGeometry(0.039, 18),
      playmobilPlastic(0x6e3518, { roughness: 0.18, clearcoat: 0.7 })
    );
    cocoa.rotation.x = -Math.PI / 2;
    cocoa.position.y = 0.0416;

    // Handle positioned cleanly inside the Playmobil C-grip hand while keeping the cup strictly vertical
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.007, 8, 14), cupMat);
    handle.position.set(-0.046, 0, 0);
    mug.add(cup, band, rim, cocoa, handle);

    // Offset along handle->center in upright local space so the C-hand grips the handle cleanly
    const uprightQuat = getUprightQuat();
    const handleOffset = new THREE.Vector3(0.046, 0.004, 0.01).applyQuaternion(uprightQuat);
    mug.position.copy(handleOffset);
    mug.quaternion.copy(uprightQuat);
    handAnchor.add(mug);
  } else if (prop === 'snowball') {
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.046, 16, 14), playmobilPlastic(0xffffff, { roughness: 0.3 }));
    ball.position.set(0, -0.006, 0.014);
    handAnchor.add(ball);
  } else if (prop === 'gift') {
    const gift = new THREE.Group();
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.1, 0.11), playmobilPlastic(0xf87171));
    const rib1 = new THREE.Mesh(new THREE.BoxGeometry(0.114, 0.104, 0.022), playmobilPlastic(0xfef08a));
    const rib2 = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.104, 0.114), playmobilPlastic(0xfef08a));
    const bow = new THREE.Mesh(new THREE.SphereGeometry(0.024, 12, 10), playmobilPlastic(0xfef08a));
    bow.position.y = 0.058;
    gift.add(box, rib1, rib2, bow);
    gift.position.set(-0.04, 0.015, 0.05);
    handAnchor.add(gift);
  } else if (prop === 'ornament') {
    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(0.044, 16, 14),
      playmobilPlastic(0xfde047, { emissive: 0xeab308, emissiveIntensity: 0.45, metalness: 0.35 })
    );
    orb.position.set(0, -0.01, 0.022);
    handAnchor.add(orb);
  }
}

/**
 * Playmobil arm poses for each interactive winter scene!
 */
function applyPlaymobilPose(pose, leftArm, rightArm, torsoGroup) {
  leftArm.shoulder.rotation.set(0.1, 0, -0.14);
  rightArm.shoulder.rotation.set(0.1, 0, 0.14);

  switch (pose) {
    case 'snowman-reach':
      rightArm.shoulder.rotation.set(-1.12, 0, 0.22);
      leftArm.shoulder.rotation.set(-0.32, 0, -0.22);
      break;
    case 'snowman-hug':
      leftArm.shoulder.rotation.set(-0.9, 0, -0.2);
      rightArm.shoulder.rotation.set(-0.75, 0, 0.2);
      break;
    case 'hold-mug':
      rightArm.shoulder.rotation.set(-0.98, 0, 0.12);
      leftArm.shoulder.rotation.set(-0.36, 0, -0.18);
      break;
    case 'toast-mug':
      rightArm.shoulder.rotation.set(-1.26, 0, 0.16);
      leftArm.shoulder.rotation.set(0.08, 0, -0.16);
      break;
    case 'raise-wine':
      rightArm.shoulder.rotation.set(-1.42, 0, 0.2);
      leftArm.shoulder.rotation.set(0.08, 0, -0.16);
      break;
    case 'sled-wave':
      rightArm.shoulder.rotation.set(-1.62, 0, 0.32);
      leftArm.shoulder.rotation.set(-0.28, 0, -0.18);
      break;
    case 'big-laugh-throw':
      rightArm.shoulder.rotation.set(-2.05, 0, 0.3);
      leftArm.shoulder.rotation.set(-0.72, 0, -0.3);
      torsoGroup.rotation.x = -0.05;
      break;
    case 'offer-gift':
      rightArm.shoulder.rotation.set(-0.98, 0, 0.12);
      leftArm.shoulder.rotation.set(-0.98, 0, -0.12);
      break;
    case 'hang-ornament':
      rightArm.shoulder.rotation.set(-1.85, 0, 0.26);
      leftArm.shoulder.rotation.set(-0.22, 0, -0.18);
      break;
  }
}

/**
 * Builds an iconic, bright, light-colored Playmobil Toy Figure wearing a unique Christmas sweater!
 */
export function createActionFigure(friend) {
  const root = new THREE.Group();
  root.userData = { friendId: friend.id, friend };

  // Soft selection halo on snow when highlighted via Face Finder
  const glowRing = new THREE.Mesh(
    new THREE.RingGeometry(0.24, 0.31, 36),
    new THREE.MeshBasicMaterial({
      color: 0xf6d47d,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.0
    })
  );
  glowRing.rotation.x = -Math.PI / 2;
  glowRing.position.y = 0.018;
  root.add(glowRing);

  const figure = new THREE.Group();
  root.add(figure);

  // --- 1. Iconic Smooth Rounded Playmobil Legs & Light Boots ---
  const legs = createPlaymobilLegs(friend.pantsColor, friend.bootColor);
  figure.add(legs);

  // --- 2. Smooth Rounded Playmobil Torso in Bright Light-Colored Christmas Sweater ---
  const torsoGroup = new THREE.Group();
  torsoGroup.position.y = 0.365;
  figure.add(torsoGroup);

  const sweaterTex = createSweaterTexture(friend.sweaterStyle);
  const sweaterMat = new THREE.MeshPhysicalMaterial({
    map: sweaterTex,
    roughness: 0.25,
    metalness: 0.01,
    clearcoat: 0.55,
    clearcoatRoughness: 0.18
  });

  const torsoMesh = new THREE.Mesh(createPlaymobilTorsoGeometry(), sweaterMat);
  torsoMesh.rotation.y = Math.PI; // Center front sweater motif facing +Z
  torsoMesh.castShadow = true;
  torsoMesh.receiveShadow = true;
  torsoGroup.add(torsoMesh);

  // Classic Playmobil crisp rounded collar ring
  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.072, 0.02, 10, 24),
    playmobilPlastic(0xffffff)
  );
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.382;
  torsoGroup.add(collar);

  // Bright pastel winter scarf accent for Friends #2 (Catarina) & #3 (Inês)
  if (friend.id === 2 || friend.id === 3) {
    const scarfColor = friend.id === 3 ? 0xf87171 : 0xfde047;
    const scarfMat = playmobilPlastic(scarfColor, { roughness: 0.3 });
    const wrap = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.024, 10, 24), scarfMat);
    wrap.rotation.x = Math.PI / 2;
    wrap.position.y = 0.378;
    torsoGroup.add(wrap);

    const tail = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.11, 6, 10), scarfMat);
    tail.position.set(0.06, 0.29, 0.105);
    tail.rotation.z = -0.14;
    torsoGroup.add(tail);
  }

  // --- 3. Iconic Playmobil Curved Arms, White Swivel Cuffs & Rounded U-Hands ---
  const leftArm = createPlaymobilArm(-1, sweaterMat, friend.skinTone);
  leftArm.shoulder.position.set(-0.152, 0.325, 0);
  torsoGroup.add(leftArm.shoulder);

  const rightArm = createPlaymobilArm(1, sweaterMat, friend.skinTone);
  rightArm.shoulder.position.set(0.152, 0.325, 0);
  torsoGroup.add(rightArm.shoulder);

  // --- 4. Iconic Smooth Rounded Spherical Playmobil Head + Luminous Face + Click-On Hair ---
  const headGroup = new THREE.Group();
  headGroup.position.y = 0.555;
  torsoGroup.add(headGroup);

  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.048, 0.052, 0.08, 16),
    playmobilPlastic(friend.skinTone)
  );
  neck.position.y = -0.145;
  headGroup.add(neck);

  const faceUrl = `./faces/toy-face-${friend.id}.jpg`;
  const headTex = createHeadFaceTexture(faceUrl, friend.skinTone);
  const headMat = new THREE.MeshPhysicalMaterial({
    map: headTex,
    emissiveMap: headTex,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.34,
    roughness: 0.22,
    metalness: 0.01,
    clearcoat: 0.65,
    clearcoatRoughness: 0.14
  });

  // Signature Playmobil smooth rounded slightly-oval head sphere
  const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.158, 36, 28), headMat);
  headMesh.scale.set(0.96, 1.04, 0.98);
  headMesh.rotation.y = -Math.PI / 2; // UV u=0.5 faces +Z
  headMesh.castShadow = true;
  headGroup.add(headMesh);

  headGroup.add(buildPlaymobilHair(friend.hairStyle, friend.hairColor));

  // Pose Playmobil figure for its interactive winter scene!
  applyPlaymobilPose(friend.pose, leftArm, rightArm, torsoGroup);
  attachPlaymobilProp(friend.prop, rightArm);

  figure.scale.setScalar(1.06);

  root.position.set(friend.pos[0], friend.pos[1], friend.pos[2]);
  root.rotation.y = friend.rotY;

  root.userData.glowRing = glowRing;
  root.userData.headGroup = headGroup;
  root.userData.torsoGroup = torsoGroup;
  root.userData.baseY = friend.pos[1];
  root.userData.phase = friend.id * 0.9;

  return root;
}

/**
 * Helper: Builds seated full-body Playmobil legs (bent forward naturally at the hips on a sleigh bench!)
 */
function createSeatedPlaymobilLegs(pantsColor, bootColor, isElfCurledBoots = false) {
  const group = new THREE.Group();
  const pantsMat = playmobilPlastic(pantsColor);
  const bootMat = playmobilPlastic(bootColor);
  const furMat = playmobilPlastic(0xfdfaf4, { roughness: 0.45 });
  const goldMat = playmobilPlastic(0xf7d154, { metalness: 0.45, roughness: 0.22 });

  // Rounded Playmobil seated hip block
  const pelvis = new THREE.Mesh(new THREE.SphereGeometry(0.145, 22, 16), pantsMat);
  pelvis.scale.set(1.06, 0.58, 0.78);
  pelvis.position.y = 0.04;
  group.add(pelvis);

  for (const side of [-1, 1]) {
    // Leg extending forward in seated Playmobil L-pose!
    const legPivot = new THREE.Group();
    legPivot.position.set(side * 0.074, 0.02, 0.04);
    // Seated 78-degree forward bend so legs & boots rest naturally inside the sleigh footwell
    legPivot.rotation.x = -1.32;
    group.add(legPivot);

    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.048, 0.23, 18), pantsMat);
    thigh.position.y = -0.115;
    thigh.castShadow = true;
    legPivot.add(thigh);

    // Boot fur cuff
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.015, 10, 18), furMat);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.y = -0.225;
    legPivot.add(cuff);

    const ankle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.052, 0.075, 16), bootMat);
    ankle.position.y = -0.265;
    legPivot.add(ankle);

    const foot = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.07, 8, 16), bootMat);
    foot.rotation.x = Math.PI / 2;
    foot.position.set(0, -0.295, 0.032);
    foot.scale.set(0.98, 1.0, 0.82);
    foot.castShadow = true;
    legPivot.add(foot);

    // Cute Playmobil Elf curled boot tip + tiny golden bell!
    if (isElfCurledBoots) {
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.07, 10), bootMat);
      tip.position.set(0, -0.275, 0.095);
      tip.rotation.x = 0.75;
      legPivot.add(tip);

      const bell = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 8), goldMat);
      bell.position.set(0, -0.245, 0.125);
      legPivot.add(bell);
    }
  }

  return group;
}

/**
 * Builds a complete, full-body glossy Playmobil Santa Claus seated on the sleigh!
 */
export function createPlaymobilSanta() {
  const root = new THREE.Group();
  const redCoat = playmobilPlastic(0xd6242b);
  const whiteFur = playmobilPlastic(0xfdfaf4, { roughness: 0.45 });
  const beltMat = playmobilPlastic(0x1f242e);
  const goldMat = playmobilPlastic(0xf7d154, { metalness: 0.55, roughness: 0.22 });
  const skinTone = '#f4c6a8';
  const skinMat = playmobilPlastic(skinTone);

  // Full seated Playmobil Santa legs + black boots!
  const legs = createSeatedPlaymobilLegs('#c81e2b', '#1b1d22', false);
  root.add(legs);

  // Full Playmobil Santa Coat Torso
  const torsoGroup = new THREE.Group();
  torsoGroup.position.y = 0.06;
  root.add(torsoGroup);

  const torsoMesh = new THREE.Mesh(createPlaymobilTorsoGeometry(), redCoat);
  torsoMesh.scale.set(1.08, 1.0, 1.12); // Jolly Santa belly!
  torsoMesh.castShadow = true;
  torsoGroup.add(torsoMesh);

  // White vertical fur trim down front of Santa's coat
  const frontTrim = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.36, 0.04), whiteFur);
  frontTrim.position.set(0, 0.19, 0.12);
  torsoGroup.add(frontTrim);

  // White fur coat hem + neck collar
  const hemFur = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.028, 10, 24), whiteFur);
  hemFur.rotation.x = Math.PI / 2;
  hemFur.scale.set(1.08, 0.78, 1);
  hemFur.position.y = 0.025;
  torsoGroup.add(hemFur);

  const collarFur = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.028, 10, 24), whiteFur);
  collarFur.rotation.x = Math.PI / 2;
  collarFur.position.y = 0.375;
  torsoGroup.add(collarFur);

  // Black Santa belt + shiny gold buckle
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.172, 0.175, 0.06, 24), beltMat);
  belt.scale.set(1.12, 1, 0.84);
  belt.position.y = 0.13;
  torsoGroup.add(belt);

  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.078, 0.032), goldMat);
  buckle.position.set(0, 0.13, 0.145);
  torsoGroup.add(buckle);

  // Full curved Playmobil Santa arms holding the reindeer reins!
  const leftArm = createPlaymobilArm(-1, redCoat, skinTone);
  leftArm.shoulder.position.set(-0.165, 0.32, 0);
  leftArm.shoulder.rotation.set(-1.15, 0, -0.1);
  torsoGroup.add(leftArm.shoulder);

  const rightArm = createPlaymobilArm(1, redCoat, skinTone);
  rightArm.shoulder.position.set(0.165, 0.32, 0);
  rightArm.shoulder.rotation.set(-1.15, 0, 0.1);
  torsoGroup.add(rightArm.shoulder);

  // Full Playmobil Santa Head, Rosy Cheeks, Eyes, Fluffy Beard & Santa Hat
  const headGroup = new THREE.Group();
  headGroup.position.y = 0.545;
  torsoGroup.add(headGroup);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.08, 16), skinMat);
  neck.position.y = -0.145;
  headGroup.add(neck);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.155, 28, 22), skinMat);
  head.scale.set(0.98, 1.03, 0.98);
  head.castShadow = true;
  headGroup.add(head);

  // Friendly Playmobil eyes, rosy nose & cheeks
  const eyeMat = playmobilPlastic(0x181a20);
  for (const ex of [-0.048, 0.048]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.017, 10, 8), eyeMat);
    eye.position.set(ex, 0.025, 0.142);
    headGroup.add(eye);
  }
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), playmobilPlastic(0xe57a70));
  nose.position.set(0, -0.005, 0.155);
  headGroup.add(nose);

  // Sculpted fluffy white beard & mustache
  const beard = new THREE.Mesh(new THREE.SphereGeometry(0.145, 20, 16), whiteFur);
  beard.scale.set(0.95, 1.05, 0.68);
  beard.position.set(0, -0.085, 0.085);
  headGroup.add(beard);

  for (const side of [-1, 1]) {
    const stache = new THREE.Mesh(new THREE.CapsuleGeometry(0.024, 0.05, 6, 10), whiteFur);
    stache.rotation.z = Math.PI / 2 + side * -0.25;
    stache.position.set(side * 0.042, -0.032, 0.148);
    headGroup.add(stache);
  }

  // Classic Santa Hat with white brim & drooping pom-pom
  const hatGroup = new THREE.Group();
  hatGroup.position.set(0, 0.11, -0.01);
  hatGroup.rotation.x = -0.18;
  headGroup.add(hatGroup);

  const brim = new THREE.Mesh(new THREE.TorusGeometry(0.152, 0.035, 12, 24), whiteFur);
  brim.rotation.x = Math.PI / 2;
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.25, 22), redCoat);
  cone.position.y = 0.125;
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.14, 14), redCoat);
  tip.position.set(-0.04, 0.245, -0.05);
  tip.rotation.z = 0.8;
  tip.rotation.x = -0.5;
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 10), whiteFur);
  pom.position.set(-0.095, 0.265, -0.085);
  hatGroup.add(brim, cone, tip, pom);

  root.userData = { leftHand: leftArm.handAnchor, rightHand: rightArm.handAnchor, headGroup };
  return root;
}

/**
 * Builds Friend #9 as a complete, full-body glossy Playmobil Christmas Elf seated on Santa's sleigh!
 * Includes full seated legs, curled-toe elf boots, and an articulated throwing arm for dropping presents!
 */
export function createPlaymobilElf(friend) {
  const root = new THREE.Group();
  root.userData = { friendId: friend.id, friend, isElfOnSleigh: true };

  const elfGreen = playmobilPlastic(0x2fb36c);
  const elfRed = playmobilPlastic(0xe53935);
  const goldMat = playmobilPlastic(0xf7d154, { metalness: 0.45, roughness: 0.22 });
  const beltMat = playmobilPlastic(0x2d3748);
  const skinMat = playmobilPlastic(friend.skinTone);

  // --- Full Seated Playmobil Elf Legs & Curled-Toe Bell Boots! ---
  const legs = createSeatedPlaymobilLegs('#e53935', '#1d7a47', true);
  root.add(legs);

  // --- Playmobil Elf Tunic Torso ---
  const torsoGroup = new THREE.Group();
  torsoGroup.position.y = 0.06;
  root.add(torsoGroup);

  const torsoMesh = new THREE.Mesh(createPlaymobilTorsoGeometry(), elfGreen);
  torsoMesh.castShadow = true;
  torsoGroup.add(torsoMesh);

  // Black elf belt with shiny golden buckle
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.162, 0.165, 0.055, 24), beltMat);
  belt.scale.set(1.12, 1, 0.74);
  belt.position.y = 0.11;
  torsoGroup.add(belt);

  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.072, 0.03), goldMat);
  buckle.position.set(0, 0.11, 0.122);
  torsoGroup.add(buckle);

  // Cute festive red zigzag elf collar around neck
  const collarRing = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.025, 10, 24), elfRed);
  collarRing.rotation.x = Math.PI / 2;
  collarRing.position.y = 0.375;
  torsoGroup.add(collarRing);

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.075, 8), elfRed);
    tip.position.set(Math.sin(a) * 0.11, 0.34, Math.cos(a) * 0.095);
    tip.rotation.x = Math.PI + Math.cos(a) * 0.45;
    tip.rotation.z = -Math.sin(a) * 0.45;
    torsoGroup.add(tip);
  }

  // --- Full Articulated Playmobil Elf Arms ---
  // Left arm: cheerful resting/waving arm
  const leftArm = createPlaymobilArm(-1, elfGreen, friend.skinTone);
  leftArm.shoulder.position.set(-0.152, 0.32, 0);
  leftArm.shoulder.rotation.set(-0.65, 0, -0.2);
  torsoGroup.add(leftArm.shoulder);

  // Right arm (outer sleigh side!): FULL-MOVEMENT PRESENT-TOSSING ARM!
  const rightArm = createPlaymobilArm(1, elfGreen, friend.skinTone);
  rightArm.shoulder.position.set(0.152, 0.32, 0);
  rightArm.shoulder.rotation.set(-1.35, 0, 0.35);
  torsoGroup.add(rightArm.shoulder);

  // Dynamic held present inside his throwing hand (shown during wind-up, released at peak of arc!)
  const heldGiftGroup = new THREE.Group();
  const heldBoxMat = playmobilPlastic(0xd62828);
  const heldRibMat = playmobilPlastic(0xf6d478, { metalness: 0.35 });
  const hBox = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.1, 0.11), heldBoxMat);
  const hR1 = new THREE.Mesh(new THREE.BoxGeometry(0.116, 0.104, 0.024), heldRibMat);
  const hR2 = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.104, 0.116), heldRibMat);
  heldGiftGroup.add(hBox, hR1, hR2);
  heldGiftGroup.position.set(0, -0.02, 0.045);
  heldGiftGroup.visible = false;
  rightArm.handAnchor.add(heldGiftGroup);

  // --- Smooth Playmobil Head with Friend #9's Stylized Portrait + Pointed Elf Ears + Elf Hat! ---
  const headGroup = new THREE.Group();
  headGroup.position.y = 0.54;
  torsoGroup.add(headGroup);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.052, 0.08, 16), skinMat);
  neck.position.y = -0.145;
  headGroup.add(neck);

  const headTex = createHeadFaceTexture('./faces/toy-face-9.jpg', friend.skinTone);
  const headMat = new THREE.MeshPhysicalMaterial({
    map: headTex,
    emissiveMap: headTex,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.36,
    roughness: 0.22,
    metalness: 0.01,
    clearcoat: 0.65,
    clearcoatRoughness: 0.14
  });

  const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.16, 36, 28), headMat);
  headMesh.scale.set(0.96, 1.04, 0.98);
  headMesh.rotation.y = -Math.PI / 2;
  headMesh.castShadow = true;
  headGroup.add(headMesh);

  // Adorable pointed Playmobil Elf Ears peeking out on both sides!
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.11, 10), skinMat);
    ear.position.set(side * 0.168, 0.015, -0.01);
    ear.rotation.z = side * -1.25;
    ear.rotation.y = side * -0.18;
    headGroup.add(ear);
  }

  // Jaunty Playmobil Pointed Christmas Elf Hat with Red Brim & Golden Jingle Bell!
  const hatGroup = new THREE.Group();
  hatGroup.position.set(0, 0.115, -0.008);
  hatGroup.rotation.x = -0.16;
  hatGroup.rotation.z = -0.14;
  headGroup.add(hatGroup);

  const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.156, 0.032, 12, 28), elfRed);
  hatBrim.rotation.x = Math.PI / 2;
  hatGroup.add(hatBrim);

  const hatBase = new THREE.Mesh(new THREE.ConeGeometry(0.154, 0.26, 24), elfGreen);
  hatBase.position.y = 0.13;
  hatBase.castShadow = true;
  hatGroup.add(hatBase);

  const hatTip = new THREE.Mesh(new THREE.ConeGeometry(0.056, 0.16, 16), elfGreen);
  hatTip.position.set(0.06, 0.255, -0.045);
  hatTip.rotation.z = -0.95;
  hatTip.rotation.x = -0.35;
  hatGroup.add(hatTip);

  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.036, 14, 12), goldMat);
  bell.position.set(0.125, 0.275, -0.07);
  hatGroup.add(bell);

  // Subtle glow aura ring around elf when selected in Face Finder
  const glowRing = new THREE.Mesh(
    new THREE.RingGeometry(0.24, 0.31, 32),
    new THREE.MeshBasicMaterial({
      color: 0xf6d47d,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.0
    })
  );
  glowRing.rotation.x = -Math.PI / 2;
  glowRing.position.y = 0.01;
  root.add(glowRing);

  root.userData.glowRing = glowRing;
  root.userData.headGroup = headGroup;
  root.userData.torsoGroup = torsoGroup;
  root.userData.leftArm = leftArm;
  root.userData.rightArm = rightArm;
  root.userData.throwHandAnchor = rightArm.handAnchor;
  root.userData.heldGiftGroup = heldGiftGroup;
  root.userData.heldBoxMat = heldBoxMat;
  root.userData.heldRibMat = heldRibMat;

  return root;
}
