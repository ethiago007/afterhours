import { useId, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import "./Navbar.css";

const assets = import.meta.env.BASE_URL;
const links = [
  { href: "#experience", label: "The Experience" },
  { href: "#events", label: "Events" },
  { href: "#waitlist", label: "Waitlist" },
  { href: "#community", label: "Community" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef(null);

  function closeMenu() {
    setIsOpen(false);
  }

  function handleKeyDown(event) {
    if (event.key !== "Escape" || !isOpen) return;

    closeMenu();
    toggleRef.current?.focus();
  }

  return (
    <nav className="navbar" aria-label="Main navigation" onKeyDown={handleKeyDown}>
      <a className="navbar__brand" href="#home" onClick={closeMenu}>
        <picture>
          <source media="(width < 64rem)" srcSet={`${assets}mobilelogo.webp`} width={27} height={91} />
          <img className="navbar__logo" src={`${assets}logo.webp`} alt="After Hours" width={546} height={117} decoding="async" />
        </picture>
      </a>

      <button
        ref={toggleRef}
        className="navbar__toggle"
        type="button"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="navbar__menu-icon" aria-hidden="true" />
      </button>

      <div className="navbar__menu" id={menuId} data-open={isOpen}>
        <ul className="navbar__links">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a className="navbar__link" href={href} onClick={closeMenu}>{label}</a>
            </li>
          ))}
        </ul>

        <a
          className="navbar__join"
          href="https://chat.whatsapp.com/LxqTr5jtYgx5y7YveI4c4S?s=cl&amp;p=i&amp;iam=2"
          onClick={closeMenu}
        >
          Join the Community
          <ArrowUpRight className="navbar__arrow" size="1.5em" aria-hidden="true" />
        </a>
      </div>
    </nav>
  );
}
