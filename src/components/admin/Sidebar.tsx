import { Link, useRouter } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  BarChart3,
  Bell,
  Calendar,
  FileText,
  Home,
  Mail,
  Settings,
  Tag,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  {
    title: "Dashboard",
    href: "/admin/dashboard",
    icon: Home,
  },
  {
    title: "Categorias",
    href: "/admin/categorias",
    icon: Tag,
  },
  {
    title: "Mensagens",
    href: "/admin/mensagens",
    icon: Mail,
  },
  {
    title: "Documentos",
    href: "/admin/documentos",
    icon: FileText,
  },
  {
    title: "Notícias",
    href: "/admin/noticias",
    icon: Calendar,
  },
  {
    title: "Usuários",
    href: "/admin/usuarios",
    icon: Users,
  },
  {
    title: "Relatórios",
    href: "/admin/relatorios",
    icon: BarChart3,
  },
];

const bottomNavItems = [
  {
    title: "Notificações",
    href: "/admin/notificacoes",
    icon: Bell,
  },
  {
    title: "Configurações",
    href: "/admin/configuracoes",
    icon: Settings,
  },
];

export function Sidebar() {
  const router = useRouter();
  const currentPath = router.state.location.pathname;

  return (
    <div className="hidden border-r bg-card md:block w-64">
      <div className="flex h-full flex-col">
        <div className="flex h-14 items-center border-b px-4">
          <Link to="/admin/dashboard" className="flex items-center gap-2 font-semibold">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">S</span>
            </div>
            <span className="text-lg">SISTHCA Admin</span>
          </Link>
        </div>
        <ScrollArea className="flex-1 px-2 py-4">
          <nav className="grid gap-1">
            {navItems.map((item) => {
              const isActive = currentPath === item.href;
              return (
                <Button
                  key={item.href}
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start",
                    isActive && "bg-secondary"
                  )}
                  asChild
                >
                  <Link to={item.href}>
                    <item.icon className="mr-2 h-4 w-4" />
                    {item.title}
                  </Link>
                </Button>
              );
            })}
          </nav>
        </ScrollArea>
        <div className="mt-auto border-t p-4">
          <nav className="grid gap-1">
            {bottomNavItems.map((item) => {
              const isActive = currentPath === item.href;
              return (
                <Button
                  key={item.href}
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start",
                    isActive && "bg-secondary"
                  )}
                  asChild
                >
                  <Link to={item.href}>
                    <item.icon className="mr-2 h-4 w-4" />
                    {item.title}
                  </Link>
                </Button>
              );
            })}
          </nav>
          <div className="mt-4 flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
              <span className="text-xs font-medium">AD</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Administrador</p>
              <p className="text-xs text-muted-foreground">admin@sisthca.pt</p>
            </div>
            <Button variant="ghost" size="icon">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}