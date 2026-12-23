import { FRIENDS } from './data/friends.js';
import { SnowGlobeScene } from './three/snowGlobeScene.js';
import { ChristmasAudioEngine } from './audio/christmasAudio.js';

const canvas = document.getElementById('globeCanvas');
const musicSwitch = document.getElementById('musicSwitch');
const musicLabel = document.getElementById('musicLabel');
const rosterEl = document.getElementById('friendRoster');
const sceneCaption = document.getElementById('sceneCaption');

// --- Famous Christmas Classics Audio (On/Off Toggle Switch) ---
const audio = new ChristmasAudioEngine((trackTitle, isPlaying) => {
  musicSwitch.checked = isPlaying;
  musicSwitch.setAttribute('aria-checked', String(isPlaying));
  musicLabel.textContent = isPlaying ? `🎵 ${trackTitle}` : 'Music';
});

musicSwitch.addEventListener('change', () => {
  audio.toggle();
});

// --- Modern 3D Snow Globe (Click/Tap Globe to Shake) ---
const globe = new SnowGlobeScene(canvas, {
  onShakeTriggered(isUserGesture) {
    if (isUserGesture) {
      audio.playSleighBells();
    }
  }
});

// --- Bottom 8-Face Toggle Figure Finder ---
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
  pill.setAttribute('aria-label', `Find ${friend.name}`);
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

// --- Silent Mobile Physical Shake Support ---
let lastAccelShake = 0;
if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission !== 'function') {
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

// Gentle silent snowfall swirl on initial load
setTimeout(() => {
  globe.shake(0.55, false);
}, 700);
