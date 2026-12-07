const BEAT = 60 / 68;
const BARS = [
  { chord: [48, 55, 59, 64], melody: [[0, 76], [1.5, 74], [2.5, 71]] },
  { chord: [45, 52, 55, 60], melody: [[0, 72], [2, 76], [3, 79]] },
  { chord: [41, 48, 57, 64], melody: [[0, 77], [1.5, 76], [3, 72]] },
  { chord: [43, 50, 57, 62], melody: [[0, 74], [2.5, 71]] },
  { chord: [40, 47, 55, 62], melody: [[0, 71], [1, 74], [2.5, 76]] },
  { chord: [45, 52, 55, 60], melody: [[0, 79], [2, 76], [3, 72]] },
  { chord: [50, 57, 60, 65], melody: [[0, 74], [1.5, 72], [2.5, 69]] },
  { chord: [43, 50, 59, 65], melody: [[0, 71], [1.5, 74], [3, 67]] },
  { chord: [48, 55, 59, 64], melody: [[0, 72], [2, 76], [3, 74]] },
  { chord: [40, 47, 55, 62], melody: [[0, 71], [1.5, 67], [3, 74]] },
  { chord: [41, 48, 57, 64], melody: [[0, 72], [1.5, 69], [2.5, 76]] },
  { chord: [43, 50, 57, 62], melody: [[0, 74], [2, 77], [3, 76]] },
  { chord: [48, 55, 60, 64], melody: [[0, 79], [1.5, 76], [3, 72]] },
  { chord: [45, 52, 55, 60], melody: [[0, 76], [2.5, 72]] },
  { chord: [50, 57, 60, 65], melody: [[0, 74], [1.5, 72], [3, 69]] },
  { chord: [43, 50, 57, 62], melody: [[0, 71], [2, 67]] },
];

const SCORE = BARS.flatMap(({ chord, melody }, bar) => [
  ...chord.map((note, beat) => ({
    beat: bar * 4 + beat,
    note,
    duration: beat === 0 ? 3.8 : 2.2,
    velocity: beat === 0 ? 0.18 : 0.12,
  })),
  ...melody.map(([beat, note], index) => ({
    beat: bar * 4 + beat,
    note,
    duration: 2.5,
    velocity: index === 0 ? 0.24 : 0.2,
  })),
]).sort((a, b) => a.beat - b.beat);
const LOOP_BEATS = BARS.length * 4;

export class BackgroundMusic {
  constructor(onStateChange = () => {}) {
    this.onStateChange = onStateChange;
    this.context = null;
    this.timer = null;
    this.wanted = false;
    this.revision = 0;
    this.eventIndex = 0;
    this.loopStart = 0;
  }

  get supported() {
    return Boolean(globalThis.AudioContext || globalThis.webkitAudioContext);
  }

  createContext() {
    const AudioContext = globalThis.AudioContext || globalThis.webkitAudioContext;
    const context = new AudioContext();
    this.context = context;
    this.eventIndex = 0;
    this.loopStart = context.currentTime + 0.08;

    this.input = context.createGain();
    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 2400;
    filter.Q.value = 0.4;
    const compressor = context.createDynamicsCompressor();
    compressor.threshold.value = -20;
    compressor.knee.value = 18;
    compressor.ratio.value = 3;
    const master = context.createGain();
    master.gain.value = 0.32;
    this.input.connect(filter);
    filter.connect(compressor);
    compressor.connect(master);
    master.connect(context.destination);

    const reverb = context.createConvolver();
    const impulse = context.createBuffer(2, Math.floor(context.sampleRate * 1.8), context.sampleRate);
    for (let channel = 0; channel < impulse.numberOfChannels; channel++) {
      const samples = impulse.getChannelData(channel);
      for (let index = 0; index < samples.length; index++) {
        samples[index] = (Math.random() * 2 - 1) * (1 - index / samples.length) ** 3;
      }
    }
    reverb.buffer = impulse;
    const wet = context.createGain();
    wet.gain.value = 0.16;
    filter.connect(reverb);
    reverb.connect(wet);
    wet.connect(compressor);

    context.addEventListener("statechange", () => {
      if (context !== this.context) return;
      if (context.state === "running" && this.wanted) this.startScheduler();
      else this.stopScheduler();
      this.onStateChange(context.state === "running" && this.wanted);
    });
  }

  playNote(event, start) {
    const frequency = 440 * 2 ** ((event.note - 69) / 12);
    const duration = event.duration * BEAT;
    for (const [ratio, level] of [[1, 1], [2.002, 0.23], [3.006, 0.065]]) {
      const oscillator = this.context.createOscillator();
      const envelope = this.context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency * ratio;
      const peak = event.velocity * level;
      const end = start + duration / Math.sqrt(ratio);
      envelope.gain.setValueAtTime(0.0001, start);
      envelope.gain.exponentialRampToValueAtTime(peak, start + 0.014);
      envelope.gain.exponentialRampToValueAtTime(peak * 0.28, start + 0.2);
      envelope.gain.exponentialRampToValueAtTime(0.0001, end);
      oscillator.connect(envelope);
      envelope.connect(this.input);
      oscillator.start(start);
      oscillator.stop(end + 0.02);
      oscillator.addEventListener("ended", () => {
        oscillator.disconnect();
        envelope.disconnect();
      }, { once: true });
    }
  }

  schedule() {
    if (!this.wanted || this.context.state !== "running") return;
    let event = SCORE[this.eventIndex];
    if (this.loopStart + event.beat * BEAT < this.context.currentTime) {
      this.loopStart = this.context.currentTime + 0.05 - event.beat * BEAT;
    }
    while (this.loopStart + event.beat * BEAT < this.context.currentTime + 0.35) {
      this.playNote(event, this.loopStart + event.beat * BEAT);
      this.eventIndex++;
      if (this.eventIndex === SCORE.length) {
        this.eventIndex = 0;
        this.loopStart += LOOP_BEATS * BEAT;
      }
      event = SCORE[this.eventIndex];
    }
  }

  startScheduler() {
    if (this.timer !== null) return;
    this.schedule();
    this.timer = globalThis.setInterval(() => this.schedule(), 100);
  }

  stopScheduler() {
    globalThis.clearInterval(this.timer);
    this.timer = null;
  }

  async play() {
    const revision = ++this.revision;
    this.wanted = true;
    try {
      if (!this.context || this.context.state === "closed") this.createContext();
      await this.context.resume();
      if (revision !== this.revision) return;
      if (this.context.state === "running") this.startScheduler();
      this.onStateChange(this.context.state === "running");
    } catch {
      if (revision !== this.revision) return;
      this.wanted = false;
      this.stopScheduler();
      this.onStateChange(false);
    }
  }

  async pause() {
    const revision = ++this.revision;
    this.wanted = false;
    this.stopScheduler();
    try {
      if (this.context && this.context.state !== "closed") await this.context.suspend();
    } catch {
      this.wanted = false;
    } finally {
      if (revision === this.revision) this.onStateChange(false);
    }
  }

  toggle() {
    return this.wanted ? this.pause() : this.play();
  }
}
