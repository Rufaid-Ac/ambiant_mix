export class SoundEngine {
    constructor() {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.nodes = {
            rain: null,
            coffee: null,
            fire: null,
        };
        this.volumes = {
            rain: null,
            coffee: null,
            fire: null,
        };
    }

    // Create White Noise Buffer
    createNoiseBuffer() {
        const bufferSize = 2 * this.ctx.sampleRate;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const output = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }
        return buffer;
    }

    // Create Pink Noise (Rain)
    createPinkNoise() {
        const bufferSize = 4096;
        const node = this.ctx.createScriptProcessor(bufferSize, 1, 1);
        let b0, b1, b2, b3, b4, b5, b6;
        b0 = b1 = b2 = b3 = b4 = b5 = b6 = 0.0;

        node.onaudioprocess = function (e) {
            const output = e.outputBuffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
                const white = Math.random() * 2 - 1;
                b0 = 0.99886 * b0 + white * 0.0555179;
                b1 = 0.99332 * b1 + white * 0.0750759;
                b2 = 0.96900 * b2 + white * 0.1538520;
                b3 = 0.86650 * b3 + white * 0.3104856;
                b4 = 0.55000 * b4 + white * 0.5329522;
                b5 = -0.7616 * b5 - white * 0.0168980;
                output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
                output[i] *= 0.11; // (roughly) compensate for gain
                b6 = white * 0.115926;
            }
        };
        return node;
    }

    // Create Brown Noise (Coffee Shop Rumble)
    createBrownNoise() {
        const bufferSize = 4096;
        const node = this.ctx.createScriptProcessor(bufferSize, 1, 1);
        let lastOut = 0;

        node.onaudioprocess = function (e) {
            const output = e.outputBuffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
                const white = Math.random() * 2 - 1;
                output[i] = (lastOut + (0.02 * white)) / 1.02;
                lastOut = output[i];
                output[i] *= 3.5; // Compensate for gain
            }
        };
        return node;
    }

    initSound(type) {
        if (this.nodes[type]) return; // Already initialized

        const gainNode = this.ctx.createGain();
        gainNode.gain.value = 0;
        gainNode.connect(this.ctx.destination);
        this.volumes[type] = gainNode;

        let source;

        if (type === 'rain') {
            // Use Pink Noise for Rain
            source = this.createPinkNoise();
        } else if (type === 'coffee') {
            // Use Brown Noise for "Ambience/Rumble"
            source = this.createBrownNoise();
        } else if (type === 'fire') {
            // Simple filtered white noise for Fire
            // Actually, let's just use White Noise source with a lowpass for "hiss"
            const buffer = this.createNoiseBuffer();
            source = this.ctx.createBufferSource();
            source.buffer = buffer;
            source.loop = true;

            // Lowpass filter to make it sound more like fire hiss/crackle without pop logic
            const filter = this.ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.value = 800;

            source.connect(filter);
            filter.connect(gainNode);
            source.start();

            // We store the source's "stop" capability differently for buffer sources vs script
            this.nodes[type] = { source, gain: gainNode, type: 'buffer' };
            return;
        }

        if (source) {
            source.connect(gainNode);
            // For ScriptProcessor (deprecated but easy for noise), it runs as long as connected
            this.nodes[type] = { source, gain: gainNode, type: 'script' };
        }
    }

    setVolume(type, value) {
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }

        if (!this.volumes[type]) {
            this.initSound(type);
        }

        // Smooth transition
        this.volumes[type].gain.setTargetAtTime(value, this.ctx.currentTime, 0.1);
    }

    stopAll() {
        Object.values(this.volumes).forEach(gain => {
            if (gain) gain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1);
        });
    }
}

export const soundEngine = new SoundEngine();
