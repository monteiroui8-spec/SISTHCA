import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  FileText,
  Download,
  Search,
  Filter,
  FolderOpen,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/documentos")({
  head: () => ({
    meta: [
      { title: "Biblioteca de Documentos — SISTHCA" },
      { name: "description", content: "Aceda a estatutos, regulamentos, formulários e boletins informativos do SISTHCA." },
      { property: "og:title", content: "Biblioteca de Documentos — SISTHCA" },
      { property: "og:description", content: "Documentos oficiais, formulários e arquivos do SISTHCA." },
    ],
  }),
  component: DocumentosPage,
});

const CATS = [
  "Estatutos e Regulamentos",
  "Documentação Jurídica",
  "Guia de Benefícios",
  "Formulários de Filiação",
  "Boletins Informativos",
];

const DOCS = [
  { title: "Estatutos Sociais SISTHCA — Atualizado 2024", desc: "Documento fundamental que rege as normas e diretrizes do sindicato.", cat: "Estatutos e Regulamentos", size: "2.4 MB", date: "15 Jan 2024" },
  { title: "Guia de Direitos do Trabalhador Hoteleiro", desc: "Compilado de leis e normas específicas para o setor de hotelaria.", cat: "Documentação Jurídica", size: "1.1 MB", date: "02 Fev 2024" },
  { title: "Ficha de Inscrição de Novos Membros", desc: "Formulário necessário para formalizar a adesão ao sindicato.", cat: "Formulários de Filiação", size: "450 KB", date: "10 Dez 2023" },
  { title: "Acordo Coletivo de Trabalho — Turismo 2023/2024", desc: "Termos acordados entre o sindicato e as entidades patronais.", cat: "Documentação Jurídica", size: "3.8 MB", date: "20 Nov 2023" },
  { title: "Relatório de Benefícios aos Associados", desc: "Lista completa de convênios e descontos exclusivos para membros.", cat: "Guia de Benefícios", size: "890 KB", date: "05 Mar 2024" },
  { title: "Boletim Mensal — Outubro 2024", desc: "Notícias, eventos e atualizações relevantes para a categoria.", cat: "Boletins Informativos", size: "1.5 MB", date: "01 Out 2024" },
];

function DocumentosPage() {
  const [active, setActive] = useState<string[]>([]);
  const [q, setQ] = useState("");

  const filtered = DOCS.filter((d) => {
    const okCat = active.length === 0 || active.includes(d.cat);
    const okQ = !q || d.title.toLowerCase().includes(q.toLowerCase());
    return okCat && okQ;
  });

  function toggle(c: string) {
    setActive((a) => (a.includes(c) ? a.filter((x) => x !== c) : [...a, c]));
  }

  return (
    <>
      <section className="border-b border-border bg-primary-soft/30">
        <div className="container-page py-12 lg:py-16">
          <Reveal>
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Portal do Associado / <span className="text-primary">Centro de Documentação</span>
            </div>
            <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <h1 className="font-display text-4xl font-extrabold sm:text-5xl">Biblioteca de Documentos</h1>
                <p className="mt-2 text-muted-foreground">
                  Aceda a todos os documentos oficiais, regulamentos, formulários e boletins
                  informativos do SISTHCA num só lugar.
                </p>
              </div>
              <button className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:shadow-glow">
                <FolderOpen className="h-4 w-4" /> Arquivo Histórico
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-page py-12 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside className="space-y-6">
            <Reveal>
              <div className="rounded-2xl border border-border bg-card p-5">
                <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider">
                  <Layers className="h-4 w-4 text-primary" /> Categorias
                </h4>
                <ul className="mt-4 space-y-2">
                  {CATS.map((c) => (
                    <li key={c}>
                      <label className="flex cursor-pointer items-start gap-2 rounded-xl px-2 py-1.5 hover:bg-muted">
                        <input
                          type="checkbox"
                          checked={active.includes(c)}
                          onChange={() => toggle(c)}
                          className="mt-1 h-4 w-4 accent-[var(--primary)]"
                        />
                        <span className="text-sm">{c}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="rounded-2xl border border-primary/30 bg-primary-soft/60 p-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Apoio ao Sócio
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Não encontrou o documento que procura? Entre em contacto com a nossa secretaria
                  jurídica.
                </p>
                <Link
                  to="/contacto"
                  className="mt-4 inline-flex rounded-full border border-primary bg-background px-4 py-2 text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  Solicitar Documento
                </Link>
              </div>
            </Reveal>
          </aside>

          <div>
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Pesquisar por título, palavra-chave ou categoria..."
                  className="w-full rounded-full border border-border bg-background py-2.5 pl-10 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm">
                <Filter className="h-4 w-4 text-primary" />
                <span className="font-medium">{filtered.length}</span>
                <span className="text-muted-foreground">documentos</span>
              </div>
            </div>

            <Reveal>
              <div className="overflow-hidden rounded-2xl border border-border bg-card">
                <div className="flex items-center justify-between border-b border-border px-5 py-4">
                  <div className="flex items-center gap-2 font-semibold">
                    <FileText className="h-4 w-4 text-primary" /> Lista de Arquivos
                  </div>
                  <div className="hidden gap-8 text-xs uppercase tracking-wider text-muted-foreground sm:flex">
                    <span>Tamanho</span>
                    <span>Data</span>
                  </div>
                </div>
                <ul className="divide-y divide-border">
                  {filtered.map((d, i) => (
                    <li
                      key={d.title}
                      className="reveal flex flex-col gap-3 p-5 transition-colors hover:bg-muted/40 sm:flex-row sm:items-center sm:gap-5"
                      style={{ animationDelay: `${i * 50}ms` }}
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold leading-snug">{d.title}</div>
                        <div className="text-sm text-muted-foreground">{d.desc}</div>
                        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                          <span className="rounded-full bg-secondary px-2 py-0.5">{d.cat}</span>
                          <span>· {d.size}</span>
                          <span>· {d.date}</span>
                        </div>
                      </div>
                      <button className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
                        <Download className="h-4 w-4" /> Baixar
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { v: "1.2k+", l: "Downloads totais", i: Download },
                { v: "45", l: "Guias jurídicos", i: ShieldCheck },
                { v: "12", l: "Categorias de apoio", i: Layers },
              ].map((s, i) => (
                <Reveal key={s.l} delay={i * 80}>
                  <div className="card-hover flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                      <s.i className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-display text-2xl font-extrabold">{s.v}</div>
                      <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.l}</div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
