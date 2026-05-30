import { services } from "../data";
import { Icon } from "./Icons";

export default function Services() {
  return (
    <section id="servicos" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-xs font-600 uppercase tracking-wider text-brand-300">
            <Icon name="spark" className="h-3.5 w-3.5" /> O que fazemos
          </span>
          <h2 className="mt-5 font-display text-3xl font-700 text-white sm:text-4xl">
            Serviços completos de <span className="text-brand-400">TI</span>
          </h2>
          <p className="mt-4 text-slate-400">
            Tudo o que sua casa ou empresa precisa em tecnologia, com atendimento especializado e
            soluções confiáveis.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="reveal group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-400/40"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand-500/10 blur-2xl transition-opacity group-hover:opacity-100 opacity-0" />
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/20 to-brand-700/10 ring-1 ring-brand-500/30">
                <Icon name={s.icon} className="h-7 w-7 text-brand-300" />
              </div>
              <h3 className="mt-5 text-lg font-600 text-white">{s.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
