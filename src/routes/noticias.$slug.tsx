import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Calendar, Clock, Share2, User } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { NEWS } from "@/data/news";

export const Route = createFileRoute("/noticias/$slug")({
  loader: ({ params }) => {
    const item = NEWS.find((n) => n.slug === params.slug);
    if (!item) throw notFound();
    return { item };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.item.title} — SISTHCA` },
          { name: "description", content: loaderData.item.excerpt },
          { property: "og:title", content: loaderData.item.title },
          { property: "og:description", content: loaderData.item.excerpt },
          { property: "og:image", content: loaderData.item.image },
          { name: "twitter:image", content: loaderData.item.image },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="container-page py-24 text-center">
      <h1 className="font-display text-3xl font-bold">Notícia não encontrada</h1>
      <Link to="/noticias" className="mt-4 inline-flex text-primary">Voltar para Notícias</Link>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="container-page py-24 text-center">
      <h1 className="font-display text-2xl font-bold">Algo correu mal</h1>
      <p className="mt-2 text-muted-foreground">{error.message}</p>
    </div>
  ),
  component: NoticiaPage,
});

function NoticiaPage() {
  const { item } = Route.useLoaderData();
  const idx = NEWS.findIndex((n) => n.slug === item.slug);
  const prev = idx > 0 ? NEWS[idx - 1] : null;
  const next = idx < NEWS.length - 1 ? NEWS[idx + 1] : null;
  const related = NEWS.filter((n) => n.slug !== item.slug).slice(0, 4);

  return (
    <>
      <div className="relative">
        <div className="aspect-[21/9] max-h-[460px] w-full overflow-hidden">
          <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        </div>
      </div>

      <article className="container-page -mt-10 grid gap-10 pb-16 lg:grid-cols-[1fr_320px] lg:-mt-16">
        <Reveal>
          <div className="rounded-3xl border border-border bg-card p-6 sm:p-10">
            <Link
              to="/noticias"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" /> Voltar para todas as notícias
            </Link>
            <span className="mt-4 inline-flex rounded-full bg-primary-soft px-3 py-1 text-xs font-medium">
              {item.category}
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
              {item.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><User className="h-4 w-4" /> {item.author}</span>
              <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {item.date}</span>
              <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" /> 6 min de leitura</span>
            </div>
            <div className="prose mt-8 max-w-none space-y-4 text-base leading-relaxed text-foreground">
              {item.body.map((p: string, i: number) => (
                <p key={i}>{p}</p>
              ))}
              <blockquote className="rounded-2xl border-l-4 border-primary bg-primary-soft/50 p-5 font-display text-lg italic">
                "O turismo é o novo petróleo de Angola. A nossa hospitalidade é o recurso mais
                valioso que temos."
                <footer className="mt-2 text-sm not-italic text-muted-foreground">
                  — Dr. António Cabral, Analista Sénior de Turismo
                </footer>
              </blockquote>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
              <div className="flex flex-wrap gap-2">
                {[item.category, "Angola 2024", "Sindicato"].map((t) => (
                  <span key={t} className="rounded-full border border-border px-3 py-1 text-xs">{t}</span>
                ))}
              </div>
              <button className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-muted">
                <Share2 className="h-4 w-4" /> Compartilhar
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {prev && (
              <Link
                to="/noticias/$slug"
                params={{ slug: prev.slug }}
                className="card-hover rounded-2xl border border-border bg-card p-5"
              >
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Notícia anterior</div>
                <div className="mt-1 font-semibold line-clamp-2">{prev.title}</div>
              </Link>
            )}
            {next && (
              <Link
                to="/noticias/$slug"
                params={{ slug: next.slug }}
                className="card-hover rounded-2xl border border-border bg-card p-5 text-right sm:col-start-2"
              >
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Próxima notícia</div>
                <div className="mt-1 font-semibold line-clamp-2">{next.title}</div>
              </Link>
            )}
          </div>
        </Reveal>

        <aside className="space-y-6">
          <Reveal delay={120}>
            <div className="rounded-2xl border border-primary/30 bg-primary-soft/60 p-6">
              <h4 className="font-display text-lg font-bold">Boletim Informativo</h4>
              <p className="mt-1 text-sm text-muted-foreground">
                Receba as últimas atualizações sindicais.
              </p>
              <form onSubmit={(e) => e.preventDefault()} className="mt-4 space-y-2">
                <input
                  type="email"
                  placeholder="O seu e-mail profissional"
                  className="w-full rounded-full border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
                />
                <button className="w-full rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:shadow-glow">
                  Subscrever Agora
                </button>
              </form>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div className="rounded-2xl border border-border bg-card p-6">
              <h4 className="text-sm font-semibold uppercase tracking-wider">Notícias Relacionadas</h4>
              <ul className="mt-4 space-y-4">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      to="/noticias/$slug"
                      params={{ slug: r.slug }}
                      className="group block"
                    >
                      <div className="text-xs uppercase tracking-wider text-primary">{r.category}</div>
                      <div className="mt-0.5 text-sm font-semibold leading-snug group-hover:text-primary">
                        {r.title}
                      </div>
                      <div className="text-xs text-muted-foreground">{r.date}</div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={240}>
            <Link
              to="/contacto"
              className="block rounded-2xl border border-border bg-gradient-to-br from-primary-soft to-background p-6 transition-all hover:-translate-y-0.5 hover:shadow-glow"
            >
              <div className="font-display text-lg font-bold">Precisa de apoio jurídico sindical?</div>
              <div className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Saiba Mais <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          </Reveal>
        </aside>
      </article>
    </>
  );
}
