import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Target, Eye, Heart, Award, Calendar } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "O Sindicato — SISTHCA" },
      { name: "description", content: "Conheça a história, missão, visão e valores do SISTHCA, defendendo trabalhadores em Angola desde 1995." },
      { property: "og:title", content: "O Sindicato — SISTHCA" },
      { property: "og:description", content: "História, missão, visão e valores do SISTHCA." },
    ],
  }),
  component: SobrePage,
});

const TIMELINE = [
  { year: "1995", title: "Fundação", text: "Nasce o SISTHCA com 200 trabalhadores fundadores." },
  { year: "2003", title: "Primeira Convenção", text: "Assinatura do primeiro acordo coletivo nacional." },
  { year: "2012", title: "Expansão Regional", text: "Abertura de 12 delegacias em todo o território." },
  { year: "2024", title: "Era Digital", text: "Lançamento da plataforma digital de associados." },
];

const VALUES = [
  { icon: Target, title: "Missão", text: "Defender, representar e valorizar os trabalhadores dos serviços turísticos, hoteleiros, comércio e afins em Angola." },
  { icon: Eye, title: "Visão", text: "Ser referência de unidade sindical responsável, moderna e próxima do trabalhador angolano." },
  { icon: Heart, title: "Valores", text: "Independência, transparência, solidariedade e compromisso com a dignidade laboral." },
];

function SobrePage() {
  return (
    <>
      <section className="gradient-hero">
        <div className="container-page py-16 lg:py-24">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Sobre o SISTHCA</p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
              Quem constrói Angola merece <span className="text-gradient">representação digna</span>.
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Há quase três décadas defendemos a classe trabalhadora dos serviços turísticos,
              hoteleiros, comércio e afins. Da negociação coletiva ao apoio jurídico, somos a voz
              que une e protege.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-page py-16 lg:py-24">
        <div className="grid gap-6 md:grid-cols-3">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 100}>
              <div className="card-hover h-full rounded-2xl border border-border bg-card p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <v.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold">{v.title}</h3>
                <p className="mt-2 text-muted-foreground">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-surface py-16 lg:py-24">
        <div className="container-page">
          <Reveal className="text-center">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Nossa Trajetória</h2>
            <p className="mt-2 text-muted-foreground">Marcos que escreveram nossa história.</p>
          </Reveal>

          <div className="relative mt-12">
            <div className="absolute left-4 top-0 h-full w-px bg-border md:left-1/2" />
            <div className="space-y-10">
              {TIMELINE.map((t, i) => (
                <Reveal
                  key={t.year}
                  delay={i * 80}
                  className={`relative flex flex-col gap-4 md:flex-row md:items-center ${
                    i % 2 === 0 ? "md:justify-start" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="absolute left-4 top-2 h-3 w-3 -translate-x-1/2 rounded-full bg-primary ring-4 ring-primary/20 md:left-1/2" />
                  <div className="ml-10 md:ml-0 md:w-1/2 md:px-10">
                    <div className="card-hover rounded-2xl border border-border bg-card p-6">
                      <div className="flex items-center gap-2 text-primary">
                        <Calendar className="h-4 w-4" />
                        <span className="font-display text-2xl font-bold">{t.year}</span>
                      </div>
                      <h4 className="mt-1 font-semibold">{t.title}</h4>
                      <p className="mt-1 text-sm text-muted-foreground">{t.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-16 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Conquistas que <span className="text-gradient">transformam vidas</span>
            </h2>
            <p className="mt-3 text-muted-foreground">
              Cada vitória é resultado da união entre milhares de trabalhadores e uma direção
              comprometida com a dignidade laboral.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Reajuste real de salários acima da inflação por 8 anos consecutivos",
                "Implementação do plano de saúde estendido às famílias",
                "Mais de 5.000 ações jurídicas vencidas em favor de associados",
                "Programa de bolsas para 1.200 filhos de trabalhadores",
              ].map((c) => (
                <li key={c} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm">{c}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={150}>
            <div className="relative">
              <div className="absolute -inset-6 -z-10 rounded-[32px] bg-primary/10 blur-2xl" />
              <div className="grid grid-cols-2 gap-4">
                {[
                  { v: "18.5K+", l: "Associados" },
                  { v: "29", l: "Anos de luta" },
                  { v: "140+", l: "Acordos" },
                  { v: "12", l: "Delegacias" },
                ].map((s) => (
                  <div key={s.l} className="card-hover rounded-2xl border border-border bg-card p-6 text-center">
                    <Award className="mx-auto h-6 w-6 text-primary" />
                    <div className="mt-2 font-display text-3xl font-extrabold">{s.v}</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/beneficios"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft hover:shadow-glow hover:-translate-y-0.5 transition-all"
          >
            Quero fazer parte
          </Link>
        </div>
      </section>
    </>
  );
}
