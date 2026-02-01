import OctoSynth from './octo-synth.js';

const startButton = document.querySelector('#start-button');
const stopButton = document.querySelector('#stop-button');
const pitchSlider = document.querySelector('#pitch-slider input');
const pitchNumber = document.querySelector('#pitch-slider .number-box');
const cutoffSlider = document.querySelector('#cutoff-slider input');
const cutoffNumber = document.querySelector('#cutoff-slider .number-box');
const feedbackSlider = document.querySelector('#feedback-slider input');
const feedbackNumber = document.querySelector('#feedback-slider .number-box');
const detuneSlider = document.querySelector('#detune-slider input');
const detuneNumber = document.querySelector('#detune-slider .number-box');
const tempoSlider = document.querySelector('#tempo-slider input');
const tempoNumber = document.querySelector('#tempo-slider .number-box');
const spreadSlider = document.querySelector('#spread-slider input');
const spreadNumber = document.querySelector('#spread-slider .number-box');
const volumeSlider = document.querySelector('#volume-slider input');
const volumeNumber = document.querySelector('#volume-slider .number-box');

const numStrings = 8;
let synth = null;

(function main() {
  startButton.addEventListener('pointerdown', () => {
    if (!synth) {
      const audioContext = new AudioContext();
      const pitch = parseFloat(pitchSlider.value);
      const cutoff = parseFloat(cutoffSlider.value);
      const feedback = parseFloat(feedbackSlider.value);
      const detune = parseFloat(detuneSlider.value);
      const tempo = parseFloat(tempoSlider.value);
      const spread = parseFloat(spreadSlider.value);
      const volume = parseFloat(volumeSlider.value);
      synth = new OctoSynth(audioContext, numStrings, pitch, detune, cutoff, feedback, volume, tempo, spread);

      stopButton.addEventListener('pointerdown', () => synth.stop());

      pitchSlider.addEventListener('input', (event) => {
        const value = parseFloat(event.target.value);
        pitchNumber.innerHTML = value;
        synth.setPitchAndDetune(value, synth.normDetune);
      });

      detuneSlider.addEventListener('input', (event) => {
        const value = parseFloat(event.target.value);
        detuneNumber.innerHTML = value;
        synth.setPitchAndDetune(synth.normPitch, value);
      });

      cutoffSlider.addEventListener('input', (event) => {
        const value = parseFloat(event.target.value);
        cutoffNumber.innerHTML = value;
        synth.setCutoff(value);
      });

      feedbackSlider.addEventListener('input', (event) => {
        const value = parseFloat(event.target.value);
        feedbackNumber.innerHTML = value;
        synth.setFeedback(value);
      });

      tempoSlider.addEventListener('input', (event) => {
        const value = parseFloat(event.target.value);
        tempoNumber.innerHTML = value;
        synth.setTempoAndSpread(value, synth.normSpread);
      });

      spreadSlider.addEventListener('input', (event) => {
        const value = parseFloat(event.target.value);
        spreadNumber.innerHTML = value;
        synth.setTempoAndSpread(synth.normTempo, value);
      });

      volumeSlider.addEventListener('input', (event) => {
        const value = parseFloat(event.target.value);
        volumeNumber.innerHTML = value;
        synth.setVolume(value);
      });
    }

    synth.start();
  });
}) ();
