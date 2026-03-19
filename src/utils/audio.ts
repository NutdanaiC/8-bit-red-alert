let audioCtx: AudioContext | null = null;
let muted = localStorage.getItem('8bit-muted') === 'true';

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  return audioCtx;
}

export function isMuted(): boolean {
  return muted;
}

export function toggleMute(): boolean {
  muted = !muted;
  localStorage.setItem('8bit-muted', String(muted));
  return muted;
}

function playTone(frequency: number, duration: number, type: OscillatorType = 'square', volume = 0.1) {
  if (muted) return;
  const ctx = getAudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = frequency;
  gain.gain.value = volume;
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + duration);
}

export function playBuildComplete() {
  playTone(523, 0.1);
  setTimeout(() => playTone(659, 0.1), 100);
  setTimeout(() => playTone(784, 0.15), 200);
}

export function playHarvest() {
  playTone(330, 0.05);
  setTimeout(() => playTone(440, 0.05), 60);
}

export function playAttack() {
  if (muted) return;
  const ctx = getAudioContext();
  const bufferSize = ctx.sampleRate * 0.1;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  }
  const source = ctx.createBufferSource();
  const gain = ctx.createGain();
  source.buffer = buffer;
  gain.gain.value = 0.08;
  source.connect(gain);
  gain.connect(ctx.destination);
  source.start();
}

export function playRankUp() {
  const notes = [523, 659, 784, 1047];
  notes.forEach((freq, i) => {
    setTimeout(() => playTone(freq, 0.15, 'square', 0.08), i * 120);
  });
}

export function playSelect() {
  playTone(880, 0.05, 'square', 0.05);
}

export function playEvent() {
  playTone(660, 0.08, 'triangle', 0.06);
}
