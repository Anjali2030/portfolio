"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { socials } from "@/lib/socials";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "/research", label: "Research", page: true },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      // Section tracking and progress bar only apply on the homepage
      if (!isHome) return;

      const max =
        document.documentElement.scrollHeight - window.innerHeight;

      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);

      let current = "";

      for (const link of links) {
        if (link.page) continue;

        const element = document.querySelector(link.href);

        if (
          element &&
          element.getBoundingClientRect().top < window.innerHeight * 0.4
        ) {
          current = link.href;
        }
      }

      setActive(current);
    };

    // Run once after mount, in a callback instead of synchronously
    // inside the effect body (this satisfies react-hooks/set-state-in-effect)
    const frame = requestAnimationFrame(onScroll);

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [isHome]);

  // Derived values: off the homepage there is no active section or progress
  const shownActive = isHome ? active : "";
  const shownProgress = isHome ? progress : 0;

  const closeMenu = () => setOpen(false);

  return (
    <header className={`header ${scrolled || open ? "scrolled" : ""}`}>
      <div className="wrap header-in">

        <a
          href={isHome ? "#top" : "/"}
          className="brand"
          aria-label="Anjali Pawar, home"
          onClick={closeMenu}
        >
          <b>AP</b>
          <span>Anjali Pawar</span>
        </a>

        <nav
          className={`nav ${open ? "open" : ""}`}
          aria-label="Main"
        >
          {links.map((link) => {
            const finalHref = link.page
              ? link.href
              : isHome
                ? link.href
                : `/${link.href}`;

            const isActive = link.page
              ? pathname === link.href
              : isHome && shownActive === link.href;

            return (
              <a
                key={link.href}
                href={finalHref}
                className={isActive ? "active" : ""}
                onClick={closeMenu}
              >
                {link.label}
              </a>
            );
          })}

          <a
            className="btn small"
            href="/Anjali_Pawar_Resume.pdf"
            download
            onClick={closeMenu}
          >
            Resume
          </a>

          {socials.length > 0 && (
            <div className="socials" aria-label="Profiles">
              {socials.map((s) => (
                <a
                  key={s.label}
                  className="sbtn"
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label} (opens in a new tab)`}
                  title={s.label}
                >
                  {s.short}
                </a>
              ))}
            </div>
          )}
        </nav>

        <ThemeToggle />

        <button
          className="burger"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <i />
          <i />
          <i />
        </button>
      </div>

      <div
        className="progress"
        style={{ transform: `scaleX(${shownProgress})` }}
      />
    </header>
  );
}
