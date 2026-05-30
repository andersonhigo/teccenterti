import { useEffect, useState } from "react";
import { company } from "../data";
import { Icon } from "./Icons";

const links = [
  { href: "#inicio", label: "Início" },
  { href: "#servicos", label: "Serviços" },
  { href: "#sobre", label: "Sobre" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#contato", label: "Contato" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-ink-950/85 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8">
        <a href="#inicio" className="flex items-center gap-3">
          <img
            src="/images/logo.png"
            alt="TecCenterTI"
            className="h-11 w-11 rounded-xl object-cover ring-1 ring-brand-500/40"
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-700 tracking-wide text-white">
              Tec<span className="text-brand-400">Center</span>TI
            </span>
            <span className="text-[10px] font-500 uppercase tracking-[0.25em] text-slate-400">
              Informática
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-500 text-slate-300 transition-colors hover:text-brand-400"
            >
              {l.label}
            </a>
          ))}
          <a
            href={company.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-brand-700 px-5 py-2.5 text-sm font-600 text-white shadow-lg shadow-brand-600/30 transition-all hover:shadow-brand-500/50 hover:brightness-110"
          >
            <Icon name="phone" className="h-4 w-4" />
            Fale conosco
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white lg:hidden"
          aria-label="Menu"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8}>
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-ink-950/95 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          open ? "max-h-96" : "max-h-0 border-t-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-5 py-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-500 text-slate-200 hover:bg-white/5 hover:text-brand-400"
            >
              {l.label}
            </a>
          ))}
          <a
            href={company.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-brand-700 px-5 py-3 text-sm font-600 text-white"
          >
            <Icon name="phone" className="h-4 w-4" /> {company.phoneDisplay}
          </a>
        </div>
      </div>
    </header>
  );
}
