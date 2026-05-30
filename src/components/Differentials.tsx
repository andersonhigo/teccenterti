import { differentials } from "../data";
import { Icon } from "./Icons";

export default function Differentials() {
  return (
    <section id="diferenciais" className="relative py-20 lg:py-28">
      <div className="absolute inset-0 -z-10 grid-bg opacity-30" />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-xs font-600 uppercase tracking-wider text-brand-300">
            Por que escolher
          </span>
          <h2 className="mt-5 font-display text-3xl font-700 text-white sm:text-4xl">
            Nossos <span className="text-brand-400">diferenciais</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {differentials.map((d, i) => (
            <div
              key={d.title}
              className="reveal relative rounded-2xl border border-white/10 bg-ink-900/50 p-7 transition-colors hover:border-brand-400/40"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <span className="font-display text-3xl font-800 text-brand-500/40">
                0{i + 1}
              </span>
              <h3 className="mt-3 text-lg font-600 text-white">{d.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{d.desc}</p>
            </div>
          ))}
        </div>

        <div className="reveal mt-16 overflow-hidden rounded-3xl border border-brand-500/30 bg-gradient-to-r from-brand-700/30 via-ink-900/40 to-ink-900/40 p-8 text-center sm:p-12">
          <div className="absolute" />
          <Icon name="spark" className="mx-auto h-8 w-8 text-brand-300" />
          <h3 className="mt-4 font-display text-2xl font-700 text-white sm:text-3xl">
            Precisa de ajuda com tecnologia?
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">
            Fale agora com nossa equipe e receba um atendimento rápido e personalizado.
          </p>
        </div>
      </div>
    </section>
  );
}
