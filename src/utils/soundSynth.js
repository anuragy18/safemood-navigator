// SafeMood Web Audio API Procedural Ambient Sound Synthesizer

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.activeNodes = {};
    this.isMuted = false;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.75, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setMasterVolume(val) {
    this.init();
    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime(Math.max(0, Math.min(1, val)), this.ctx.currentTime, 0.05);
    }
  }

  // Create noise buffer (pink/white noise)
  createNoiseBuffer(type = 'pink') {
    const bufferSize = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      if (type === 'pink') {
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
        b6 = white * 0.115926;
      } else {
        data[i] = white * 0.15;
      }
    }
    return buffer;
  }

  // 1. Rain Synthesizer
  startRain(volume = 0.6) {
    this.init();
    if (this.activeNodes.rain) return;

    const noiseBuffer = this.createNoiseBuffer('pink');
    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    // Filter to simulate soft raindrops hitting window
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1000, this.ctx.currentTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(volume, this.ctx.currentTime);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    noise.start();
    this.activeNodes.rain = { source: noise, gain, filter };
  }

  stopRain() {
    if (this.activeNodes.rain) {
      try {
        this.activeNodes.rain.source.stop();
        this.activeNodes.rain.source.disconnect();
      } catch (e) {}
      delete this.activeNodes.rain;
    }
  }

  // 2. Ocean Waves Synthesizer (Modulated Pink Noise with LFO)
  startOcean(volume = 0.6) {
    this.init();
    if (this.activeNodes.ocean) return;

    const noiseBuffer = this.createNoiseBuffer('pink');
    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(350, this.ctx.currentTime);
    filter.Q.setValueAtTime(1.8, this.ctx.currentTime);

    // LFO for wave ebb and flow (0.12 Hz = ~8 second wave cycle)
    const lfo = this.ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.12, this.ctx.currentTime);

    const lfoGain = this.ctx.createGain();
    lfoGain.gain.setValueAtTime(250, this.ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(volume * 1.5, this.ctx.currentTime);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    noise.start();
    lfo.start();
    this.activeNodes.ocean = { source: noise, lfo, gain, filter };
  }

  stopOcean() {
    if (this.activeNodes.ocean) {
      try {
        this.activeNodes.ocean.source.stop();
        this.activeNodes.ocean.lfo.stop();
        this.activeNodes.ocean.source.disconnect();
      } catch (e) {}
      delete this.activeNodes.ocean;
    }
  }

  // 3. Tibetan Singing Bowl Synthesizer (Harmonic Bell Resonance)
  playSingingBowl(freq = 216, duration = 8, volume = 0.6) {
    this.init();
    const harmonics = [1, 2.76, 4.76, 5.4];
    const gains = [0.6, 0.25, 0.12, 0.08];

    harmonics.forEach((h, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * h, this.ctx.currentTime);

      gain.gain.setValueAtTime(0, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(volume * gains[idx], this.ctx.currentTime + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    });
  }

  // 4. Lo-Fi Ambient Pad Chords (Warm major/minor 7th pads)
  startLofiChords(volume = 0.45) {
    this.init();
    if (this.activeNodes.lofi) return;

    const chordFreqs = [196.00, 246.94, 293.66, 369.99]; // Gmaj7 chord notes
    const oscs = [];
    const mainGain = this.ctx.createGain();
    mainGain.gain.setValueAtTime(volume, this.ctx.currentTime);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(650, this.ctx.currentTime);

    chordFreqs.forEach(freq => {
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      
      // Detune slightly for lush warmth
      osc.detune.setValueAtTime((Math.random() - 0.5) * 12, this.ctx.currentTime);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.18, this.ctx.currentTime);
      osc.connect(gain);
      gain.connect(filter);
      osc.start();
      oscs.push(osc);
    });

    filter.connect(mainGain);
    mainGain.connect(this.masterGain);

    this.activeNodes.lofi = { oscs, gain: mainGain, filter };
  }

  stopLofiChords() {
    if (this.activeNodes.lofi) {
      try {
        this.activeNodes.lofi.oscs.forEach(osc => {
          osc.stop();
          osc.disconnect();
        });
      } catch (e) {}
      delete this.activeNodes.lofi;
    }
  }

  // 5. Forest Birds procedural chirps
  startForestBirds(volume = 0.4) {
    this.init();
    if (this.activeNodes.birds) return;

    const interval = setInterval(() => {
      if (!this.activeNodes.birds) return;
      if (Math.random() > 0.4) {
        this.triggerBirdChirp(volume);
      }
    }, 2400);

    this.activeNodes.birds = { interval };
  }

  triggerBirdChirp(vol = 0.3) {
    if (!this.ctx) return;
    const baseFreq = 2000 + Math.random() * 1200;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(baseFreq + 600, this.ctx.currentTime + 0.08);
    osc.frequency.exponentialRampToValueAtTime(baseFreq - 200, this.ctx.currentTime + 0.18);

    gain.gain.setValueAtTime(0, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(vol * 0.25, this.ctx.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.22);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.25);
  }

  stopForestBirds() {
    if (this.activeNodes.birds) {
      clearInterval(this.activeNodes.birds.interval);
      delete this.activeNodes.birds;
    }
  }

  // Set individual sound track volume
  setTrackVolume(trackId, val) {
    if (this.activeNodes[trackId] && this.activeNodes[trackId].gain) {
      this.activeNodes[trackId].gain.gain.setTargetAtTime(val, this.ctx.currentTime, 0.05);
    }
  }

  stopAll() {
    this.stopRain();
    this.stopOcean();
    this.stopLofiChords();
    this.stopForestBirds();
  }
}

export const soundEngine = new SoundEngine();
