import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Scale,
  Briefcase,
  GraduationCap,
  HeartPulse,
  Percent,
  Users,
  ChevronDown,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/beneficios")({
  head: () => ({
    meta: [
      { title: "Benefícios e Filiação — SISTHCA" },
      { name: "description", content: "Conheça os benefícios exclusivos para associados do SISTHCA e torne-se membro hoje mesmo." },
      { property: "og:title", content: "Benefícios e Filiação — SISTHCA" },
      { property: "og:description", content: "Apoio jurídico, saúde, formação, descontos e muito mais." },
    ],
  }),
  component: BeneficiosPage,
});

const ITEMS = [
  { icon: Scale, title: "Apoio Jurídico Gratuito", text: "Consultoria especializada em direito do trabalho para garantir que seus direitos contratuais sejam respeitados." },
  { icon: Briefcase, title: "Negociação Coletiva", text: "Representação direta em mesas de negociação salarial com as principais associações patronais." },
  { icon: GraduationCap, title: "Formação Contínua", text: "Cursos e workshops certificados para elevar seu perfil profissional no setor." },
  { icon: HeartPulse, title: "Seguro de Saúde", text: "Acesso a planos coletivos com condições significativamente mais vantajosas que o mercado individual." },
  { icon: Percent, title: "Descontos em Parceiros", text: "Rede de convênios em farmácias, livrarias, escolas e lazer com descontos de até 30%." },
  { icon: Users, title: "Apoio Social", text: "Fundo de solidariedade para momentos de dificuldade e auxílio-natalidade para novos membros." },
];

const STEPS = [
  { n: "1", t: "Preenchimento da Ficha", d: "Complete o formulário online com seus dados profissionais." },
  { n: "2", t: "Validação de Documentos", d: "Nossa equipe analisa seu vínculo empregatício e valida sua elegibilidade." },
  { n: "3", t: "Boas-vindas ao Sindicato", d: "Receba sua carteira digital e comece a usufruir imediatamente." },
];

const FAQ = [
  { q: "Quem pode se associar ao SISTHCA?", a: "Pode associar-se qualquer trabalhador que exerça funções nos setores de Turismo, Hotelaria, Restauração, Comércio e Atividades Afins, em regime de contrato individual de trabalho ou prestação de serviços." },
  { q: "Qual o valor da quota mensal?", a: "A quota é simbólica e equivale a uma pequena percentagem do salário base, com descontos para sócios em formação ou desemprego temporário." },
  { q: "O sindicato protege contra demissões arbitrárias?", a: "Sim. Oferecemos apoio jurídico e mediação em qualquer situação de demissão sem justa causa, defendendo o cumprimento da Lei Geral do Trabalho." },
  { q: "Posso cancelar minha filiação a qualquer momento?", a: "Sim. A filiação é totalmente voluntária e o cancelamento pode ser solicitado a qualquer momento sem qualquer penalização." },
];

function BeneficiosPage() {
  return (
    <>
      <section className="gradient-hero">
        <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <Reveal>
            <span className="inline-flex rounded-full border border-primary/30 bg-primary-soft px-3 py-1 text-xs font-medium">
              União e Força Laboral
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
              Fortaleça sua carreira. <br />
              <span className="text-gradient">Torne-se Membro do SISTHCA.</span>
            </h1>
            <p className="mt-4 max-w-xl text-muted-foreground">
              Junte-se a milhares de profissionais dos setores de Turismo, Hotelaria e Comércio.
              Tenha acesso a apoio jurídico especializado, benefícios exclusivos e representação
              sindical ativa.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#filiacao"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft hover:shadow-glow hover:-translate-y-0.5 transition-all"
              >
                Iniciar Adesão Agora <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#beneficios"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold hover:bg-muted"
              >
                Ver Benefícios
              </a>
            </div>
            <div className="mt-6 flex items-center gap-3 text-sm text-muted-foreground">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-7 w-7 rounded-full border-2 border-background bg-gradient-to-br from-primary to-primary/40"
                  />
                ))}
              </div>
              <span>
                <strong className="text-foreground">+5.000 associados</strong> já garantiram seus direitos.
              </span>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&auto=format&fit=crop&q=70"
                alt="Trabalhadores em formação sindical"
                className="aspect-[5/4] w-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl bg-background/95 p-4 shadow-soft backdrop-blur">
                <CheckCircle2 className="h-6 w-6 shrink-0 text-primary" />
                <div>
                  <div className="text-sm font-semibold">Selo de Proteção Laboral</div>
                  <div className="text-xs text-muted-foreground">
                    Reconhecido pelo Ministério do Trabalho e Segurança Social.
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="beneficios" className="bg-surface py-16 lg:py-24">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Por que se associar ao SISTHCA?</h2>
            <p className="mt-3 text-muted-foreground">
              Mais do que uma carteira de membro, oferecemos uma rede de proteção e crescimento
              para você e sua família.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ITEMS.map((it, i) => (
              <Reveal key={it.title} delay={(i % 3) * 80}>
                <div className="card-hover h-full rounded-2xl border border-border bg-card p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <it.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold">{it.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{it.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16 lg:py-24">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Processo de Adesão</h2>
            <p className="mt-3 text-muted-foreground">
              Tornar-se membro é simples e rápido. Siga estes três passos fundamentais.
            </p>
            <ol className="mt-8 space-y-5">
              {STEPS.map((s) => (
                <li key={s.n} className="flex gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                    {s.n}
                  </div>
                  <div>
                    <h4 className="font-semibold">{s.t}</h4>
                    <p className="text-sm text-muted-foreground">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-2xl border border-primary/30 bg-primary-soft/60 p-7">
              <div className="h-1 w-12 rounded-full bg-primary" />
              <p className="mt-4 font-display text-xl font-semibold leading-snug">
                "O sindicato foi fundamental quando precisei de orientação sobre minha licença
                maternidade. Senti-me segura e amparada."
              </p>
              <div className="mt-5 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-primary/40" />
                <div>
                  <div className="font-semibold text-sm">Maria Silva</div>
                  <div className="text-xs text-muted-foreground">Recepcionista Hoteleira, Associada desde 2018</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection />

      <section id="filiacao" className="container-page pb-20">
        <Reveal>
          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary/70 p-8 text-primary-foreground sm:p-14">
            <div className="grid items-center gap-8 lg:grid-cols-2">
              <div>
                <h2 className="font-display text-3xl font-bold sm:text-4xl">
                  Pronto para fazer parte da maior rede de proteção laboral do setor?
                </h2>
                <p className="mt-3 opacity-90">
                  Sua segurança e crescimento profissional começam com uma decisão. Junte-se ao
                  SISTHCA hoje mesmo.
                </p>
              </div>
              <div className="text-center">
                <Link
                  to="/contacto"
                  className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground shadow-soft hover:-translate-y-0.5 transition-all"
                >
                  Quero me associar agora <ArrowRight className="h-4 w-4" />
                </Link>
                <p className="mt-3 text-xs opacity-80">Processo 100% digital e seguro.</p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function FaqSection() {
  return (
    <section className="bg-surface py-16 lg:py-24">
      <div className="container-page max-w-3xl">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Dúvidas Frequentes</h2>
          <p className="mt-2 text-muted-foreground">Tudo o que você precisa saber antes de se juntar a nós.</p>
        </Reveal>
        <div className="mt-10 space-y-3">
          {FAQ.map((f, i) => (
            <FaqItem key={f.q} {...f} delay={i * 60} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqItem({ q, a, delay = 0 }: { q: string; a: string; delay?: number }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal delay={delay}>
      <div className="rounded-2xl border border-border bg-card">
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
        >
          <span className="font-medium">{q}</span>
          <ChevronDown
            className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300 ${
              open ? "rotate-180 text-primary" : ""
            }`}
          />
        </button>
        <div
          className={`grid overflow-hidden transition-[grid-template-rows] duration-400 ease-out ${
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <p className="px-5 pb-5 text-sm text-muted-foreground">{a}</p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
