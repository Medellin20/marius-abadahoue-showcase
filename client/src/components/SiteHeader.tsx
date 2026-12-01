import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation } from "@/data/navigation";

export default function SiteHeader({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111113]/95 backdrop-blur-xl">
      <div className="container flex min-h-[74px] flex-wrap items-center justify-between gap-x-6">
        <a
          href="/"
          className="flex items-center gap-3 py-4"
          aria-label="Patati Patata, accueil"
        >
          <span
            aria-hidden="true"
            className="grid h-10 w-10 place-items-center bg-[#9b2d35] font-display text-xl italic text-white"
          >
            P
          </span>
          <span className="font-display text-xl uppercase tracking-wide">
            Patati <span className="text-[#e78d94]">Patata</span>
          </span>
        </a>
        <button
          ref={toggle}
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center border border-white/20 lg:hidden"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-controls="main-navigation"
          aria-expanded={open}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav
          id="main-navigation"
          aria-label="Navigation principale"
          className={`${open ? "block" : "hidden"} w-full border-t border-white/10 pb-3 lg:block lg:w-auto lg:border-0 lg:pb-0`}
        >
          <ul className="flex flex-col lg:flex-row lg:items-center lg:gap-4">
            {navigation.map(({ href, label }) => {
              const active = href === pathname;
              return (
                <li key={href}>
                  <a
                    href={href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block px-2 py-3 text-sm hover:text-[#f4c660] ${active ? "font-bold text-[#f4c660] underline underline-offset-8" : "text-[#e2d8d0]"} ${href === "/reservation" ? "border border-[#9b2d35] lg:px-3" : ""}`}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
