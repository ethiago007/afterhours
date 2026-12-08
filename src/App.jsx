// src/App.jsx
import { useRef, useState } from "react";
import Splash from "./Splash/Splash";
import CountdownBox from "./Hero/CountdownBox";
import Hero1 from "./Hero/Hero1";
import Hero2 from "./Hero/Hero2";
import Hero3 from "./Hero/Hero3";
import Hero4 from "./Hero/Hero4";
import Hero5 from "./Hero/Hero5";
import Hero6 from './Hero/Hero6'
import Footer from './Components/Footer'

function App() {
  const [splashPhase, setSplashPhase] = useState("intro");
  const musicRef = useRef(null);
  const hasEntered = splashPhase === "finished";

  function playMusic() {
    musicRef.current?.play().catch(() => {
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
      <div className="overflow-x-clip bg-[#171717] text-white">
        <div className="flex flex-col gap-20 pt-20 md:gap-36 md:pt-35.5">
          <Hero3 />
          <Hero4 />
          <Hero5 />
          <Hero6 />
        </div>
        <div className="mt-10 md:mt-9.75">
          <Footer />
        </div>
      </div>
    </>
  );
}

export default App;
