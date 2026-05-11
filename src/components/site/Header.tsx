import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X, ArrowRight } from "lucide-react";
import logo from "@/assets/logo-sisthca.png";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/sobre", label: "O Sindicato" },
  { to: "/beneficios", label: "Benefícios" },
  { to: "/noticias", label: "Notícias" },
  { to: "/documentos", label: "Documentos" },
  { to: "/contacto", label: "Contacto" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "glass border-b border-border shadow-soft" : "bg-background/0"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-20">
        <Link to="/" className="group flex items-center gap-3">
          <img
            src={logo}
            alt="SISTHCA"
            className="h-10 w-10 lg:h-12 lg:w-12 object-contain transition-transform duration-500 group-hover:rotate-6"
          />
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="font-display text-sm font-bold text-ink">SISTHCA</span>
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
              Sindicato Independente
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="underline-grow text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              activeProps={{
                className:
                  "underline-grow text-sm font-semibold text-foreground",
                "data-active": "true",
              } as any}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/contacto"
            className="hidden md:inline-flex items-center rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
          >
            Área do Associado
          </Link>
          <Link
            to="/beneficios"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-soft hover:shadow-glow transition-all hover:-translate-y-0.5"
          >
            Associe-se
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-border hover:bg-muted transition-colors"
            aria-label="Abrir menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-500 ease-out ${
          open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="container-page pb-6 pt-2">
          <div className="rounded-2xl border border-border bg-card p-3 shadow-soft">
            <ul className="flex flex-col">
              {NAV.map((item, i) => (
                <li
                  key={item.to}
                  style={{ animationDelay: `${i * 60}ms` }}
                  className={open ? "reveal" : ""}
                >
                  <Link
                    to={item.to}
                    className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-foreground hover:bg-muted transition-colors"
                    activeProps={{ className: "flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold bg-primary-soft text-foreground" } as any}
                    activeOptions={{ exact: item.to === "/" }}
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Link to="/contacto" className="rounded-xl border border-border px-4 py-3 text-center text-sm font-medium hover:bg-muted">
                Área do Associado
              </Link>
              <Link to="/beneficios" className="rounded-xl bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground">
                Associe-se
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
