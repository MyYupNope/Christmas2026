// Polyphonic Holiday Music Engine — Celesta, Harp Arpeggios, Warm Strings, Bass, Hall Reverb & Sleigh Bells

const NOTE_FREQ = {
  C2: 65.41, D2: 73.42, E2: 82.41, F2: 87.31, Fs2: 92.50, G2: 98.00, Gs2: 103.83, A2: 110.00, Bb2: 116.54, B2: 123.47,
  C3: 130.81, Cs3: 138.59, D3: 146.83, Eb3: 155.56, E3: 164.81, F3: 174.61, Fs3: 185.00, G3: 196.00, Gs3: 207.65, A3: 220.00, Bb3: 233.08, B3: 246.94,
  C4: 261.63, Cs4: 277.18, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.00, Gs4: 415.30, A4: 440.00, Bb4: 466.16, B4: 493.88,
  C5: 523.25, Cs5: 554.37, D5: 587.33, Eb5: 622.25, E5: 659.25, F5: 698.46, Fs5: 739.99, G5: 783.99, Gs5: 830.61, A5: 880.00, Bb5: 932.33, B5: 987.77,
  C6: 1046.50, D6: 1174.66, E6: 1318.51, F6: 1396.91, G6: 1567.98
};

/**
 * Full 4-part polyphonic holiday arrangements:
 * - melody:  [beat, note, durationBeats, velocity?]
 * - harmony: [beat, note, durationBeats, velocity?] (counter-melody & duet thirds/sixths)
 * - chords:  [beat, [notes...], durationBeats, style: 'arp'|'waltz'|'pad']
 * - bass:    [beat, note, durationBeats]
 */
export const CLASSIC_TRACKS = [
  {
    id: 'jingle-bells',
    title: 'Jingle Bells',
    bpm: 132,
    meter: 4,
    totalBeats: 64,
    sleighGroove: 'bouncy',
    melody: [
      // Bars 1-4
      [0, 'E5', 1], [1, 'E5', 1], [2, 'E5', 2],
      [4, 'E5', 1], [5, 'E5', 1], [6, 'E5', 2],
      [8, 'E5', 1], [9, 'G5', 1], [10, 'C5', 1.5], [11.5, 'D5', 0.5],
      [12, 'E5', 4],
      // Bars 5-8
      [16, 'F5', 1], [17, 'F5', 1], [18, 'F5', 1.5], [19.5, 'F5', 0.5],
      [20, 'F5', 1], [21, 'E5', 1], [22, 'E5', 1], [23, 'E5', 0.5], [23.5, 'E5', 0.5],
      [24, 'E5', 1], [25, 'D5', 1], [26, 'D5', 1], [27, 'E5', 1],
      [28, 'D5', 2], [30, 'G5', 2],
      // Bars 9-12
      [32, 'E5', 1], [33, 'E5', 1], [34, 'E5', 2],
      [36, 'E5', 1], [37, 'E5', 1], [38, 'E5', 2],
      [40, 'E5', 1], [41, 'G5', 1], [42, 'C5', 1.5], [43.5, 'D5', 0.5],
      [44, 'E5', 4],
      // Bars 13-16
      [48, 'F5', 1], [49, 'F5', 1], [50, 'F5', 1.5], [51.5, 'F5', 0.5],
      [52, 'F5', 1], [53, 'E5', 1], [54, 'E5', 1], [55, 'E5', 0.5], [55.5, 'E5', 0.5],
      [56, 'G5', 1], [57, 'G5', 1], [58, 'F5', 1], [59, 'D5', 1],
      [60, 'C5', 4]
    ],
    harmony: [
      [0, 'C5', 1], [1, 'C5', 1], [2, 'C5', 2],
      [4, 'G4', 1], [5, 'C5', 1], [6, 'C5', 2],
      [8, 'C5', 1], [9, 'E5', 1], [10, 'G4', 1.5], [11.5, 'B4', 0.5],
      [12, 'C5', 2], [14, 'G4', 1], [15, 'C5', 1],

      [16, 'A4', 1], [17, 'C5', 1], [18, 'A4', 1.5], [19.5, 'A4', 0.5],
      [20, 'A4', 1], [21, 'G4', 1], [22, 'G4', 1], [23, 'G4', 0.5], [23.5, 'G4', 0.5],
      [24, 'C5', 1], [25, 'A4', 1], [26, 'Fs4', 1], [27, 'A4', 1],
      [28, 'B4', 2], [30, 'D5', 2],

      [32, 'C5', 1], [33, 'C5', 1], [34, 'C5', 2],
      [36, 'G4', 1], [37, 'C5', 1], [38, 'C5', 2],
      [40, 'C5', 1], [41, 'E5', 1], [42, 'G4', 1.5], [43.5, 'B4', 0.5],
      [44, 'C5', 2], [46, 'E5', 1], [47, 'G5', 1],

      [48, 'A4', 1], [49, 'C5', 1], [50, 'A4', 1.5], [51.5, 'A4', 0.5],
      [52, 'A4', 1], [53, 'G4', 1], [54, 'G4', 1], [55, 'G4', 0.5], [55.5, 'G4', 0.5],
      [56, 'B4', 1], [57, 'D5', 1], [58, 'B4', 1], [59, 'G4', 1],
      [60, 'E4', 2], [62, 'G4', 2]
    ],
    chords: [
      [0, ['C4', 'E4', 'G4'], 4, 'arp'],
      [4, ['C4', 'E4', 'G4', 'B4'], 4, 'arp'],
      [8, ['C4', 'E4', 'G4'], 4, 'arp'],
      [12, ['C4', 'E4', 'G4', 'C5'], 4, 'arp'],
      [16, ['F4', 'A4', 'C5'], 4, 'arp'],
      [20, ['E4', 'G4', 'C5'], 4, 'arp'],
      [24, ['D4', 'Fs4', 'A4', 'C5'], 4, 'arp'],
      [28, ['D4', 'F4', 'G4', 'B4'], 4, 'arp'],
      [32, ['C4', 'E4', 'G4'], 4, 'arp'],
      [36, ['C4', 'E4', 'G4', 'B4'], 4, 'arp'],
      [40, ['C4', 'E4', 'G4'], 4, 'arp'],
      [44, ['C4', 'E4', 'G4', 'C5'], 4, 'arp'],
      [48, ['F4', 'A4', 'C5'], 4, 'arp'],
      [52, ['E4', 'G4', 'C5'], 4, 'arp'],
      [56, ['D4', 'F4', 'G4', 'B4'], 4, 'arp'],
      [60, ['C4', 'E4', 'G4', 'C5'], 4, 'pad']
    ],
    bass: [
      [0, 'C3', 2], [2, 'G2', 2], [4, 'C3', 2], [6, 'G2', 2],
      [8, 'C3', 2], [10, 'E3', 2], [12, 'C3', 2], [14, 'G2', 2],
      [16, 'F2', 2], [18, 'C3', 2], [20, 'E2', 2], [22, 'G2', 2],
      [24, 'D3', 2], [26, 'A2', 2], [28, 'G2', 2], [30, 'B2', 2],
      [32, 'C3', 2], [34, 'G2', 2], [36, 'C3', 2], [38, 'E3', 2],
      [40, 'C3', 2], [42, 'E3', 2], [44, 'C3', 2], [46, 'G2', 2],
      [48, 'F2', 2], [50, 'A2', 2], [52, 'C3', 2], [54, 'G2', 2],
      [56, 'G2', 2], [58, 'B2', 2], [60, 'C3', 2], [62, 'C2', 2]
    ]
  },
  {
    id: 'merry-christmas',
    title: 'We Wish You a Merry Christmas',
    bpm: 126,
    meter: 3,
    totalBeats: 48,
    sleighGroove: 'waltz',
    melody: [
      // Section A (24 beats)
      [0, 'G4', 1],
      [1, 'C5', 1], [2, 'C5', 0.5], [2.5, 'D5', 0.5], [3, 'C5', 0.5], [3.5, 'B4', 0.5],
      [4, 'A4', 1], [5, 'A4', 1], [6, 'A4', 1],
      [7, 'D5', 1], [8, 'D5', 0.5], [8.5, 'E5', 0.5], [9, 'D5', 0.5], [9.5, 'C5', 0.5],
      [10, 'B4', 1], [11, 'G4', 1], [12, 'G4', 1],
      [13, 'E5', 1], [14, 'E5', 0.5], [14.5, 'F5', 0.5], [15, 'E5', 0.5], [15.5, 'D5', 0.5],
      [16, 'C5', 1], [17, 'A4', 1], [18, 'G4', 0.5], [18.5, 'G4', 0.5],
      [19, 'A4', 1], [20, 'D5', 1], [21, 'B4', 1],
      [22, 'C5', 2],
      // Section B — Good tidings we bring (24 beats)
      [24, 'G4', 1],
      [25, 'C5', 1], [26, 'C5', 1], [27, 'C5', 1],
      [28, 'B4', 2], [30, 'B4', 1],
      [31, 'C5', 1], [32, 'B4', 1], [33, 'A4', 1],
      [34, 'G4', 2], [36, 'D5', 1],
      [37, 'E5', 1], [38, 'D5', 1], [39, 'C5', 1],
      [40, 'G5', 1], [41, 'G4', 1], [42, 'G4', 0.5], [42.5, 'G4', 0.5],
      [43, 'A4', 1], [44, 'D5', 1], [45, 'B4', 1],
      [46, 'C5', 2]
    ],
    harmony: [
      [1, 'E4', 1], [2, 'G4', 1], [3, 'G4', 1],
      [4, 'F4', 1], [5, 'F4', 1], [6, 'F4', 1],
      [7, 'Fs4', 1], [8, 'A4', 1], [9, 'A4', 1],
      [10, 'G4', 1], [11, 'D4', 1], [12, 'D4', 1],
      [13, 'Gs4', 1], [14, 'B4', 1], [15, 'B4', 1],
      [16, 'A4', 1], [17, 'E4', 1], [18, 'E4', 1],
      [19, 'F4', 1], [20, 'F4', 1], [21, 'G4', 1],
      [22, 'E4', 2],

      [25, 'E4', 1], [26, 'G4', 1], [27, 'E4', 1],
      [28, 'G4', 2], [30, 'G4', 1],
      [31, 'A4', 1], [32, 'G4', 1], [33, 'Fs4', 1],
      [34, 'D4', 2], [36, 'B4', 1],
      [37, 'C5', 1], [38, 'B4', 1], [39, 'A4', 1],
      [40, 'B4', 1], [41, 'D4', 1], [42, 'E4', 1],
      [43, 'F4', 1], [44, 'F4', 1], [45, 'G4', 1],
      [46, 'E4', 2]
    ],
    chords: [
      [1, ['C4', 'E4', 'G4'], 3, 'waltz'],
      [4, ['F4', 'A4', 'C5'], 3, 'waltz'],
      [7, ['D4', 'Fs4', 'A4', 'C5'], 3, 'waltz'],
      [10, ['D4', 'G4', 'B4'], 3, 'waltz'],
      [13, ['E4', 'Gs4', 'B4', 'D5'], 3, 'waltz'],
      [16, ['C4', 'E4', 'A4'], 3, 'waltz'],
      [19, ['F4', 'A4', 'C5'], 1, 'waltz'],
      [20, ['D4', 'F4', 'G4', 'B4'], 2, 'waltz'],
      [22, ['C4', 'E4', 'G4', 'C5'], 3, 'pad'],

      [25, ['C4', 'E4', 'G4'], 3, 'waltz'],
      [28, ['D4', 'G4', 'B4'], 3, 'waltz'],
      [31, ['C4', 'E4', 'A4'], 2, 'waltz'],
      [33, ['D4', 'Fs4', 'A4'], 1, 'waltz'],
      [34, ['D4', 'G4', 'B4'], 3, 'waltz'],
      [37, ['C4', 'E4', 'G4'], 3, 'waltz'],
      [40, ['D4', 'G4', 'B4'], 3, 'waltz'],
      [43, ['F4', 'A4', 'C5'], 1, 'waltz'],
      [44, ['D4', 'F4', 'G4', 'B4'], 2, 'waltz'],
      [46, ['C4', 'E4', 'G4', 'C5'], 2, 'pad']
    ],
    bass: [
      [0, 'G2', 1], [1, 'C3', 3], [4, 'F2', 3], [7, 'D3', 3], [10, 'G2', 3],
      [13, 'E2', 3], [16, 'A2', 3], [19, 'F2', 1], [20, 'G2', 2], [22, 'C3', 2],
      [24, 'G2', 1], [25, 'C3', 3], [28, 'G2', 3], [31, 'A2', 2], [33, 'D3', 1],
      [34, 'G2', 3], [37, 'C3', 3], [40, 'G2', 3], [43, 'F2', 1], [44, 'G2', 2], [46, 'C3', 2]
    ]
  },
  {
    id: 'deck-the-halls',
    title: 'Deck the Halls',
    bpm: 124,
    meter: 4,
    totalBeats: 64,
    sleighGroove: 'bouncy',
    melody: [
      // A (bars 1-4)
      [0, 'G5', 1.5], [1.5, 'F5', 0.5], [2, 'E5', 1], [3, 'D5', 1],
      [4, 'C5', 1], [5, 'D5', 1], [6, 'E5', 1], [7, 'C5', 1],
      [8, 'D5', 0.5], [8.5, 'E5', 0.5], [9, 'F5', 0.5], [9.5, 'D5', 0.5], [10, 'E5', 1.5], [11.5, 'D5', 0.5],
      [12, 'C5', 1], [13, 'B4', 1], [14, 'C5', 2],
      // A (bars 5-8)
      [16, 'G5', 1.5], [17.5, 'F5', 0.5], [18, 'E5', 1], [19, 'D5', 1],
      [20, 'C5', 1], [21, 'D5', 1], [22, 'E5', 1], [23, 'C5', 1],
      [24, 'D5', 0.5], [24.5, 'E5', 0.5], [25, 'F5', 0.5], [25.5, 'D5', 0.5], [26, 'E5', 1.5], [27.5, 'D5', 0.5],
      [28, 'C5', 1], [29, 'B4', 1], [30, 'C5', 2],
      // B — Don we now our gay apparel (bars 9-12)
      [32, 'D5', 1.5], [33.5, 'E5', 0.5], [34, 'F5', 1], [35, 'D5', 1],
      [36, 'E5', 1.5], [37.5, 'F5', 0.5], [38, 'G5', 1], [39, 'D5', 1],
      [40, 'E5', 0.5], [40.5, 'Fs5', 0.5], [41, 'G5', 1], [42, 'A5', 0.5], [42.5, 'B5', 0.5], [43, 'C6', 1],
      [44, 'B5', 1], [45, 'A5', 1], [46, 'G5', 2],
      // A' — Troll the ancient Yuletide carol (bars 13-16)
      [48, 'G5', 1.5], [49.5, 'F5', 0.5], [50, 'E5', 1], [51, 'D5', 1],
      [52, 'C5', 1], [53, 'D5', 1], [54, 'E5', 1], [55, 'C5', 1],
      [56, 'A5', 0.5], [56.5, 'A5', 0.5], [57, 'A5', 0.5], [57.5, 'A5', 0.5], [58, 'G5', 1.5], [59.5, 'F5', 0.5],
      [60, 'E5', 1], [61, 'D5', 1], [62, 'C5', 2]
    ],
    harmony: [
      [0, 'E5', 1.5], [1.5, 'D5', 0.5], [2, 'C5', 1], [3, 'B4', 1],
      [4, 'G4', 1], [5, 'B4', 1], [6, 'C5', 1], [7, 'G4', 1],
      [8, 'B4', 1], [9, 'D5', 1], [10, 'C5', 1.5], [11.5, 'B4', 0.5],
      [12, 'A4', 1], [13, 'G4', 1], [14, 'G4', 2],

      [16, 'E5', 1.5], [17.5, 'D5', 0.5], [18, 'C5', 1], [19, 'B4', 1],
      [20, 'G4', 1], [21, 'B4', 1], [22, 'C5', 1], [23, 'G4', 1],
      [24, 'B4', 1], [25, 'D5', 1], [26, 'C5', 1.5], [27.5, 'B4', 0.5],
      [28, 'A4', 1], [29, 'G4', 1], [30, 'E4', 2],

      [32, 'B4', 1.5], [33.5, 'C5', 0.5], [34, 'D5', 1], [35, 'B4', 1],
      [36, 'C5', 1.5], [37.5, 'D5', 0.5], [38, 'E5', 1], [39, 'B4', 1],
      [40, 'C5', 1], [41, 'B4', 1], [42, 'C5', 1], [43, 'E5', 1],
      [44, 'D5', 1], [45, 'C5', 1], [46, 'B4', 2],

      [48, 'E5', 1.5], [49.5, 'D5', 0.5], [50, 'C5', 1], [51, 'B4', 1],
      [52, 'G4', 1], [53, 'B4', 1], [54, 'C5', 1], [55, 'G4', 1],
      [56, 'C5', 1], [57, 'F5', 1], [58, 'E5', 1.5], [59.5, 'D5', 0.5],
      [60, 'C5', 1], [61, 'B4', 1], [62, 'G4', 2]
    ],
    chords: [
      [0, ['C4', 'E4', 'G4'], 2, 'arp'], [2, ['C4', 'E4', 'G4'], 2, 'arp'],
      [4, ['C4', 'E4', 'G4'], 2, 'arp'], [6, ['C4', 'E4', 'G4'], 2, 'arp'],
      [8, ['D4', 'F4', 'G4', 'B4'], 2, 'arp'], [10, ['C4', 'E4', 'G4'], 2, 'arp'],
      [12, ['F4', 'A4', 'C5'], 1, 'arp'], [13, ['D4', 'F4', 'G4', 'B4'], 1, 'arp'], [14, ['C4', 'E4', 'G4'], 2, 'arp'],

      [16, ['C4', 'E4', 'G4'], 4, 'arp'],
      [20, ['C4', 'E4', 'G4'], 4, 'arp'],
      [24, ['D4', 'F4', 'G4', 'B4'], 2, 'arp'], [26, ['C4', 'E4', 'G4'], 2, 'arp'],
      [28, ['F4', 'A4', 'C5'], 1, 'arp'], [29, ['D4', 'F4', 'G4', 'B4'], 1, 'arp'], [30, ['C4', 'E4', 'G4'], 2, 'arp'],

      [32, ['D4', 'F4', 'G4', 'B4'], 4, 'arp'],
      [36, ['C4', 'E4', 'G4'], 3, 'arp'], [39, ['D4', 'G4', 'B4'], 1, 'arp'],
      [40, ['C4', 'E4', 'A4'], 1, 'arp'], [41, ['D4', 'G4', 'B4'], 1, 'arp'], [42, ['D4', 'Fs4', 'A4', 'C5'], 2, 'arp'],
      [44, ['D4', 'G4', 'B4'], 1, 'arp'], [45, ['D4', 'Fs4', 'A4', 'C5'], 1, 'arp'], [46, ['D4', 'G4', 'B4'], 2, 'pad'],

      [48, ['C4', 'E4', 'G4'], 4, 'arp'],
      [52, ['C4', 'E4', 'G4'], 4, 'arp'],
      [56, ['F4', 'A4', 'C5'], 2, 'arp'], [58, ['C4', 'E4', 'G4'], 2, 'arp'],
      [60, ['C4', 'E4', 'G4'], 1, 'arp'], [61, ['D4', 'F4', 'G4', 'B4'], 1, 'arp'], [62, ['C4', 'E4', 'G4', 'C5'], 2, 'pad']
    ],
    bass: [
      [0, 'C3', 2], [2, 'E3', 2], [4, 'C3', 2], [6, 'G2', 2],
      [8, 'G2', 2], [10, 'C3', 2], [12, 'F2', 1], [13, 'G2', 1], [14, 'C3', 2],

      [16, 'C3', 2], [18, 'E3', 2], [20, 'C3', 2], [22, 'G2', 2],
      [24, 'G2', 2], [26, 'C3', 2], [28, 'F2', 1], [29, 'G2', 1], [30, 'C3', 2],

      [32, 'G2', 2], [34, 'B2', 2], [36, 'C3', 2], [38, 'G2', 2],
      [40, 'A2', 1], [41, 'B2', 1], [42, 'D3', 2], [44, 'G2', 1], [45, 'D3', 1], [46, 'G2', 2],

      [48, 'C3', 2], [50, 'E3', 2], [52, 'C3', 2], [54, 'E3', 2],
      [56, 'F2', 2], [58, 'E2', 2], [60, 'G2', 1], [61, 'G2', 1], [62, 'C3', 2]
    ]
  },
  {
    id: 'silent-night',
    title: 'Silent Night (Noite Feliz)',
    bpm: 78,
    meter: 3,
    totalBeats: 72,
    sleighGroove: 'none',
    melody: [
      // Bars 1-4
      [0, 'G4', 1.5], [1.5, 'A4', 0.5], [2, 'G4', 1], [3, 'E4', 3],
      [6, 'G4', 1.5], [7.5, 'A4', 0.5], [8, 'G4', 1], [9, 'E4', 3],
      // Bars 5-8
      [12, 'D5', 2], [14, 'D5', 1], [15, 'B4', 3],
      [18, 'C5', 2], [20, 'C5', 1], [21, 'G4', 3],
      // Bars 9-12
      [24, 'A4', 2], [26, 'A4', 1], [27, 'C5', 1.5], [28.5, 'B4', 0.5], [29, 'A4', 1],
      [30, 'G4', 1.5], [31.5, 'A4', 0.5], [32, 'G4', 1], [33, 'E4', 3],
      // Bars 13-16
      [36, 'A4', 2], [38, 'A4', 1], [39, 'C5', 1.5], [40.5, 'B4', 0.5], [41, 'A4', 1],
      [42, 'G4', 1.5], [43.5, 'A4', 0.5], [44, 'G4', 1], [45, 'E4', 3],
      // Bars 17-20
      [48, 'D5', 2], [50, 'D5', 1], [51, 'F5', 1.5], [52.5, 'D5', 0.5], [53, 'B4', 1],
      [54, 'C5', 3], [57, 'E5', 3],
      // Bars 21-24
      [60, 'C5', 1.5], [61.5, 'G4', 0.5], [62, 'E4', 1], [63, 'G4', 1.5], [64.5, 'F4', 0.5], [65, 'D4', 1],
      [66, 'C4', 5.5]
    ],
    harmony: [
      [0, 'E4', 1.5], [1.5, 'F4', 0.5], [2, 'E4', 1], [3, 'C4', 3],
      [6, 'E4', 1.5], [7.5, 'F4', 0.5], [8, 'E4', 1], [9, 'C4', 3],
      [12, 'B4', 2], [14, 'B4', 1], [15, 'G4', 3],
      [18, 'G4', 2], [20, 'G4', 1], [21, 'E4', 3],

      [24, 'F4', 2], [26, 'F4', 1], [27, 'A4', 1.5], [28.5, 'G4', 0.5], [29, 'F4', 1],
      [30, 'E4', 1.5], [31.5, 'F4', 0.5], [32, 'E4', 1], [33, 'C4', 3],

      [36, 'F4', 2], [38, 'F4', 1], [39, 'A4', 1.5], [40.5, 'G4', 0.5], [41, 'F4', 1],
      [42, 'E4', 1.5], [43.5, 'F4', 0.5], [44, 'E4', 1], [45, 'C4', 3],

      [48, 'B4', 2], [50, 'B4', 1], [51, 'D5', 1.5], [52.5, 'B4', 0.5], [53, 'G4', 1],
      [54, 'G4', 3], [57, 'C5', 3],

      [60, 'E4', 1.5], [61.5, 'E4', 0.5], [62, 'C4', 1], [63, 'D4', 1.5], [64.5, 'B3', 0.5], [65, 'B3', 1],
      [66, 'E4', 5.5]
    ],
    chords: [
      [0, ['C4', 'E4', 'G4', 'C5'], 6, 'pad'],
      [6, ['C4', 'E4', 'G4', 'C5'], 6, 'pad'],
      [12, ['D4', 'F4', 'G4', 'B4'], 6, 'pad'],
      [18, ['C4', 'E4', 'G4', 'C5'], 6, 'pad'],
      [24, ['F4', 'A4', 'C5'], 6, 'pad'],
      [30, ['C4', 'E4', 'G4'], 6, 'pad'],
      [36, ['F4', 'A4', 'C5'], 6, 'pad'],
      [42, ['C4', 'E4', 'G4'], 6, 'pad'],
      [48, ['D4', 'F4', 'G4', 'B4'], 6, 'pad'],
      [54, ['C4', 'E4', 'G4', 'C5'], 6, 'pad'],
      [60, ['C4', 'E4', 'G4'], 3, 'pad'],
      [63, ['D4', 'F4', 'G4', 'B4'], 3, 'pad'],
      [66, ['C4', 'E4', 'G4', 'C5'], 6, 'pad']
    ],
    bass: [
      [0, 'C3', 6], [6, 'C3', 6], [12, 'G2', 6], [18, 'C3', 6],
      [24, 'F2', 6], [30, 'C3', 6], [36, 'F2', 6], [42, 'C3', 6],
      [48, 'G2', 6], [54, 'C3', 3], [57, 'A2', 3], [60, 'G2', 3], [63, 'G2', 3], [66, 'C2', 6]
    ]
  }
];

/**
 * Generates a lush stereo velvet concert-hall impulse response procedurally (zero network requests!)
 */
function createHallImpulse(ctx, seconds = 2.2, decay = 2.6) {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * seconds);
  const impulse = ctx.createBuffer(2, length, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      const env = Math.pow(1 - t, decay);
      // Softly filtered noise tail for warm cathedral/music-box bloom
      const white = Math.random() * 2 - 1;
      lp = lp * 0.72 + white * 0.28;
      // Subtle early-reflection swell over first 25ms
      const pre = Math.min(1, i / (rate * 0.025));
      data[i] = lp * env * pre * 0.55;
    }
  }
  return impulse;
}

/**
 * Generates a short crisp noise buffer used for delicate rhythmic sleigh bell jingles
 */
function createSleighNoiseBuffer(ctx) {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * 0.14);
  const buffer = ctx.createBuffer(1, length, rate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    const env = Math.pow(1 - i / length, 2.2);
    data[i] = (Math.random() * 2 - 1) * env;
  }
  return buffer;
}

export class ChristmasAudioEngine {
  constructor(onTrackChange) {
    this.ctx = null;
    this.masterGain = null;
    this.musicBus = null;
    this.sfxBus = null;
    this.reverbSend = null;
    this.sleighNoiseBuffer = null;

    this.playing = false;
    this.trackIndex = 0;
    this.schedulerTimer = null;
    this.trackStartTime = 0;
    this.scheduledUpToBeat = -0.001;
    this.customAudio = null;
    this.customName = null;
    this.unlockHandler = null;
    this.onTrackChange = onTrackChange || (() => {});
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();

      // Master studio dynamics & warm holiday EQ
      const lowShelf = this.ctx.createBiquadFilter();
      lowShelf.type = 'lowshelf';
      lowShelf.frequency.value = 210;
      lowShelf.gain.value = 2.4;

      const highShelf = this.ctx.createBiquadFilter();
      highShelf.type = 'highshelf';
      highShelf.frequency.value = 6200;
      highShelf.gain.value = -2.2;

      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.008;
      compressor.release.value = 0.18;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.78;

      // Lush stereo hall reverb send
      const convolver = this.ctx.createConvolver();
      convolver.buffer = createHallImpulse(this.ctx, 2.2, 2.7);
      const reverbReturn = this.ctx.createGain();
      reverbReturn.gain.value = 0.34;
      this.reverbSend = this.ctx.createGain();
      this.reverbSend.gain.value = 1.0;

      // Separate music bus (faded cleanly on toggle) and SFX bus (always available for globe shakes)
      this.musicBus = this.ctx.createGain();
      this.musicBus.gain.value = 0.0001;

      this.sfxBus = this.ctx.createGain();
      this.sfxBus.gain.value = 0.85;

      this.musicBus.connect(lowShelf);
      this.musicBus.connect(this.reverbSend);
      this.sfxBus.connect(lowShelf);
      this.sfxBus.connect(this.reverbSend);

      this.reverbSend.connect(convolver);
      convolver.connect(reverbReturn);
      reverbReturn.connect(lowShelf);

      lowShelf.connect(highShelf);
      highShelf.connect(compressor);
      compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.sleighNoiseBuffer = createSleighNoiseBuffer(this.ctx);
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

  connectWithPan(node, bus, pan = 0) {
    if (typeof this.ctx.createStereoPanner === 'function' && pan !== 0) {
      const panner = this.ctx.createStereoPanner();
      panner.pan.value = Math.max(-1, Math.min(1, pan));
      node.connect(panner);
      panner.connect(bus);
    } else {
      node.connect(bus);
    }
  }

  /**
   * Lead Voice: Sparkling Holiday Celesta / Music Box
   */
  playCelesta(freq, startTime, duration, velocity = 0.19, pan = 0.08, bus = null) {
    if (!freq) return;
    const out = bus || this.musicBus;
    const tail = Math.max(0.45, duration * 1.25);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(velocity, startTime + 0.01);
    env.gain.exponentialRampToValueAtTime(velocity * 0.42, startTime + Math.min(0.22, tail * 0.35));
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + tail);

    // Warm dual-oscillator fundamental with gentle chorus shimmer
    const osc1 = this.ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, startTime);
    osc1.detune.setValueAtTime(-2.5, startTime);

    const osc2 = this.ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq, startTime);
    osc2.detune.setValueAtTime(2.5, startTime);

    const mix2 = this.ctx.createGain();
    mix2.gain.value = 0.65;

    // 2nd harmonic celesta bell bloom
    const h2 = this.ctx.createOscillator();
    h2.type = 'sine';
    h2.frequency.setValueAtTime(freq * 2, startTime);
    const h2Gain = this.ctx.createGain();
    h2Gain.gain.setValueAtTime(0.0001, startTime);
    h2Gain.gain.linearRampToValueAtTime(velocity * 0.28, startTime + 0.008);
    h2Gain.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.min(0.55, tail * 0.6));

    // Delicate glassy chime strike transient (3rd harmonic)
    const h3 = this.ctx.createOscillator();
    h3.type = 'sine';
    h3.frequency.setValueAtTime(freq * 3, startTime);
    const h3Gain = this.ctx.createGain();
    h3Gain.gain.setValueAtTime(0.0001, startTime);
    h3Gain.gain.linearRampToValueAtTime(velocity * 0.11, startTime + 0.005);
    h3Gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.16);

    osc1.connect(env);
    osc2.connect(mix2);
    mix2.connect(env);
    this.connectWithPan(env, out, pan);

    h2.connect(h2Gain);
    this.connectWithPan(h2Gain, out, pan);

    h3.connect(h3Gain);
    this.connectWithPan(h3Gain, out, pan);

    const stopAt = startTime + tail + 0.06;
    osc1.start(startTime);
    osc2.start(startTime);
    h2.start(startTime);
    h3.start(startTime);
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    h2.stop(startTime + Math.min(0.6, tail * 0.65) + 0.04);
    h3.stop(startTime + 0.2);
  }

  /**
   * Counter-Melody / Harmony Voice: Silky Soft Glockenspiel / Vibraphone
   */
  playHarmonyBell(freq, startTime, duration, velocity = 0.105, pan = -0.18) {
    if (!freq) return;
    const tail = Math.max(0.4, duration * 1.15);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(velocity, startTime + 0.016);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + tail);

    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    const over = this.ctx.createOscillator();
    over.type = 'triangle';
    over.frequency.setValueAtTime(freq * 2, startTime);
    const overG = this.ctx.createGain();
    overG.gain.setValueAtTime(velocity * 0.14, startTime);
    overG.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.min(0.28, tail * 0.45));

    osc.connect(env);
    this.connectWithPan(env, this.musicBus, pan);
    over.connect(overG);
    this.connectWithPan(overG, this.musicBus, pan);

    const stopAt = startTime + tail + 0.05;
    osc.start(startTime);
    over.start(startTime);
    osc.stop(stopAt);
    over.stop(startTime + Math.min(0.32, tail * 0.5) + 0.04);
  }

  /**
   * Plucked Harp Arpeggio Voice (warm sweeping low-pass filter!)
   */
  playHarpPluck(freq, startTime, duration, velocity = 0.09, pan = 0) {
    if (!freq) return;
    const tail = Math.max(0.55, duration * 1.15);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(4800, freq * 5.2), startTime);
    filter.frequency.exponentialRampToValueAtTime(Math.max(380, freq * 1.5), startTime + Math.min(0.5, tail * 0.7));
    filter.Q.value = 0.8;

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(velocity, startTime + 0.012);
    env.gain.exponentialRampToValueAtTime(velocity * 0.35, startTime + 0.25);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + tail);

    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    osc.connect(filter);
    filter.connect(env);
    this.connectWithPan(env, this.musicBus, pan);

    osc.start(startTime);
    osc.stop(startTime + tail + 0.05);
  }

  /**
   * Lush Polyphonic Winter Strings / Warm Pad Chord
   */
  playWarmPad(noteNames, startTime, duration, velocity = 0.048) {
    if (!noteNames || noteNames.length === 0) return;
    const release = 0.42;
    const attack = Math.min(0.26, duration * 0.32);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(920, startTime);
    filter.frequency.linearRampToValueAtTime(1180, startTime + attack);
    filter.frequency.linearRampToValueAtTime(760, startTime + duration + release);
    filter.Q.value = 0.7;

    const chordGain = this.ctx.createGain();
    chordGain.gain.setValueAtTime(0.0001, startTime);
    chordGain.gain.linearRampToValueAtTime(velocity, startTime + attack);
    chordGain.gain.linearRampToValueAtTime(velocity * 0.88, startTime + Math.max(attack + 0.02, duration - 0.06));
    chordGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + release);

    filter.connect(chordGain);
    chordGain.connect(this.musicBus);

    const stopAt = startTime + duration + release + 0.05;
    noteNames.forEach((name, idx) => {
      const freq = NOTE_FREQ[name];
      if (!freq) return;
      const voiceGain = this.ctx.createGain();
      voiceGain.gain.value = 1 / Math.sqrt(noteNames.length);

      const o1 = this.ctx.createOscillator();
      o1.type = 'sawtooth';
      o1.frequency.setValueAtTime(freq, startTime);
      o1.detune.setValueAtTime(-5 + (idx % 2) * 2, startTime);

      const o2 = this.ctx.createOscillator();
      o2.type = 'triangle';
      o2.frequency.setValueAtTime(freq, startTime);
      o2.detune.setValueAtTime(5 - (idx % 2) * 2, startTime);

      o1.connect(voiceGain);
      o2.connect(voiceGain);
      voiceGain.connect(filter);

      o1.start(startTime);
      o2.start(startTime);
      o1.stop(stopAt);
      o2.stop(stopAt);
    });
  }

  /**
   * Warm Acoustic Bass Voice
   */
  playWarmBass(freq, startTime, duration, velocity = 0.165) {
    if (!freq) return;
    const tail = Math.max(0.35, duration * 0.96);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(velocity, startTime + 0.022);
    env.gain.exponentialRampToValueAtTime(velocity * 0.55, startTime + Math.min(0.24, tail * 0.5));
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + tail);

    const sub = this.ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(freq, startTime);

    const body = this.ctx.createOscillator();
    body.type = 'triangle';
    body.frequency.setValueAtTime(freq * 2, startTime);
    const bodyGain = this.ctx.createGain();
    bodyGain.gain.value = 0.24;

    sub.connect(filter);
    body.connect(bodyGain);
    bodyGain.connect(filter);
    filter.connect(env);
    env.connect(this.musicBus);

    const stopAt = startTime + tail + 0.05;
    sub.start(startTime);
    body.start(startTime);
    sub.stop(stopAt);
    body.stop(stopAt);
  }

  /**
   * Delicate Rhythmic Sleigh Bell Pulse
   */
  playSleighPulse(startTime, accent = false, bus = null) {
    const out = bus || this.musicBus;
    const vol = accent ? 0.028 : 0.017;

    if (this.sleighNoiseBuffer) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.sleighNoiseBuffer;

      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = accent ? 7600 : 8800;
      bp.Q.value = 2.6;

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, startTime);
      g.gain.linearRampToValueAtTime(vol, startTime + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.13);

      src.connect(bp);
      bp.connect(g);
      this.connectWithPan(g, out, accent ? -0.28 : 0.28);
      src.start(startTime);
    }

    // Subtle metallic sleigh-bell shimmer partials
    const partials = accent ? [3520, 4698, 5920] : [4186, 5587];
    partials.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, startTime);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, startTime);
      g.gain.linearRampToValueAtTime(vol * (0.42 - idx * 0.09), startTime + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.11);
      osc.connect(g);
      this.connectWithPan(g, out, accent ? -0.25 : 0.25);
      osc.start(startTime);
      osc.stop(startTime + 0.14);
    });
  }

  /**
   * Schedules a chord event using rolling harp arpeggios + lush warm string pads
   */
  scheduleChord(notes, startTime, durSec, style, beatSec) {
    if (!notes || notes.length === 0) return;

    // Warm polyphonic string foundation on every chord
    const padVel = style === 'pad' ? 0.052 : 0.036;
    this.playWarmPad(notes, startTime, durSec, padVel);

    if (style === 'arp') {
      // Sparkling upward-and-downward harp arpeggio across the bar!
      const pattern = notes.length >= 4 ? [0, 1, 2, 3, 2, 1, 2, 3] : [0, 1, 2, 1, 2, 0, 1, 2];
      const stepSec = beatSec * 0.5;
      const steps = Math.max(1, Math.round(durSec / stepSec));
      for (let s = 0; s < steps; s++) {
        const noteName = notes[pattern[s % pattern.length]];
        const freq = NOTE_FREQ[noteName];
        if (!freq) continue;
        const pan = -0.32 + (s % 4) * 0.21;
        this.playHarpPluck(freq, startTime + s * stepSec, stepSec * 2.2, s === 0 ? 0.088 : 0.064, pan);
      }
    } else if (style === 'waltz') {
      // Classic 3/4 harp/celesta waltz accompaniment (rolled chord on beat 1 + delicate upper pluck on beats 2 & 3)
      notes.forEach((n, idx) => {
        const freq = NOTE_FREQ[n];
        if (freq) {
          this.playHarpPluck(freq, startTime + idx * 0.022, beatSec * 1.4, 0.072, -0.25 + idx * 0.18);
        }
      });
      if (durSec >= beatSec * 2.5) {
        const upper = notes.slice(1);
        for (const offsetBeat of [1, 2]) {
          upper.forEach((n, idx) => {
            const freq = NOTE_FREQ[n];
            if (freq) {
              this.playHarpPluck(freq, startTime + offsetBeat * beatSec + idx * 0.015, beatSec * 0.9, 0.056, 0.1 + idx * 0.14);
            }
          });
        }
      }
    } else {
      // Dreamy rolling harp arpeggio for Silent Night / final resolves
      const extended = [...notes, notes[0].replace('4', '5')];
      const stepSec = beatSec * 0.5;
      const maxSteps = Math.min(extended.length, Math.max(1, Math.floor(durSec / stepSec)));
      for (let s = 0; s < maxSteps; s++) {
        const freq = NOTE_FREQ[extended[s]];
        if (!freq) continue;
        const pan = -0.35 + (s / Math.max(1, maxSteps - 1)) * 0.7;
        this.playHarpPluck(freq, startTime + s * stepSec, beatSec * 2.6, 0.068, pan);
      }
    }
  }

  /**
   * Precision lookahead scheduler: queues polyphonic notes 160ms ahead onto exact Web Audio timestamps
   */
  runScheduler() {
    if (!this.playing || this.customAudio || !this.ctx) return;

    const track = CLASSIC_TRACKS[this.trackIndex];
    const beatSec = 60 / track.bpm;
    const lookaheadSec = 0.16;
    const now = this.ctx.currentTime;
    const horizonBeat = (now + lookaheadSec - this.trackStartTime) / beatSec;

    const fromBeat = this.scheduledUpToBeat;
    const toBeat = Math.min(horizonBeat, track.totalBeats);

    if (toBeat > fromBeat) {
      // 1. Lead Celesta Melody
      for (const [beat, note, dur, vel] of track.melody) {
        if (beat > fromBeat && beat <= toBeat) {
          const t = this.trackStartTime + beat * beatSec;
          this.playCelesta(NOTE_FREQ[note], t, dur * beatSec, vel || 0.185, 0.08);
        }
      }

      // 2. Polyphonic Harmony / Duet Voice
      for (const [beat, note, dur, vel] of track.harmony) {
        if (beat > fromBeat && beat <= toBeat) {
          const t = this.trackStartTime + beat * beatSec;
          this.playHarmonyBell(NOTE_FREQ[note], t, dur * beatSec, vel || 0.1, -0.18);
        }
      }

      // 3. Full Polyphonic Chords (Warm Strings + Rolling Harp Arpeggios)
      for (const [beat, notes, dur, style] of track.chords) {
        if (beat > fromBeat && beat <= toBeat) {
          const t = this.trackStartTime + beat * beatSec;
          this.scheduleChord(notes, t, dur * beatSec, style || 'arp', beatSec);
        }
      }

      // 4. Warm Acoustic Bass
      for (const [beat, note, dur] of track.bass) {
        if (beat > fromBeat && beat <= toBeat) {
          const t = this.trackStartTime + beat * beatSec;
          this.playWarmBass(NOTE_FREQ[note], t, dur * beatSec, 0.16);
        }
      }

      // 5. Delicate Festive Sleigh Bells Groove
      if (track.sleighGroove === 'bouncy') {
        const startStep = Math.floor(fromBeat * 2) + 1;
        const endStep = Math.floor(toBeat * 2);
        for (let step = Math.max(0, startStep); step <= endStep; step++) {
          const beat = step / 2;
          if (beat >= track.totalBeats) break;
          // Play on beats & cheerful eighth-note offbeats (skipping very last resolve beat)
          if (beat < track.totalBeats - 2 && (step % 2 === 0 || step % 4 === 3)) {
            const t = this.trackStartTime + beat * beatSec;
            this.playSleighPulse(t, step % 4 === 0);
          }
        }
      } else if (track.sleighGroove === 'waltz') {
        const startBeat = Math.floor(fromBeat) + 1;
        const endBeat = Math.floor(toBeat);
        for (let beat = Math.max(0, startBeat); beat <= endBeat; beat++) {
          if (beat >= track.totalBeats - 1) break;
          const barPos = (beat - 1 + 3) % 3;
          if (barPos === 1 || barPos === 2) {
            const t = this.trackStartTime + beat * beatSec;
            this.playSleighPulse(t, barPos === 1);
          }
        }
      }

      this.scheduledUpToBeat = toBeat;
    }

    // Advance seamlessly to the next Christmas classic with a gentle 1-beat breath
    if (now >= this.trackStartTime + track.totalBeats * beatSec + 0.35) {
      this.trackIndex = (this.trackIndex + 1) % CLASSIC_TRACKS.length;
      this.trackStartTime = this.ctx.currentTime + 0.12;
      this.scheduledUpToBeat = -0.001;
      this.onTrackChange(this.getCurrentTrackLabel(), true);
    }
  }

  startSynthLoop() {
    this.stopSynthLoop();
    this.ensureContext();
    const now = this.ctx.currentTime;
    this.musicBus.gain.cancelScheduledValues(now);
    this.musicBus.gain.setValueAtTime(Math.max(0.0001, this.musicBus.gain.value), now);
    this.musicBus.gain.linearRampToValueAtTime(0.95, now + 0.12);

    this.trackStartTime = now + 0.06;
    this.scheduledUpToBeat = -0.001;
    this.runScheduler();
    this.schedulerTimer = setInterval(() => this.runScheduler(), 40);
  }

  stopSynthLoop() {
    if (this.schedulerTimer) {
      clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    if (this.ctx && this.musicBus) {
      const now = this.ctx.currentTime;
      this.musicBus.gain.cancelScheduledValues(now);
      this.musicBus.gain.setValueAtTime(Math.max(0.0001, this.musicBus.gain.value), now);
      this.musicBus.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    }
  }

  // --- Interactive Snow Globe Sound Effects (shimmering through hall reverb) ---

  playSleighBells() {
    try {
      this.ensureContext();
      const now = this.ctx.currentTime;
      const bellNotes = [1567.98, 1975.53, 2349.32, 2637.02, 2093.0, 2793.83, 3135.96];
      bellNotes.forEach((f, idx) => {
        const t = now + idx * 0.052;
        this.playCelesta(f, t, 0.28, 0.055, -0.35 + idx * 0.11, this.sfxBus);
        if (idx % 2 === 0) {
          this.playSleighPulse(t, idx === 0, this.sfxBus);
        }
      });
    } catch (_) {}
  }

  playSelectChime() {
    try {
      this.ensureContext();
      const now = this.ctx.currentTime;
      this.playCelesta(NOTE_FREQ.C6, now, 0.34, 0.085, -0.1, this.sfxBus);
      this.playCelesta(NOTE_FREQ.E6, now + 0.065, 0.42, 0.075, 0.12, this.sfxBus);
      this.playCelesta(NOTE_FREQ.G6, now + 0.13, 0.48, 0.06, 0.2, this.sfxBus);
    } catch (_) {}
  }

  playToastClink() {
    try {
      this.ensureContext();
      const now = this.ctx.currentTime;
      this.playCelesta(2217.46, now, 0.44, 0.075, -0.15, this.sfxBus);
      this.playCelesta(2637.02, now + 0.05, 0.5, 0.065, 0.15, this.sfxBus);
    } catch (_) {}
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

  removeAutoplayUnlock() {
    if (!this.unlockHandler) return;
    for (const evt of ['pointerdown', 'keydown', 'touchstart', 'click']) {
      window.removeEventListener(evt, this.unlockHandler, true);
    }
    this.unlockHandler = null;
  }

  /**
   * Starts music On by default. Plays immediately if browser autoplay permits,
   * or unlocks seamlessly on the first user interaction anywhere on the page.
   */
  startDefaultOn() {
    this.playing = true;
    this.onTrackChange(this.getCurrentTrackLabel(), true);

    const beginIfRunning = () => {
      if (!this.playing || this.customAudio || this.schedulerTimer) return;
      if (this.ctx && this.ctx.state === 'running') {
        this.removeAutoplayUnlock();
        this.startSynthLoop();
      }
    };

    try {
      this.ensureContext();
      if (this.ctx.state === 'running') {
        beginIfRunning();
        return;
      }
      this.ctx.resume().then(beginIfRunning).catch(() => {});
    } catch (_) {}

    // If browser autoplay policy keeps AudioContext suspended, unlock on first gesture
    this.removeAutoplayUnlock();
    this.unlockHandler = (e) => {
      // Do not fight the user if their very first click is turning the Music switch off
      if (e.target && e.target.closest && e.target.closest('.music-switch')) {
        this.removeAutoplayUnlock();
        return;
      }
      if (!this.playing) {
        this.removeAutoplayUnlock();
        return;
      }
      try {
        this.ensureContext();
        const startNow = () => {
          if (this.playing && !this.customAudio && !this.schedulerTimer) {
            this.startSynthLoop();
          }
        };
        if (this.ctx.state === 'running') {
          startNow();
        } else {
          this.ctx.resume().then(startNow).catch(() => {});
        }
      } catch (_) {}
      this.removeAutoplayUnlock();
    };

    for (const evt of ['pointerdown', 'keydown', 'touchstart', 'click']) {
      window.addEventListener(evt, this.unlockHandler, { capture: true, passive: true });
    }
  }

  toggle() {
    this.removeAutoplayUnlock();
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
      this.startSynthLoop();
    }
    this.onTrackChange(this.getCurrentTrackLabel(), true);
    return true;
  }

  nextTrack() {
    this.clearCustomAudio();
    this.stopSynthLoop();
    this.trackIndex = (this.trackIndex + 1) % CLASSIC_TRACKS.length;
    this.playing = true;
    this.startSynthLoop();
    this.onTrackChange(this.getCurrentTrackLabel(), true);
  }
}
