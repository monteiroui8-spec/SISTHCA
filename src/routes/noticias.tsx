import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Bell, Filter, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { NEWS } from "@/data/news";

export const Route = createFileRoute("/noticias")({
  head: () => ({
    meta: [
      { title: "Notícias e Comunicados — SISTHCA" },
      { name: "description", content: "Mantenha-se informado sobre as últimas decisões sindicais, eventos e atualizações do setor turístico em Angola." },
      { property: "og:title", content: "Notícias e Comunicados — SISTHCA" },
      { property: "og:description", content: "Atualizações, comunicados e eventos do SISTHCA." },
    ],
  }),
  component: NoticiasPage,
});

const CATEGORIES = ["Todas", "Comunicados", "Eventos", "Acordos", "Turismo", "Formação", "Institucional"];

function NoticiasPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Todas");

  const filtered = useMemo(() => {
    return NEWS.filter((n) => {
      const okCat = cat === "Todas" || n.category === cat;
      const okQ = !q || (n.title + n.excerpt).toLowerCase().includes(q.toLowerCase());
      return okCat && okQ;
    });
  }, [q, cat]);

  return (
    <>
      <section className="border-b border-border bg-primary-soft/40">
        <div className="container-page py-12 lg:py-16">
          <Reveal>
            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <Link to="/" className="hover:text-foreground">INÍCIO</Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-primary">NOTÍCIAS</span>
            </div>
            <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <h1 className="font-display text-4xl font-extrabold sm:text-5xl">Notícias & Comunicados</h1>
                <p className="mt-2 text-muted-foreground">
                  Mantenha-se informado sobre as últimas decisões sindicais, eventos do setor
                  turístico e atualizações legislativas que impactam a sua carreira.
                </p>
              </div>
              <div className="flex items-center gap-3 rounded-full border border-border bg-background px-4 py-2">
                <Bell className="h-4 w-4 text-primary" />
                <div className="text-xs">
                  <div className="text-muted-foreground uppercase tracking-wider">Atualizado em</div>
                  <div className="font-semibold">15 de Outubro, 2024</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-page py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <div>
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Pesquisar notícias..."
                  className="w-full rounded-full border border-border bg-background py-2.5 pl-10 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <button className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-muted">
                <Filter className="h-4 w-4" /> Filtros
              </button>
            </div>

            {filtered.length === 0 && (
              <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center text-muted-foreground">
                Nenhuma notícia encontrada para a sua busca.
              </div>
            )}

            <div className="space-y-5">
              {filtered.map((n, i) => (
                <Reveal key={n.slug} delay={i * 60}>
                  <Link
                    to="/noticias/$slug"
                    params={{ slug: n.slug }}
                    className="group card-hover flex flex-col overflow-hidden rounded-2xl border border-border bg-card sm:flex-row"
                  >
                    <div className="aspect-video w-full shrink-0 overflow-hidden sm:aspect-square sm:w-56">
                      <img
                        src={n.image}
                        alt={n.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center gap-3">
                        <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-[11px] font-medium">
                          {n.category}
                        </span>
                        <span className="text-xs text-muted-foreground">{n.date}</span>
                      </div>
                      <h3 className="mt-2 font-display text-lg font-bold leading-snug">{n.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{n.excerpt}</p>
                      <div className="mt-auto pt-4 flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">Por {n.author}</span>
                        <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                          Ler Mais <ChevronRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <Reveal>
              <div className="rounded-2xl border border-border bg-card p-5">
                <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider">
                  <Filter className="h-4 w-4 text-primary" /> Categorias
                </h4>
                <ul className="mt-4 space-y-1">
                  {CATEGORIES.map((c) => {
                    const count = c === "Todas" ? NEWS.length : NEWS.filter((n) => n.category === c).length;
                    return (
                      <li key={c}>
                        <button
                          onClick={() => setCat(c)}
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors ${
                            cat === c
                              ? "bg-primary text-primary-foreground font-semibold"
                              : "hover:bg-muted"
                          }`}
                        >
                          <span>{c}</span>
                          <span className="text-xs opacity-80">{count}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="rounded-2xl border border-border bg-card p-5">
                <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider">
                  <Bell className="h-4 w-4 text-primary" /> Últimos Comunicados
                </h4>
                <ul className="mt-4 space-y-3 text-sm">
                  <li className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" /> Ata da Assembleia Geral Ordinária de Outubro</li>
                  <li className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" /> Novos descontos em farmácias para associados</li>
                  <li className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" /> Calendário de cursos para o 2º Semestre</li>
                </ul>
                <Link to="/documentos" className="mt-4 inline-flex text-sm font-medium text-primary">
                  Ver todos os arquivos →
                </Link>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="rounded-2xl border border-primary/30 bg-primary-soft/60 p-5">
                <h4 className="font-display text-lg font-bold">Receba Notícias</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  Inscreva o seu e-mail para receber atualizações sindicais.
                </p>
                <form onSubmit={(e) => e.preventDefault()} className="mt-4 space-y-2">
                  <input
                    type="email"
                    placeholder="seu@email.com"
                    className="w-full rounded-full border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                  <button className="w-full rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:shadow-glow transition-all">
                    Inscrever Agora
                  </button>
                </form>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
