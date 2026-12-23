import { FRIENDS } from './data/friends.js';
import { SnowGlobeScene } from './three/snowGlobeScene.js';
import { ChristmasAudioEngine } from './audio/christmasAudio.js';
import { createCrescentMoonDataUrl } from './three/textures.js';

const canvas = document.getElementById('globeCanvas');
const musicSwitch = document.getElementById('musicSwitch');
const musicLabel = document.getElementById('musicLabel');
const rosterEl = document.getElementById('friendRoster');
const sceneCaption = document.getElementById('sceneCaption');

// --- Famous Christmas Classics Audio (Off by default with toggle switch) ---
const audio = new ChristmasAudioEngine((trackTitle, isPlaying) => {
  musicSwitch.checked = isPlaying;
  musicSwitch.setAttribute('aria-checked', String(isPlaying));
  musicLabel.textContent = isPlaying ? `🎵 ${trackTitle}` : 'Música';
});

musicSwitch.addEventListener('change', () => {
  audio.toggle();
});

// --- Progressive-Enhancement Fallbacks for Native Modal Dialogs (<dialog>) ---
let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

async function closeDialogSmoothly(dialog) {
  if (!dialog || !dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 1200))
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }
  dialog.close();
}

function setupModalDialog({ dialogId, openBtnId, closeBtnId, onOpen }) {
  const dialog = document.getElementById(dialogId);
  const openBtn = document.getElementById(openBtnId);
  const closeBtn = document.getElementById(closeBtnId);
  if (!dialog) return;

  if (onOpen) {
    openBtn?.addEventListener('click', () => onOpen());
  }

  // Fallback for browsers without Invoker Commands (command / commandfor)
  if (!('commandForElement' in HTMLButtonElement.prototype)) {
    openBtn?.addEventListener('click', () => {
      if (!dialog.open) dialog.showModal();
    });
    closeBtn?.addEventListener('click', () => closeDialogSmoothly(dialog));
  } else if (!supportsTopLayerExit()) {
    closeBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      closeDialogSmoothly(dialog);
    });
  }

  // Animate Esc / cancel exit when browser lacks overlay + discrete display transition
  if (!supportsTopLayerExit()) {
    dialog.addEventListener('cancel', (e) => {
      e.preventDefault();
      closeDialogSmoothly(dialog);
    });
  }

  // Fallback for browsers without <dialog closedby="any"> (e.g. Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutside(e);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e)) closeDialogSmoothly(dialog);
    });
  }
}

setupModalDialog({
  dialogId: 'helpModal',
  openBtnId: 'helpBtn',
  closeBtnId: 'helpModalClose'
});

setupModalDialog({
  dialogId: 'postcardModal',
  openBtnId: 'titleCardBtn',
  closeBtnId: 'postcardClose',
  onOpen: () => audio.playSelectChime()
});

// --- Modern 3D Snow Globe (Double-Click/Tap Globe to Shake · Click Moon to Reset) ---
const globe = new SnowGlobeScene(canvas, {
  onShakeTriggered(isUserGesture) {
    if (isUserGesture) {
      audio.playSleighBells();
    }
  }
});

// --- Crescent Moon Reset Button (always visible beside title; resets globe to initial view) ---
const moonResetBtn = document.getElementById('moonResetBtn');
const moonResetImg = document.getElementById('moonResetImg');
if (moonResetImg) {
  moonResetImg.src = createCrescentMoonDataUrl();
}
moonResetBtn?.addEventListener('click', () => {
  globe.resetCamera();
  updateFinderState(null);
  audio.playSelectChime();
});

// --- Bottom 9-Face Toggle Figure Finder ---
function updateFinderState(activeFriend) {
  const activeId = activeFriend ? activeFriend.id : null;
  rosterEl.querySelectorAll('.roster-pill').forEach((el) => {
    const isMatch = Number(el.dataset.friendId) === activeId;
    el.classList.toggle('active', isMatch);
    el.setAttribute('aria-pressed', String(isMatch));
  });

  if (activeFriend) {
    sceneCaption.textContent = `${activeFriend.name} · ${activeFriend.sceneLabel}`;
    sceneCaption.classList.remove('hidden');
  } else {
    sceneCaption.classList.add('hidden');
  }
}

for (const friend of FRIENDS) {
  const pill = document.createElement('button');
  pill.className = 'roster-pill';
  pill.dataset.friendId = friend.id;
  pill.setAttribute('aria-label', `Encontrar ${friend.name}`);
  pill.setAttribute('aria-pressed', 'false');
  pill.title = `${friend.name} — ${friend.sceneLabel}`;
  pill.innerHTML = `<img src="./faces/toy-face-${friend.id}.jpg" alt="${friend.name}" />`;
  pill.addEventListener('click', () => {
    const selected = globe.toggleFriendFocus(friend.id);
    if (selected) audio.playSelectChime();
    updateFinderState(selected);
  });
  rosterEl.appendChild(pill);
}

// --- Mobile Physical Shake Support (Android + iOS Safari Permission) ---
let lastAccelShake = 0;
let motionBound = false;
function bindDeviceMotionShake() {
  if (motionBound) return;
  motionBound = true;
  window.addEventListener('devicemotion', (event) => {
    const acc = event.accelerationIncludingGravity || event.acceleration;
    if (!acc) return;
    const mag = Math.sqrt((acc.x || 0) ** 2 + (acc.y || 0) ** 2 + (acc.z || 0) ** 2);
    const now = performance.now();
    if (mag > 22 && now - lastAccelShake > 1100) {
      lastAccelShake = now;
      globe.shake(1.3, true);
    }
  });
}

if (typeof DeviceMotionEvent !== 'undefined') {
  if (typeof DeviceMotionEvent.requestPermission === 'function') {
    const requestMotionOnce = () => {
      DeviceMotionEvent.requestPermission()
        .then((state) => {
          if (state === 'granted') bindDeviceMotionShake();
        })
        .catch(() => {});
    };
    canvas.addEventListener('pointerdown', requestMotionOnce, { once: true, passive: true });
  } else {
    bindDeviceMotionShake();
  }
}

// Gentle silent snowfall swirl on initial load
setTimeout(() => {
  globe.shake(0.55, false);
}, 700);
