import { useEffect } from "react";
import CountdownBox from "./Hero/CountdownBox";
import Hero1 from "./Hero/Hero1";
import Hero2 from "./Hero/Hero2";
import Hero3 from "./Hero/Hero3";
import Hero4 from "./Hero/Hero4";
import Hero5 from "./Hero/Hero5";
import Hero6 from "./Hero/Hero6";
import Footer from "./Components/Footer";

export default function MainContent({ isRevealed, hasEntered, onReady }) {
  useEffect(() => {
    onReady();
  }, [onReady]);

  return (
    <main inert={!hasEntered}>
      <Hero1 isRevealed={isRevealed} />
      <Hero2 isRevealed={hasEntered}>
        <div className="flex justify-center">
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
    </main>
  );
}
