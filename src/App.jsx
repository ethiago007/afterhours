// src/App.jsx
import { useRef, useState } from "react";
import Splash from "./Splash/Splash";
import CountdownBox from "./Hero/CountdownBox";
import Hero1 from "./Hero/Hero1";
import Hero2 from "./Hero/Hero2";
import Hero3 from "./Hero/Hero3";
import Hero4 from "./Hero/Hero4";
import Hero5 from "./Hero/Hero5";

function App() {
  const [splashPhase, setSplashPhase] = useState("intro");
  const musicRef = useRef(null);
  const hasEntered = splashPhase === "finished";

  function playMusic() {
    musicRef.current?.play().catch(() => {
      // The site can still open if playback fails.
    });
  }

  return (
    <>
      <audio ref={musicRef} src={`${import.meta.env.BASE_URL}OGBA.mp3`} preload="none" />
      {!hasEntered && (
        <Splash
          onEnter={playMusic}
          onReveal={() => setSplashPhase((phase) => phase === "intro" ? "revealing" : phase)}
          onFinish={() => setSplashPhase("finished")}
        />
      )}
      <Hero1 isRevealed={splashPhase !== "intro"} />
      <Hero2 isRevealed={hasEntered}>
        <div className="flex justify-center" inert={!hasEntered}>
          <CountdownBox className="relative z-20" isRevealed={hasEntered} />
        </div>
      </Hero2>
      <Hero3 />
      <Hero4 />
      <Hero5 />
    </>
  );
}

export default App;
