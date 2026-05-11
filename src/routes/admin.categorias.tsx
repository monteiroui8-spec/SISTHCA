import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Edit, Plus, Search, Tag, Trash2 } from "lucide-react";

export const Route = createFileRoute("/admin/categorias")({
  component: AdminCategorias,
});

function AdminCategorias() {
  const categories = [
    { id: 1, name: "Notícias", slug: "noticias", posts: 24, color: "bg-blue-100 text-blue-800" },
    { id: 2, name: "Documentos", slug: "documentos", posts: 18, color: "bg-green-100 text-green-800" },
    { id: 3, name: "Eventos", slug: "eventos", posts: 12, color: "bg-purple-100 text-purple-800" },
    { id: 4, name: "Benefícios", slug: "beneficios", posts: 8, color: "bg-orange-100 text-orange-800" },
    { id: 5, name: "FAQ", slug: "faq", posts: 15, color: "bg-red-100 text-red-800" },
    { id: 6, name: "Recursos", slug: "recursos", posts: 7, color: "bg-indigo-100 text-indigo-800" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Categorias</h1>
          <p className="text-muted-foreground">
            Gerencie as categorias do site
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Nova Categoria
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Todas as Categorias</CardTitle>
          <CardDescription>
            Lista de categorias disponíveis no sistema
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Pesquisar categorias..."
                className="pl-8"
              />
            </div>
            <Button variant="outline">Filtrar</Button>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Slug</TableHead>
                <TableHead>Publicações</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categories.map((category) => (
                <TableRow key={category.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      <Tag className="h-4 w-4 text-muted-foreground" />
                      {category.name}
                    </div>
                  </TableCell>
                  <TableCell>
                    <code className="rounded bg-muted px-2 py-1 text-xs">
                      {category.slug}
                    </code>
                  </TableCell>
                  <TableCell>{category.posts}</TableCell>
                  <TableCell>
                    <Badge className={category.color}>Ativo</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Adicionar Nova Categoria</CardTitle>
            <CardDescription>
              Crie uma nova categoria para organizar conteúdo
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Nome da Categoria</label>
                <Input placeholder="Ex: Tutorials" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Slug</label>
                <Input placeholder="Ex: tutorials" />
                <p className="text-xs text-muted-foreground">
                  URL amigável para a categoria
                </p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Descrição</label>
                <Input placeholder="Breve descrição da categoria" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Cor</label>
                <div className="flex gap-2">
                  <div className="h-6 w-6 rounded-full bg-blue-500 cursor-pointer"></div>
                  <div className="h-6 w-6 rounded-full bg-green-500 cursor-pointer"></div>
                  <div className="h-6 w-6 rounded-full bg-purple-500 cursor-pointer"></div>
                  <div className="h-6 w-6 rounded-full bg-orange-500 cursor-pointer"></div>
                  <div className="h-6 w-6 rounded-full bg-red-500 cursor-pointer"></div>
                </div>
              </div>
              <Button type="submit" className="w-full">
                Criar Categoria
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Estatísticas</CardTitle>
            <CardDescription>
              Informações sobre o uso das categorias
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Total de Categorias</span>
                <span className="font-medium">{categories.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Total de Publicações</span>
                <span className="font-medium">
                  {categories.reduce((sum, cat) => sum + cat.posts, 0)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Categoria Mais Usada</span>
                <span className="font-medium">Notícias (24)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Categoria Menos Usada</span>
                <span className="font-medium">Benefícios (8)</span>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-medium mb-2">Distribuição por Categoria</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <div key={category.id} className="flex items-center justify-between">
                    <span className="text-sm">{category.name}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className={`h-full ${category.color.split(' ')[0]}`}
                          style={{
                            width: `${(category.posts / 24) * 100}%`,
                          }}
                        ></div>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {category.posts}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}