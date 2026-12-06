import PulseDot from "./PulseDot";

export default function Footer() {
  return (
    <footer className="border-t border-[#373737]">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-[50px] md:py-10">
        <p className="font-['IBM_Plex_Mono',ui-monospace,monospace] text-xs uppercase leading-[1.2] text-[#8a8a8a] md:text-base">
          © 2026 AFTER HOURS. ALL RIGHTS RESERVED.
        </p>
        <div className="flex items-center gap-3.5">
          <PulseDot size="sm" />
          <p className="font-['IBM_Plex_Mono',ui-monospace,monospace] text-xs font-bold uppercase leading-[1.2] text-[#eb1919] md:text-base">
            MADE FOR THE NIGHT.
          </p>
        </div>
      </div>
    </footer>
  );
}