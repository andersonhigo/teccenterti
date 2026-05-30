import { company } from "../data";
import { Icon } from "./Icons";

const points = [
  "Atendimento técnico presencial e remoto",
  "Orçamento sem compromisso e transparente",
  "Peças e equipamentos com garantia",
  "Soluções para residências e empresas",
];

export default function About() {
  return (
    <section id="sobre" className="relative py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
        <div className="reveal relative">
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-tr from-brand-600/20 to-transparent blur-2xl" />
          <div className="overflow-hidden rounded-3xl border border-white/10">
            <img
              src="/images/hero-bg.jpg"
              alt="Tecnologia e infraestrutura de TI"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden rounded-2xl border border-white/10 bg-ink-900/90 p-5 backdrop-blur-xl shadow-xl sm:block">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/15 ring-1 ring-brand-500/30">
                <Icon name="shield" className="h-6 w-6 text-brand-300" />
              </div>
              <div>
                <p className="font-display text-base font-700 text-white">Confiança</p>
                <p className="text-xs text-slate-400">Tecnologia que você pode confiar</p>
              </div>
            </div>
          </div>
        </div>

        <div className="reveal">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-xs font-600 uppercase tracking-wider text-brand-300">
            Sobre a {company.name}
          </span>
          <h2 className="mt-5 font-display text-3xl font-700 leading-tight text-white sm:text-4xl">
            Tecnologia próxima, atendimento de verdade
          </h2>
          <p className="mt-5 leading-relaxed text-slate-300">
            Somos uma empresa de informática localizada em{" "}
            <strong className="text-white">{company.city} - {company.state}</strong>, dedicada a
            oferecer soluções tecnológicas completas. Da manutenção do seu computador à infraestrutura
            de rede da sua empresa, cuidamos de cada detalhe com profissionalismo e atenção.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm text-slate-200">
                <span className="mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-brand-500/20 text-brand-300">
                  <Icon name="check" className="h-3.5 w-3.5" />
                </span>
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-9 rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-xs uppercase tracking-wider text-slate-400">CNPJ</p>
            <p className="mt-1 font-display text-lg font-600 text-white">{company.cnpj}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
