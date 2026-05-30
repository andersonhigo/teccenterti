import { useState } from "react";
import { company } from "../data";
import { Icon, WhatsAppIcon } from "./Icons";

const cards = [
  {
    icon: "phone",
    title: "Telefone / WhatsApp",
    value: company.phoneDisplay,
    href: company.tel,
  },
  {
    icon: "pin",
    title: "Localização",
    value: company.cityState,
    href: "https://www.google.com/maps/search/Penedo+Alagoas",
  },
  {
    icon: "clock",
    title: "Atendimento",
    value: "Seg a Sáb • 08h às 18h",
    href: undefined,
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Olá! Meu nome é ${form.name || "—"}. ${
      form.message || "Gostaria de mais informações."
    } ${form.phone ? `Meu telefone: ${form.phone}` : ""}`;
    window.open(`${company.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section id="contato" className="relative py-20 lg:py-28">
      <div className="absolute left-1/2 top-0 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-600/15 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-xs font-600 uppercase tracking-wider text-brand-300">
            Contato
          </span>
          <h2 className="mt-5 font-display text-3xl font-700 text-white sm:text-4xl">
            Vamos conversar
          </h2>
          <p className="mt-4 text-slate-400">
            Envie sua mensagem e retornaremos o mais rápido possível pelo WhatsApp.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* Info cards */}
          <div className="reveal flex flex-col gap-5">
            {cards.map((c) => {
              const inner = (
                <div className="flex items-center gap-4">
                  <div className="inline-flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-brand-500/15 ring-1 ring-brand-500/30">
                    <Icon name={c.icon} className="h-6 w-6 text-brand-300" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">{c.title}</p>
                    <p className="mt-0.5 font-600 text-white">{c.value}</p>
                  </div>
                </div>
              );
              return c.href ? (
                <a
                  key={c.title}
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 transition-colors hover:border-brand-400/40"
                >
                  {inner}
                </a>
              ) : (
                <div key={c.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  {inner}
                </div>
              );
            })}

            <a
              href={company.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-6 py-4 font-600 text-[#062a16] transition-transform hover:scale-[1.02]"
            >
              <WhatsAppIcon className="h-6 w-6" />
              Chamar no WhatsApp
            </a>
          </div>

          {/* Form */}
          <form
            onSubmit={submit}
            className="reveal rounded-3xl border border-white/10 bg-ink-900/60 p-7 backdrop-blur-xl sm:p-9"
          >
            <div className="grid gap-5">
              <div>
                <label className="mb-1.5 block text-sm font-500 text-slate-300">Nome</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Seu nome"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-brand-400 focus:bg-white/[0.07]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-500 text-slate-300">Telefone</label>
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="(82) 9 0000-0000"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-brand-400 focus:bg-white/[0.07]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-500 text-slate-300">Mensagem</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={4}
                  placeholder="Como podemos ajudar?"
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-brand-400 focus:bg-white/[0.07]"
                />
              </div>
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-brand-700 px-6 py-3.5 text-sm font-600 text-white shadow-lg shadow-brand-600/30 transition-all hover:brightness-110"
              >
                Enviar mensagem
                <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
