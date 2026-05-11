import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Shield,
  Briefcase,
  Users,
  Scale,
  HeartPulse,
  Home,
  GraduationCap,
  LifeBuoy,
  ShieldCheck,
  Sparkles,
  Building2,
  ShoppingBag,
  ChevronRight,
} from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import logo from "@/assets/logo-sisthca.png";
import { NEWS } from "@/data/news";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SISTHCA — A força do trabalhador em Angola" },
      {
        name: "description",
        content:
          "O SISTHCA representa a dignidade e o progresso dos profissionais de Turismo, Hotelaria, Comércio e Afins em Angola.",
      },
    ],
  }),
  component: HomePage,
});

const STATS = [
  { value: "18.500+", label: "Associados Ativos" },
  { value: "25+", label: "Anos de História" },
  { value: "140+", label: "Acordos Coletivos" },
  { value: "12", label: "Delegacias Regionais" },
];

const PILLARS = [
  {
    icon: Shield,
    title: "Defesa de Direitos",
    text: "Atuação jurídica constante para garantir o cumprimento da Lei Geral do Trabalho e proteção contra abusos no setor hoteleiro e comercial.",
  },
  {
    icon: Briefcase,
    title: "Valorização Profissional",
    text: "Promoção de cursos de capacitação e workshops para elevar o padrão dos serviços turísticos em Angola, gerando melhores salários.",
  },
  {
    icon: Users,
    title: "Unidade Sindical",
    text: "Uma rede de solidariedade e apoio mútuo, fortalecendo a voz do trabalhador perante as entidades patronais e o Governo.",
  },
];

const BENEFITS = [
  { icon: Scale, title: "Assistência Jurídica", text: "Suporte total em causas trabalhistas." },
  { icon: HeartPulse, title: "Plano de Saúde", text: "Convênios com as melhores clínicas." },
  { icon: Home, title: "Colônia de Férias", text: "Descontos em lazer para sua família." },
  { icon: GraduationCap, title: "Bolsas de Estudo", text: "Parcerias com centros de formação." },
  { icon: LifeBuoy, title: "Auxílio Desemprego", text: "Suporte financeiro temporário." },
  { icon: ShieldCheck, title: "Seguro de Vida", text: "Tranquilidade garantida para você." },
  { icon: Sparkles, title: "Descontos Lazer", text: "Cinema e eventos com preços reduzidos." },
  { icon: ShoppingBag, title: "Rede de Compras", text: "Vantagens em lojas conveniadas." },
];

function HomePage() {
  const recentNews = NEWS.slice(0, 3);
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden gradient-hero">
        <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-28">
          <div className="reveal-slow">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary-soft px-3 py-1 text-xs font-medium text-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              Unidos pelo Futuro do Trabalho
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] text-ink sm:text-5xl lg:text-6xl">
              A força do trabalhador em <span className="text-gradient">Angola.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              O SISTHCA representa a dignidade e o progresso dos profissionais de Turismo,
              Hotelaria, Comércio e Afins. Juntos, construímos um mercado mais justo e próspero.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/beneficios"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft hover:shadow-glow hover:-translate-y-0.5 transition-all"
              >
                Filiar-se ao Sindicato <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/sobre"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold hover:bg-muted transition-all"
              >
                Conhecer Nossas Conquistas
              </Link>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div
              className="absolute -inset-8 -z-10 rounded-[40%] bg-primary/10 blur-3xl"
              aria-hidden
            />
            <img
              src={logo}
              alt="Logotipo SISTHCA"
              className="h-64 w-64 sm:h-80 sm:w-80 lg:h-[420px] lg:w-[420px] object-contain drop-shadow-xl"
              style={{ animation: "float 7s ease-in-out infinite" }}
            />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-border bg-surface">
        <div className="container-page grid grid-cols-2 gap-6 py-10 sm:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="text-center">
              <div className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
                {s.value}
              </div>
              <div className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {s.label}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PILLARS */}
      <section className="container-page py-16 lg:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Destaque Institucional</h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-primary" />
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <div className="card-hover h-full rounded-2xl border border-border bg-card p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <p.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Benefícios de ser Associado</h2>
            <p className="mt-3 text-muted-foreground">
              Além da representação forte, o SISTHCA oferece uma rede completa de vantagens para
              você e sua família.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((b, i) => (
              <Reveal key={b.title} delay={(i % 4) * 80}>
                <div className="card-hover h-full rounded-2xl border border-border bg-card p-6 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-soft text-primary">
                    <b.icon className="h-5 w-5" />
                  </div>
                  <h4 className="mt-4 font-semibold">{b.title}</h4>
                  <p className="mt-1 text-xs text-muted-foreground">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/beneficios"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium hover:bg-muted transition-all"
            >
              Ver Catálogo Completo de Benefícios <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* RECENT NEWS */}
      <section className="container-page py-16 lg:py-24">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Notícias Recentes</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Fique por dentro das atualizações do setor.
            </p>
          </div>
          <Link
            to="/noticias"
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-muted"
          >
            Ver todas <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {recentNews.map((n, i) => (
            <Reveal key={n.slug} delay={i * 100}>
              <Link
                to="/noticias/$slug"
                params={{ slug: n.slug }}
                className="group card-hover block overflow-hidden rounded-2xl border border-border bg-card"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={n.image}
                    alt={n.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span className="inline-flex rounded-full bg-primary-soft px-2.5 py-0.5 text-[11px] font-medium text-foreground">
                    {n.category}
                  </span>
                  <h3 className="mt-3 font-display text-base font-bold leading-snug">{n.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{n.date}</p>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{n.excerpt}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-page pb-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary-soft via-background to-background p-8 text-center sm:p-14">
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-primary/15 blur-3xl" />
            <div className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />
            <Building2 className="mx-auto h-10 w-10 text-primary" />
            <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
              Pronto para fortalecer nossa união?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              Junte-se a milhares de trabalhadores que já garantiram seus direitos e benefícios.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/beneficios"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft hover:shadow-glow hover:-translate-y-0.5 transition-all"
              >
                Preencher Formulário de Filiação
              </Link>
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold hover:bg-muted"
              >
                Falar com um Consultor
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
