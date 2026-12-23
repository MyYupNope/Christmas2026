// Famous Christmas Classics Holiday Music Engine + Custom MP3 Jukebox + Sleigh Bells

const NOTE_FREQ = {
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, Fs5: 739.99, G5: 783.99, A5: 880.0, B5: 987.77,
  C6: 1046.5
};

// 4 Famous Christmas Classics (melody + warm harmony bass note + beats)
export const CLASSIC_TRACKS = [
  {
    id: 'jingle-bells',
    title: 'Jingle Bells',
    bpm: 136,
    notes: [
      ['E5', 'C4', 1], ['E5', null, 1], ['E5', 'G4', 2],
      ['E5', 'C4', 1], ['E5', null, 1], ['E5', 'G4', 2],
      ['E5', 'C4', 1], ['G5', null, 1], ['C5', 'E4', 1.5], ['D5', null, 0.5],
      ['E5', 'C4', 4],
      ['F5', 'F4', 1], ['F5', null, 1], ['F5', 'A4', 1.5], ['F5', null, 0.5],
      ['F5', 'C4', 1], ['E5', null, 1], ['E5', 'G4', 1], ['E5', null, 0.5], ['E5', null, 0.5],
      ['E5', 'D4', 1], ['D5', null, 1], ['D5', 'G4', 1], ['E5', null, 1],
      ['D5', 'G4', 2], ['G5', 'B4', 2],
      ['E5', 'C4', 1], ['E5', null, 1], ['E5', 'G4', 2],
      ['E5', 'C4', 1], ['E5', null, 1], ['E5', 'G4', 2],
      ['E5', 'C4', 1], ['G5', null, 1], ['C5', 'E4', 1.5], ['D5', null, 0.5],
      ['E5', 'C4', 4],
      ['F5', 'F4', 1], ['F5', null, 1], ['F5', 'A4', 1.5], ['F5', null, 0.5],
      ['F5', 'C4', 1], ['E5', null, 1], ['E5', 'G4', 1], ['E5', null, 0.5], ['E5', null, 0.5],
      ['G5', 'G4', 1], ['G5', null, 1], ['F5', 'B4', 1], ['D5', null, 1],
      ['C5', 'C4', 4]
    ]
  },
  {
    id: 'merry-christmas',
    title: 'We Wish You a Merry Christmas',
    bpm: 132,
    notes: [
      ['G4', 'G4', 1],
      ['C5', 'C4', 1], ['C5', null, 0.5], ['D5', null, 0.5], ['C5', null, 0.5], ['B4', null, 0.5],
      ['A4', 'F4', 1], ['A4', null, 1], ['A4', null, 1],
      ['D5', 'D4', 1], ['D5', null, 0.5], ['E5', null, 0.5], ['D5', null, 0.5], ['C5', null, 0.5],
      ['B4', 'G4', 1], ['G4', null, 1], ['G4', null, 1],
      ['E5', 'E4', 1], ['E5', null, 0.5], ['F5', null, 0.5], ['E5', null, 0.5], ['D5', null, 0.5],
      ['C5', 'A4', 1], ['A4', null, 1], ['G4', null, 0.5], ['G4', null, 0.5],
      ['A4', 'F4', 1], ['D5', 'G4', 1], ['B4', 'G4', 1],
      ['C5', 'C4', 3]
    ]
  },
  {
    id: 'deck-the-halls',
    title: 'Deck the Halls',
    bpm: 128,
    notes: [
      ['G5', 'C4', 1.5], ['F5', null, 0.5], ['E5', 'E4', 1], ['D5', null, 1],
      ['C5', 'C4', 1], ['D5', 'G4', 1], ['E5', 'C4', 1], ['C5', null, 1],
      ['D5', 'G4', 0.5], ['E5', null, 0.5], ['F5', 'F4', 0.5], ['D5', null, 0.5], ['E5', 'C4', 1.5], ['D5', null, 0.5],
      ['C5', 'G4', 1], ['B4', null, 1], ['C5', 'C4', 2],
      ['G5', 'C4', 1.5], ['F5', null, 0.5], ['E5', 'E4', 1], ['D5', null, 1],
      ['C5', 'C4', 1], ['D5', 'G4', 1], ['E5', 'C4', 1], ['C5', null, 1],
      ['D5', 'G4', 0.5], ['E5', null, 0.5], ['F5', 'F4', 0.5], ['D5', null, 0.5], ['E5', 'C4', 1.5], ['D5', null, 0.5],
      ['C5', 'G4', 1], ['B4', null, 1], ['C5', 'C4', 2]
    ]
  },
  {
    id: 'silent-night',
    title: 'Silent Night (Noite Feliz)',
    bpm: 84,
    notes: [
      ['G4', 'C4', 1.5], ['A4', null, 0.5], ['G4', null, 1], ['E4', 'C4', 3],
      ['G4', 'C4', 1.5], ['A4', null, 0.5], ['G4', null, 1], ['E4', 'C4', 3],
      ['D5', 'G4', 2], ['D5', null, 1], ['B4', 'G4', 3],
      ['C5', 'C4', 2], ['C5', null, 1], ['G4', 'C4', 3],
      ['A4', 'F4', 2], ['A4', null, 1], ['C5', 'F4', 1.5], ['B4', null, 0.5], ['A4', null, 1],
      ['G4', 'C4', 1.5], ['A4', null, 0.5], ['G4', null, 1], ['E4', 'C4', 3],
      ['D5', 'G4', 2], ['D5', null, 1], ['F5', 'G4', 1.5], ['D5', null, 0.5], ['B4', null, 1],
      ['C5', 'C4', 3], ['E5', 'C4', 3],
      ['C5', 'G4', 1.5], ['G4', null, 0.5], ['E4', null, 1], ['G4', 'G4', 1.5], ['F4', null, 0.5], ['D4', null, 1],
      ['C4', 'C4', 4]
    ]
  }
];

export class ChristmasAudioEngine {
  constructor(onTrackChange) {
    this.ctx = null;
    this.masterGain = null;
    this.playing = false;
    this.trackIndex = 0;
    this.noteIndex = 0;
    this.timer = null;
    this.customAudio = null;
    this.customName = null;
    this.onTrackChange = onTrackChange || (() => {});
  }

  ensureContext() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.65;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  getCurrentTrackLabel() {
    if (this.customAudio && this.customName) {
      return this.customName;
    }
    return CLASSIC_TRACKS[this.trackIndex].title;
  }

  playTone(freq, duration, volume = 0.12, type = 'sine', delay = 0) {
    if (!freq) return;
    try {
      this.ensureContext();
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      const g2 = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      // Gentle bell shimmer harmonic
      overtone.type = 'sine';
      overtone.frequency.setValueAtTime(freq * 2, now);

      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(volume, now + 0.018);
      g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      g2.gain.setValueAtTime(0.0001, now);
      g2.gain.exponentialRampToValueAtTime(volume * 0.25, now + 0.015);
      g2.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.55);

      osc.connect(g);
      overtone.connect(g2);
      g.connect(this.masterGain);
      g2.connect(this.masterGain);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + duration + 0.04);
      overtone.stop(now + duration + 0.04);
    } catch (_) {}
  }

  playSleighBells() {
    const bells = [1568, 1975, 2349, 2637, 2093, 2793, 3136];
    bells.forEach((f, idx) => {
      this.playTone(f, 0.22, 0.045, 'sine', idx * 0.055);
    });
  }

  playSelectChime() {
    this.playTone(1046.5, 0.26, 0.07, 'triangle', 0);
    this.playTone(1318.5, 0.32, 0.06, 'sine', 0.07);
  }

  playToastClink() {
    this.playTone(2217, 0.42, 0.07, 'sine', 0);
    this.playTone(2637, 0.48, 0.06, 'sine', 0.05);
    this.playTone(1760, 0.36, 0.045, 'triangle', 0.14);
  }

  loadCustomFile(file) {
    if (!file) return;
    if (this.customAudio) {
      this.customAudio.pause();
      URL.revokeObjectURL(this.customAudio.src);
    }
    const url = URL.createObjectURL(file);
    const audio = new Audio(url);
    audio.loop = true;
    audio.volume = 0.72;
    this.customAudio = audio;
    this.customName = file.name.replace(/\.[^.]+$/, '');
    this.stopSynthLoop();
    this.playing = true;
    audio.play().catch(() => {});
    this.onTrackChange(this.getCurrentTrackLabel(), true);
  }

  clearCustomAudio() {
    if (this.customAudio) {
      this.customAudio.pause();
      URL.revokeObjectURL(this.customAudio.src);
      this.customAudio = null;
      this.customName = null;
    }
  }

  stopSynthLoop() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  scheduleNextNote() {
    if (!this.playing || this.customAudio) return;
    const track = CLASSIC_TRACKS[this.trackIndex];
    const [melodyNote, bassNote, beats] = track.notes[this.noteIndex];
    const beatMs = (60 / track.bpm) * 1000;
    const durSec = (beats * beatMs) / 1000;

    if (melodyNote && NOTE_FREQ[melodyNote]) {
      this.playTone(NOTE_FREQ[melodyNote], Math.max(0.28, durSec * 1.15), 0.11, 'triangle', 0);
    }
    if (bassNote && NOTE_FREQ[bassNote]) {
      this.playTone(NOTE_FREQ[bassNote] * 0.5, Math.max(0.5, durSec * 1.45), 0.065, 'sine', 0);
    }

    this.noteIndex++;
    if (this.noteIndex >= track.notes.length) {
      this.noteIndex = 0;
      this.trackIndex = (this.trackIndex + 1) % CLASSIC_TRACKS.length;
      this.onTrackChange(this.getCurrentTrackLabel(), true);
    }

    this.timer = setTimeout(() => this.scheduleNextNote(), beats * beatMs);
  }

  toggle() {
    if (this.playing) {
      this.playing = false;
      this.stopSynthLoop();
      if (this.customAudio) this.customAudio.pause();
      this.onTrackChange(this.getCurrentTrackLabel(), false);
      return false;
    }
    this.ensureContext();
    this.playing = true;
    if (this.customAudio) {
      this.customAudio.play().catch(() => {});
    } else {
      this.scheduleNextNote();
    }
    this.onTrackChange(this.getCurrentTrackLabel(), true);
    return true;
  }

  nextTrack() {
    this.clearCustomAudio();
    this.stopSynthLoop();
    this.trackIndex = (this.trackIndex + 1) % CLASSIC_TRACKS.length;
    this.noteIndex = 0;
    if (!this.playing) {
      this.ensureContext();
      this.playing = true;
    }
    this.scheduleNextNote();
    this.onTrackChange(this.getCurrentTrackLabel(), true);
  }
}
