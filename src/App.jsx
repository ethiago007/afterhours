// src/App.jsx
import { useRef, useState } from "react";
import Splash from "./Splash/Splash";
import CountdownBox from "./Hero/CountdownBox";
import Hero1 from "./Hero/Hero1";
import Hero2 from "./Hero/Hero2";

function App() {
  const [splashPhase, setSplashPhase] = useState("intro");
  const musicRef = useRef(null);
  const hasEntered = splashPhase === "finished";

  function playMusic() {
    musicRef.current?.play().catch(() => {
      // The site can still open if playback fails.
    });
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
      <audio ref={musicRef} src={`${import.meta.env.BASE_URL}OGBA.mp3`} preload="none" />
      {!hasEntered && (
        <Splash
          onEnter={playMusic}
          onReveal={() => setSplashPhase((phase) => phase === "intro" ? "revealing" : phase)}
          onFinish={finishSplash}
        />
      )}
      <Hero1 isRevealed={splashPhase !== "intro"} />
      <Hero2 isRevealed={hasEntered}>
        <div className="flex justify-center" inert={!hasEntered}>
          <CountdownBox className="relative z-20" isRevealed={hasEntered} />
        </div>
      </Hero2>
      <div id="events" tabIndex={-1} />
      <div id="community" tabIndex={-1} />
      <div id="waitlist" tabIndex={-1} />
    </>
  );
}

export default App;
