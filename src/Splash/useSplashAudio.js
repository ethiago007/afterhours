import { useEffect, useRef } from "react";

const crossfadeSeconds = 0.85;
const glitchCueSeconds = 0.45;
const maxTransitionWaitMs = 4000;

function createMix(context, glitch, music) {
  const glitchGain = context.createGain();
  const musicGain = context.createGain();
  const analyser = context.createAnalyser();
  musicGain.gain.value = 0;
  analyser.fftSize = 1024;

  context.createMediaElementSource(glitch).connect(glitchGain).connect(analyser).connect(context.destination);
  context.createMediaElementSource(music).connect(musicGain).connect(context.destination);

  return { glitchGain, musicGain, analyser };
}

export default function useSplashAudio() {
  const glitchRef = useRef(null);
  const musicRef = useRef(null);
  const sceneRef = useRef(null);
  const contextRef = useRef(null);
  const mixRef = useRef(null);
  const frameRef = useRef(0);
  const fadeTimerRef = useRef(0);

  useEffect(() => {
    const glitch = glitchRef.current;
    const music = musicRef.current;
    return () => {
      // StrictMode re-runs mount effects with the same media elements.
      if (glitch.isConnected) return;
      glitch.pause();
      music.pause();
      window.cancelAnimationFrame(frameRef.current);
      window.clearTimeout(fadeTimerRef.current);
      contextRef.current?.close().catch(() => {});
    };
  }, []);

  function getContext() {
    const AudioContext = window.AudioContext ?? window.webkitAudioContext;
    if (!AudioContext) return null;

    try {
      contextRef.current ??= new AudioContext();
    } catch {
      return null;
    }
    return contextRef.current;
  }

  function getMix(context) {
    mixRef.current ??= createMix(context, glitchRef.current, musicRef.current);
    return mixRef.current;
  }

  async function trackGlitch() {
    const context = getContext();
    const glitch = glitchRef.current;
    const scene = sceneRef.current;
    if (!context || !scene || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    try {
      await context.resume();
    } catch {
      return;
    }
    if (glitch.paused || !scene.isConnected) return;

    const { analyser } = getMix(context);
    const samples = new Float32Array(analyser.fftSize);
    scene.dataset.audioGlitch = "";
    let previousStrength;
    let previousShift;
    window.cancelAnimationFrame(frameRef.current);

    function update() {
      if (glitch.paused || !scene.isConnected) return;
      analyser.getFloatTimeDomainData(samples);
      let sum = 0;
      for (const sample of samples) sum += sample * sample;
      const rms = Math.sqrt(sum / samples.length);
      const strength = Math.round(Math.min(1, Math.max(0, (rms - 0.015) * 6)) * 100) / 100;
      const direction = Math.floor(glitch.currentTime * 12) % 2 === 0 ? -1 : 1;
      const shift = direction * strength;
      if (strength !== previousStrength || shift !== previousShift) {
        scene.style.setProperty("--glitch-opacity", strength);
        scene.style.setProperty("--glitch-shift", shift);
        previousStrength = strength;
        previousShift = shift;
      }
      frameRef.current = window.requestAnimationFrame(update);
    }

    update();
  }

  function resetGlitch() {
    window.cancelAnimationFrame(frameRef.current);
    const scene = sceneRef.current;
    if (!scene) return;
    delete scene.dataset.audioGlitch;
    scene.style.removeProperty("--glitch-opacity");
    scene.style.removeProperty("--glitch-shift");
  }

  function startIntroSound() {
    const glitch = glitchRef.current;
    getContext()?.resume().catch(() => {});
    if (glitch.paused) {
      glitch.currentTime = glitchCueSeconds;
      glitch.play().catch(() => {});
    }
  }

  function stopIntroSound() {
    window.clearTimeout(fadeTimerRef.current);
    glitchRef.current?.pause();
  }

  function fadeToMusic() {
    const music = musicRef.current;
    const context = getContext();
    const mix = context && getMix(context);
    startIntroSound();

    // Start both tracks inside the click, then fade once OGBA is ready to play.
    fadeTimerRef.current = window.setTimeout(stopIntroSound, maxTransitionWaitMs);
    music.play().then(() => {
      if (!music.isConnected) return;
      if (!mix) {
        stopIntroSound();
        return;
      }

      const start = context.currentTime;
      const end = start + crossfadeSeconds;
      mix.glitchGain.gain.setValueAtTime(1, start);
      mix.glitchGain.gain.linearRampToValueAtTime(0, end);
      mix.musicGain.gain.setValueAtTime(0, start);
      mix.musicGain.gain.linearRampToValueAtTime(1, end);
      window.clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = window.setTimeout(stopIntroSound, crossfadeSeconds * 1000);
    }).catch(stopIntroSound);
  }

  return {
    glitchAudioProps: { ref: glitchRef, onPlaying: trackGlitch, onPause: resetGlitch },
    musicRef,
    sceneRef,
    startIntroSound,
    fadeToMusic,
  };
}
