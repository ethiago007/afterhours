// src/App.jsx
import { lazy, Suspense, useCallback, useState } from "react";
import { preload } from "react-dom";
import Splash from "./Splash/Splash";
import useSplashAudio from "./Splash/useSplashAudio";
import { fullscreenSizes, heroPhoto, portraitMedia } from "./fullscreenPhotos";

const MainContent = lazy(() => import("./MainContent"));
const assets = import.meta.env.BASE_URL;

function App() {
  const [splashPhase, setSplashPhase] = useState("intro");
  const [mainReady, setMainReady] = useState(false);
  const markMainReady = useCallback(() => setMainReady(true), []);
  const { glitchAudioProps, musicRef, sceneRef, startIntroSound, fadeToMusic } = useSplashAudio();
  const hasEntered = splashPhase === "finished";

  function enterSite() {
    fadeToMusic();
    const portrait = window.matchMedia(portraitMedia).matches;
    preload(heroPhoto.src, {
      as: "image",
      imageSrcSet: portrait ? heroPhoto.portraitSrcSet : heroPhoto.srcSet,
      imageSizes: fullscreenSizes,
    });
    setSplashPhase("entering");
  }

  function finishSplash() {
    setSplashPhase("finished");

    const targetId = window.location.hash.slice(1);
    if (targetId) {
      document.getElementById(targetId)?.scrollIntoView();
    }
  }

  return (
    <>
      <audio {...glitchAudioProps} src={`${assets}Glitch.mp3`} autoPlay loop preload="auto" />
      <audio ref={musicRef} src={`${assets}OGBA.mp3`} preload="none" />
      {!hasEntered && (
        <Splash
          sceneRef={sceneRef}
          mainReady={mainReady}
          onInteract={startIntroSound}
          onEnter={enterSite}
          onReveal={() => setSplashPhase((phase) => phase === "entering" ? "revealing" : phase)}
          onFinish={finishSplash}
        />
      )}
      {splashPhase !== "intro" && (
        <Suspense fallback={null}>
          <MainContent
            isRevealed={splashPhase === "revealing" || hasEntered}
            hasEntered={hasEntered}
            onReady={markMainReady}
          />
        </Suspense>
      )}
    </>
  );
}

export default App;
