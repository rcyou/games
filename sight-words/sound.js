// The game's sounds, made by the computer (no sound files needed).
let audio;

function soundReady() {
  if (!SETTINGS.sound || !window.AudioContext) return false;
  audio ??= new AudioContext();
  audio.resume();
  return true;
}

// right word: three quick blips going up
function yumSound() {
  if (!soundReady()) return;
  SETTINGS.yumNotes.forEach((pitch, i) => {
    const start = audio.currentTime + i * 0.09;
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    tone.type = "square"; // the old video game kind of beep
    tone.frequency.setValueAtTime(pitch, start);
    volume.gain.setValueAtTime(SETTINGS.soundVolume * 0.75, start);
    volume.gain.exponentialRampToValueAtTime(0.001, start + 0.09);
    tone.connect(volume).connect(audio.destination);
    tone.start(start);
    tone.stop(start + 0.1);
  });
}

// the "spit it out" boing for a wrong word: a wobbly note that falls
function yuckSound(delay) {
  if (!soundReady()) return;
  const start = audio.currentTime + delay;
  const length = 0.6;
  const tone = audio.createOscillator();
  const volume = audio.createGain();
  const wobble = audio.createOscillator();
  const depth = audio.createGain();
  tone.type = "triangle";
  tone.frequency.setValueAtTime(420, start);
  tone.frequency.exponentialRampToValueAtTime(90, start + length);
  wobble.frequency.value = 18; // wobbles per second
  depth.gain.value = 60;       // how far it wobbles
  wobble.connect(depth).connect(tone.frequency);
  volume.gain.setValueAtTime(SETTINGS.soundVolume * 1.75, start);
  volume.gain.setValueAtTime(SETTINGS.soundVolume * 1.75, start + length * 0.8);
  volume.gain.exponentialRampToValueAtTime(0.001, start + length);
  tone.connect(volume).connect(audio.destination);
  for (const part of [tone, wobble]) {
    part.start(start);
    part.stop(start + length);
  }
}
