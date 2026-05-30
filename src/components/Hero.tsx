import { company, stats } from "../data";
import { Icon } from "./Icons";

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
      {/* Background layers */}
      <div className="absolute inset-0 -z-20">
        <img
          src="/images/hero-bg.jpg"
          alt=""
          className="h-full w-full object-cover opacity-40"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink-950/70 via-ink-950/85 to-ink-950" />
      <div className="absolute inset-0 -z-10 grid-bg opacity-60" />
      <div className="absolute left-1/2 top-10 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-500/20 blur-[120px] animate-glow" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-xs font-600 uppercase tracking-wider text-brand-300">
            <Icon name="pin" className="h-3.5 w-3.5" />
            {company.cityState}
          </span>

          <h1 className="mt-6 font-display text-4xl font-800 leading-[1.05] text-white sm:text-5xl lg:text-6xl">
            Soluções em <span className="text-gradient">Informática</span> para o seu negócio
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            A <strong className="text-white">TecCenterTI</strong> oferece manutenção, redes, suporte
            técnico e venda de equipamentos com agilidade e tecnologia de ponta em Penedo e região.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={company.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-brand-700 px-7 py-3.5 text-sm font-600 text-white shadow-xl shadow-brand-600/30 transition-all hover:brightness-110"
            >
              Solicitar orçamento
              <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-600 text-white backdrop-blur transition-colors hover:border-brand-400/50 hover:bg-white/10"
            >
              Nossos serviços
            </a>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-2xl font-700 text-brand-400 sm:text-3xl">{s.value}</dt>
                <dd className="mt-1 text-xs text-slate-400">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Logo showcase */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-sm">
            <div className="absolute inset-0 animate-glow rounded-[2rem] bg-brand-500/30 blur-3xl" />
            <div className="relative animate-float rounded-[2rem] border border-white/10 bg-ink-900/60 p-6 backdrop-blur-xl shadow-2xl shadow-brand-900/40">
              <img
                src="/images/logo.png"
                alt="TecCenterTI - Informática & Soluções"
                className="w-full rounded-2xl"
              />
              <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <div className="flex items-center gap-2 text-sm text-slate-200">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_2px] shadow-emerald-400/60" />
                  Disponível agora
                </div>
                <span className="font-display text-sm font-600 text-brand-300">{company.phoneDisplay}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
