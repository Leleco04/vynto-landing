import type { ReactNode } from "react";

const whatsappUrl = "https://wa.me/5543920001384";

const navLinks = [
  { href: "#funcionalidades", label: "Funcionalidades" },
  { href: "#precos", label: "Preços" },
  { href: "#contato", label: "Contato" },
];

const problems = [
  {
    icon: CalendarIcon,
    title: "Agenda bagunçada",
    description:
      "Consultas anotadas em caderno, WhatsApp e planilha ao mesmo tempo. Sempre falta ou sobra horário.",
  },
  {
    icon: ClipboardIcon,
    title: "Histórico perdido",
    description:
      "Na hora da consulta, o histórico do pet não está disponível. Você depende da memória ou do papel.",
  },
  {
    icon: BellIcon,
    title: "Tutor que esquece",
    description:
      "Sem lembrete automático, o tutor falta à consulta ou atrasa a vacina. Você perde tempo e receita.",
  },
];

const benefits = [
  "Agenda digital com visualização por dia e semana",
  "Prontuário eletrônico completo com histórico do animal",
  "Lembretes automáticos via WhatsApp para tutores",
  "Controle de estoque com alertas de baixo nível",
  "Financeiro: pagamentos, inadimplência e resumo mensal",
  "Dashboard com indicadores em tempo real",
];

const features = [
  {
    icon: CalendarIcon,
    title: "Agenda Digital",
    description: "Calendário visual por dia/semana. Novo agendamento em segundos.",
  },
  {
    icon: FileHeartIcon,
    title: "Prontuário Eletrônico",
    description: "Histórico completo: vacinas, exames, diagnósticos, prescrições.",
  },
  {
    icon: MessageIcon,
    title: "Lembretes WhatsApp",
    description: "Mensagem automática 24h antes da consulta e ao vencer vacina.",
  },
  {
    icon: PackageIcon,
    title: "Gestão de Estoque",
    description: "Controle de medicamentos e produtos com alerta de reposição.",
  },
  {
    icon: WalletIcon,
    title: "Controle Financeiro",
    description: "Registro de pagamentos, inadimplência e faturamento mensal.",
  },
  {
    icon: UsersIcon,
    title: "Multi-usuário",
    description:
      "Acesso para veterinários, recepção e admin com permissões separadas.",
  },
];

const plans = [
  {
    name: "Essencial",
    price: "R$ 97/mês",
    popular: false,
    features: [
      "Agenda digital",
      "Prontuário eletrônico",
      "Cadastro de pacientes",
      "Até 3 usuários",
      "Suporte por e-mail",
    ],
  },
  {
    name: "Profissional",
    price: "R$ 197/mês",
    popular: true,
    features: [
      "Tudo do Essencial",
      "Lembretes automáticos WhatsApp",
      "Controle de estoque",
      "Módulo financeiro completo",
      "Usuários ilimitados",
      "Suporte via WhatsApp prioritário",
    ],
  },
];

const steps = [
  ["Fale com a gente", "Entre em contato pelo WhatsApp"],
  ["Configuramos juntos", "Setup de 30 minutos com seus dados"],
  ["Treine sua equipe", "Treinamento incluído, presencial ou online"],
  ["Use e aproveite", "30 dias grátis para testar sem risco"],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-white">
      <Navbar />
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <FeaturesSection />
      <PricingSection />
      <HowItWorksSection />
      <FinalCta />
      <Footer />
    </main>
  );
}

function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#" className="flex items-center gap-2" aria-label="Vynto início">
          <LogoMark />
          <span className="text-xl font-bold text-vynto-blue">Vynto</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-700 transition hover:text-vynto-blue"
            >
              {link.label}
            </a>
          ))}
        </div>

        <CtaLink className="hidden md:inline-flex">Testar grátis</CtaLink>

        <details className="group relative md:hidden">
          <summary
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-slate-200 text-vynto-blue"
            aria-label="Abrir menu"
          >
            <MenuIcon />
          </summary>
          <div className="absolute right-0 mt-3 w-64 rounded-lg border border-slate-200 bg-white p-3 shadow-soft">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block rounded-md px-3 py-3 text-sm font-medium text-slate-700 hover:bg-vynto-mist"
              >
                {link.label}
              </a>
            ))}
            <CtaLink className="mt-2 flex w-full justify-center">
              Testar grátis
            </CtaLink>
          </div>
        </details>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative pt-28 lg:pt-32">
      <div className="absolute inset-x-0 top-0 -z-10 h-[620px] bg-[linear-gradient(180deg,#F3F7F8_0%,#FFFFFF_78%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-8 lg:grid-cols-[1fr_0.95fr] lg:px-8 lg:pb-24">
        <div className="reveal">
          <p className="mb-4 inline-flex rounded-md bg-white px-3 py-2 text-sm font-semibold text-vynto-green shadow-sm ring-1 ring-emerald-100">
            Gestão completa para sua clínica veterinária
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight text-vynto-ink sm:text-5xl lg:text-6xl">
            Sua clínica veterinária organizada do jeito certo
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Agenda, prontuário, lembretes automáticos no WhatsApp e muito mais.
            Tudo em um sistema simples, feito para clínicas como a sua.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CtaLink className="justify-center px-6 py-4 text-base">
              Testar grátis por 30 dias
            </CtaLink>
            <a
              href="#funcionalidades"
              className="inline-flex items-center justify-center rounded-md border border-vynto-blue px-6 py-4 text-base font-semibold text-vynto-blue transition hover:bg-vynto-mist"
            >
              Ver como funciona
            </a>
          </div>
          <p className="mt-5 text-sm font-medium text-slate-500">
            Sem cartão de crédito · Sem contrato · Cancele quando quiser
          </p>
        </div>

        <DashboardMockup />
      </div>
    </section>
  );
}

function ProblemSection() {
  return (
    <section className="bg-vynto-mist py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading title="Reconhece alguma dessas situações?" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {problems.map((item) => (
            <InfoCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SolutionSection() {
  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <ClinicMockup />
        <div className="reveal">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-vynto-green">
            Solução
          </p>
          <h2 className="mt-3 text-3xl font-bold text-vynto-ink sm:text-4xl">
            O Vynto resolve tudo isso
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Um sistema completo, fácil de usar, que funciona no computador,
            tablet e celular.
          </p>
          <ul className="mt-8 space-y-4">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex gap-3 text-slate-700">
                <CheckIcon className="mt-0.5 h-6 w-6 flex-none text-vynto-green" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section id="funcionalidades" className="scroll-mt-24 bg-white py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          title="Tudo que sua clínica precisa"
          subtitle="Ferramentas essenciais para manter agenda, atendimento e operação em ordem."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item) => (
            <InfoCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section id="precos" className="scroll-mt-24 bg-vynto-mist py-20">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <SectionHeading
          title="Planos simples e transparentes"
          subtitle="Comece grátis por 30 dias. Sem cartão de crédito."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`reveal relative rounded-lg border bg-white p-7 shadow-soft ${
                plan.popular
                  ? "border-vynto-green ring-2 ring-vynto-green/20"
                  : "border-slate-200"
              }`}
            >
              {plan.popular ? (
                <span className="absolute right-5 top-5 rounded-md bg-vynto-green px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  Mais popular
                </span>
              ) : null}
              <h3 className="text-2xl font-bold text-vynto-ink">{plan.name}</h3>
              <p className="mt-4 text-4xl font-bold text-vynto-blue">
                {plan.price}
              </p>
              <ul className="mt-7 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-slate-700">
                    <CheckIcon className="mt-0.5 h-5 w-5 flex-none text-vynto-green" />
                    {feature}
                  </li>
                ))}
              </ul>
              <CtaLink className="mt-8 flex w-full justify-center">
                Começar teste grátis
              </CtaLink>
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-slate-600">
          Dúvidas sobre qual plano escolher?{" "}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-vynto-blue hover:text-vynto-green"
          >
            Fale com a gente no WhatsApp →
          </a>
        </p>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading title="Começar é simples" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, description], index) => (
            <article
              key={title}
              className="reveal rounded-lg border border-slate-200 bg-white p-6"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-vynto-blue text-lg font-bold text-white">
                {index + 1}
              </div>
              <h3 className="mt-5 text-lg font-bold text-vynto-ink">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section id="contato" className="scroll-mt-24 bg-vynto-blue py-20">
      <div className="mx-auto max-w-4xl px-5 text-center lg:px-8">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          Pronto para organizar sua clínica?
        </h2>
        <p className="mt-4 text-lg text-white/80">
          30 dias grátis. Sem burocracia. Cancele quando quiser.
        </p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center justify-center gap-3 rounded-md bg-white px-7 py-4 text-base font-bold text-vynto-blue shadow-soft transition hover:bg-slate-50"
        >
          <WhatsappIcon />
          Falar no WhatsApp agora
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <a href="#" className="flex items-center gap-2">
            <LogoMark />
            <span className="text-xl font-bold text-vynto-blue">Vynto</span>
          </a>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">
            <a href="#funcionalidades" className="hover:text-vynto-blue">
              Funcionalidades
            </a>
            <a href="#precos" className="hover:text-vynto-blue">
              Preços
            </a>
            <a href="#contato" className="hover:text-vynto-blue">
              Contato
            </a>
            <a href="#contato" className="hover:text-vynto-blue">
              Política de Privacidade
            </a>
          </div>
        </div>
        <div className="border-t border-slate-200 pt-6 text-sm leading-7 text-slate-500">
          <p>contato@vynto.app | WhatsApp: (43) 92000-1384</p>
          <p>© 2026 Vynto. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="reveal mx-auto max-w-3xl text-center">
      <h2 className="text-3xl font-bold text-vynto-ink sm:text-4xl">{title}</h2>
      {subtitle ? (
        <p className="mt-4 text-lg leading-8 text-slate-600">{subtitle}</p>
      ) : null}
    </div>
  );
}

function InfoCard({
  icon: Icon,
  title,
  description,
}: {
  icon: IconComponent;
  title: string;
  description: string;
}) {
  return (
    <article className="reveal rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <div className="flex h-12 w-12 items-center justify-center rounded-md bg-vynto-blue/10 text-vynto-blue">
        <Icon />
      </div>
      <h3 className="mt-5 text-lg font-bold text-vynto-ink">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
    </article>
  );
}

function CtaLink({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center rounded-md bg-vynto-green px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#229a55] ${className}`}
    >
      {children}
    </a>
  );
}

function DashboardMockup() {
  return (
    <div className="reveal rounded-lg border border-slate-200 bg-white p-4 shadow-soft">
      <div className="rounded-md bg-vynto-blue p-4 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-white/70">Hoje</p>
            <p className="text-xl font-bold">Agenda da clínica</p>
          </div>
          <span className="rounded-md bg-white/15 px-3 py-2 text-sm font-semibold">
            12 consultas
          </span>
        </div>
      </div>
      <div className="grid gap-4 p-2 pt-5 sm:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-3">
          {[
            ["09:00", "Vacina anual", "Luna · Golden"],
            ["10:30", "Retorno", "Thor · SRD"],
            ["14:00", "Consulta", "Mel · Spitz"],
          ].map(([time, title, pet]) => (
            <div
              key={time}
              className="flex items-center gap-3 rounded-md border border-slate-200 bg-slate-50 p-3"
            >
              <span className="rounded-md bg-vynto-green/12 px-2 py-1 text-xs font-bold text-vynto-green">
                {time}
              </span>
              <div>
                <p className="text-sm font-bold text-vynto-ink">{title}</p>
                <p className="text-xs text-slate-500">{pet}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="grid gap-3">
          <Metric label="Faturamento" value="R$ 8,4k" />
          <Metric label="Vacinas vencendo" value="18" />
          <Metric label="Estoque baixo" value="6 itens" />
        </div>
      </div>
    </div>
  );
}

function ClinicMockup() {
  return (
    <div className="reveal rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <p className="text-sm font-semibold text-vynto-green">Prontuário</p>
          <h3 className="text-xl font-bold text-vynto-ink">Luna Silva</h3>
        </div>
        <span className="rounded-md bg-vynto-blue px-3 py-2 text-sm font-semibold text-white">
          Em atendimento
        </span>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <Metric label="Peso" value="22,4 kg" />
        <Metric label="Idade" value="5 anos" />
        <Metric label="Tutor" value="Marina" />
      </div>
      <div className="mt-5 space-y-3">
        {["Vacina V10 aplicada", "Exame de sangue anexado", "Retorno em 15 dias"].map(
          (item) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-md bg-vynto-mist p-3 text-sm text-slate-700"
            >
              <CheckIcon className="h-5 w-5 flex-none text-vynto-green" />
              {item}
            </div>
          ),
        )}
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-vynto-mist p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <p className="mt-1 text-xl font-bold text-vynto-blue">{value}</p>
    </div>
  );
}

type IconComponent = (props?: { className?: string }) => JSX.Element;

function LogoMark() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 34 34"
      fill="none"
      aria-hidden="true"
      className="flex-none"
    >
      <rect width="34" height="34" rx="8" fill="#0F4C75" />
      <path
        d="M17 9.2v15.6M9.2 17h15.6"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="10.6" cy="10.8" r="2.4" fill="#27AE60" />
      <circle cx="23.4" cy="10.8" r="2.4" fill="#27AE60" />
      <circle cx="11.3" cy="24" r="2" fill="#27AE60" />
      <circle cx="22.7" cy="24" r="2" fill="#27AE60" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 3v3M17 3v3M4 9h16M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ClipboardIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 5h6M9 12h6M9 16h4M8 4h8l1 3H7l1-3ZM6 6h12v13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M18 9a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FileHeartIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14 3v5h5M6 21h12a2 2 0 0 0 2-2V8l-5-5H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 13.7c0-1 .8-1.7 1.7-1.7.6 0 1.1.3 1.4.8.3-.5.8-.8 1.4-.8.9 0 1.7.7 1.7 1.7 0 1.8-3.1 3.4-3.1 3.4s-3.1-1.6-3.1-3.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

function MessageIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 5h16v11H8l-4 4V5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M8 9h8M8 13h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function PackageIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3ZM4.5 8 12 12.2 19.5 8M12 21v-8.8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WalletIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 7h16v12H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h13"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M16 13h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M16 19c0-2.2-1.8-4-4-4s-4 1.8-4 4M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM20 19c0-1.7-1-3.1-2.5-3.7M17 4.3a3.5 3.5 0 0 1 0 6.4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CheckIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="m5 12 4 4L19 6"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WhatsappIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5.2 18.8A9 9 0 1 1 8 20.5L4 21l1.2-2.2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M9 8.8c.2-.5.5-.7.9-.7h.7c.2 0 .4.1.5.3l.8 1.9c.1.3 0 .5-.2.7l-.5.5c.5 1 1.3 1.7 2.3 2.3l.5-.5c.2-.2.5-.3.7-.2l1.9.8c.2.1.3.3.3.5v.7c0 .4-.2.8-.7.9-3.5.8-7.9-3.6-7.2-7.2Z"
        fill="currentColor"
      />
    </svg>
  );
}
