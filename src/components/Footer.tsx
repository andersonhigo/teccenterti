import { company } from "../data";
import { Icon } from "./Icons";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-950 py-12">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt="TecCenterTI"
                className="h-11 w-11 rounded-xl object-cover ring-1 ring-brand-500/40"
              />
              <span className="font-display text-lg font-700 text-white">
                Tec<span className="text-brand-400">Center</span>TI
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Soluções em informática, suporte técnico e tecnologia em {company.cityState}.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-600 uppercase tracking-wider text-white">Navegação</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li><a href="#inicio" className="hover:text-brand-400">Início</a></li>
              <li><a href="#servicos" className="hover:text-brand-400">Serviços</a></li>
              <li><a href="#sobre" className="hover:text-brand-400">Sobre</a></li>
              <li><a href="#contato" className="hover:text-brand-400">Contato</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-600 uppercase tracking-wider text-white">Contato</h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Icon name="phone" className="h-4 w-4 text-brand-400" />
                <a href={company.tel} className="hover:text-brand-400">{company.phoneDisplay}</a>
              </li>
              <li className="flex items-center gap-2">
                <Icon name="pin" className="h-4 w-4 text-brand-400" />
                {company.cityState}
              </li>
              <li className="text-xs text-slate-500">CNPJ: {company.cnpj}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {company.name}. Todos os direitos reservados.</p>
          <p>Feito com tecnologia em Penedo - AL</p>
        </div>
      </div>
    </footer>
  );
}
