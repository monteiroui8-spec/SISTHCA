import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Mail,
  MapPin,
  Phone,
  Clock,
  Send,
  PhoneCall,
  Globe,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto — SISTHCA" },
      { name: "description", content: "Entre em contacto com o SISTHCA. A nossa equipa está pronta para prestar todo o apoio necessário." },
      { property: "og:title", content: "Contacto — SISTHCA" },
      { property: "og:description", content: "Fale connosco — apoio jurídico e sindical." },
    ],
  }),
  component: ContactoPage,
});

function ContactoPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1100);
  }

  return (
    <>
      <section className="bg-surface">
        <div className="container-page py-16 text-center lg:py-24">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary-soft px-3 py-1 text-xs font-medium text-primary">
              <MessageCircle className="h-3.5 w-3.5" /> Estamos aqui para ajudar
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold sm:text-5xl">
              Entre em Contacto <span className="text-gradient">Connosco</span>
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
              Tem alguma dúvida sobre os seus direitos laborais ou deseja tornar-se sócio? A nossa
              equipa está pronta para prestar todo o apoio necessário.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-page py-16 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <div className="rounded-2xl border border-border bg-card p-7 sm:p-10">
              <h2 className="font-display text-2xl font-bold">Enviar Mensagem</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Preencha o formulário abaixo e responderemos num prazo máximo de 48 horas úteis.
              </p>

              {sent ? (
                <div className="mt-8 rounded-2xl border border-primary/30 bg-primary-soft/60 p-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
                  <h3 className="mt-3 font-display text-xl font-bold">Mensagem enviada!</h3>
                  <p className="mt-1 text-muted-foreground">
                    Obrigado pelo seu contacto. Entraremos em contacto em breve.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-5 inline-flex rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-muted"
                  >
                    Enviar outra mensagem
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Nome Completo">
                      <input required type="text" placeholder="Ex: João Manuel Silva" className={fieldCls} />
                    </Field>
                    <Field label="Endereço de Email">
                      <input required type="email" placeholder="exemplo@email.com" className={fieldCls} />
                    </Field>
                  </div>
                  <Field label="Assunto">
                    <input required type="text" placeholder="Motivo do seu contacto" className={fieldCls} />
                  </Field>
                  <Field label="Sua Mensagem">
                    <textarea
                      required
                      rows={6}
                      placeholder="Como podemos ajudar?"
                      className={fieldCls}
                    />
                  </Field>
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-all hover:shadow-glow disabled:opacity-70 sm:w-auto"
                  >
                    {loading ? (
                      <>
                        <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
                        A enviar...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" /> Enviar Mensagem Agora
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          <div className="space-y-5">
            <Reveal delay={100}>
              <div className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-display text-xl font-bold">Canais de Apoio</h3>
                <ul className="mt-5 space-y-5 text-sm">
                  <Info icon={MapPin} title="Nossa Sede">
                    Rua Principal, Edifício Global, 4º Andar<br />Luanda, Angola
                  </Info>
                  <Info icon={Phone} title="Telefones">
                    (+244) 923 000 000<br />(+244) 222 987 654
                  </Info>
                  <Info icon={Mail} title="Emails">
                    apoio@sisthca.org.ao<br />geral@sisthca.org.ao
                  </Info>
                  <Info icon={Clock} title="Horário de Atendimento">
                    Segunda — Sexta: 08:00 — 17:00<br />Sábado: 09:00 — 13:00
                  </Info>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={170}>
              <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-primary/70 p-6 text-primary-foreground">
                <div className="flex items-center gap-2">
                  <PhoneCall className="h-5 w-5" />
                  <h3 className="font-display text-lg font-bold">Linha Urgente</h3>
                </div>
                <p className="mt-2 text-sm opacity-90">
                  Para denúncias de violações graves de direitos laborais, utilize a nossa linha
                  prioritária disponível 24h.
                </p>
                <div className="mt-4 font-display text-3xl font-extrabold tracking-wide">800 112 233</div>
              </div>
            </Reveal>

            <Reveal delay={230}>
              <Link
                to="/beneficios"
                className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-glow"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-soft text-primary">
                  <Globe className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold">Gabinete Jurídico</div>
                  <div className="text-xs text-muted-foreground">
                    Consulte um dos nossos advogados especialistas.
                  </div>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className="container-page">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-border bg-card">
              <div className="grid gap-0 lg:grid-cols-[1fr_1.4fr]">
                <div className="p-8">
                  <h2 className="font-display text-2xl font-bold">Localização no Mapa</h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Visite as nossas instalações no coração de Luanda para um atendimento
                    presencial personalizado.
                  </p>
                  <div className="mt-5 space-y-2 text-sm">
                    <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Rua Principal, Luanda</div>
                    <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> +244 923 000 000</div>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Luanda%20Angola"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-muted"
                  >
                    <Globe className="h-4 w-4" /> Abrir no Google Maps
                  </a>
                </div>
                <div className="aspect-video lg:aspect-auto">
                  <iframe
                    title="Mapa SISTHCA"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=13.20%2C-8.83%2C13.30%2C-8.78&layer=mapnik&marker=-8.81%2C13.24"
                    className="h-full w-full border-0"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

const fieldCls =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

function Info({ icon: Icon, title, children }: { icon: any; title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider">{title}</div>
        <div className="mt-1 text-muted-foreground">{children}</div>
      </div>
    </li>
  );
}
