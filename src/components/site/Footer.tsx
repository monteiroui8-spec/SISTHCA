import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin, Send } from "lucide-react";
import logo from "@/assets/logo-sisthca.png";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <img src={logo} alt="SISTHCA" className="h-12 w-12 object-contain" />
              <div>
                <p className="font-display font-bold">SISTHCA</p>
                <p className="text-xs text-muted-foreground">Sindicato Independente</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Sindicato Independente dos Serviços Turísticos, Hoteleiros, Comércio e Afins de Angola.
              Defendendo quem constrói o futuro do nosso país.
            </p>
            <div className="mt-5 flex gap-3">
              {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-primary-foreground hover:bg-primary hover:border-primary transition-all hover:-translate-y-0.5"
                  aria-label="Rede social"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider">Links Rápidos</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><Link to="/sobre" className="hover:text-foreground">Sobre o Sindicato</Link></li>
              <li><Link to="/beneficios" className="hover:text-foreground">Benefícios</Link></li>
              <li><Link to="/noticias" className="hover:text-foreground">Notícias</Link></li>
              <li><Link to="/documentos" className="hover:text-foreground">Documentos</Link></li>
              <li><Link to="/contacto" className="hover:text-foreground">Contacto</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider">Contacto</h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-primary" /> Rua Principal, Luanda, Angola</li>
              <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> +244 923 000 000</li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> geral@sisthca.ao</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider">Newsletter</h4>
            <p className="mt-4 text-sm text-muted-foreground">
              Receba novidades e avisos sindicais no seu e-mail.
            </p>
            <form className="mt-4 flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Seu e-mail"
                className="w-full rounded-full border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
              <button
                type="submit"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground hover:shadow-glow transition-all"
                aria-label="Subscrever"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SISTHCA — Todos os direitos reservados.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-foreground">Privacidade</a>
            <a href="#" className="hover:text-foreground">Termos de Uso</a>
            <a href="#" className="hover:text-foreground">Transparência</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
