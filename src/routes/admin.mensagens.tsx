import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Check, Mail, Reply, Search, Trash2 } from "lucide-react";

export const Route = createFileRoute("/admin/mensagens")({
  component: AdminMensagens,
});

function AdminMensagens() {
  const messages = [
    { 
      id: 1, 
      name: "João Silva", 
      email: "joao@exemplo.com", 
      subject: "Consulta sobre benefícios", 
      message: "Gostaria de saber mais informações sobre os benefícios disponíveis...", 
      date: "2024-03-15", 
      status: "new",
      statusColor: "bg-blue-100 text-blue-800"
    },
    { 
      id: 2, 
      name: "Maria Santos", 
      email: "maria@exemplo.com", 
      subject: "Problema com documento", 
      message: "Não consigo fazer download do documento solicitado...", 
      date: "2024-03-14", 
      status: "replied",
      statusColor: "bg-green-100 text-green-800"
    },
    { 
      id: 3, 
      name: "Carlos Oliveira", 
      email: "carlos@exemplo.com", 
      subject: "Sugestão de melhoria", 
      message: "Sugiro que adicionem mais categorias para organizar melhor...", 
      date: "2024-03-13", 
      status: "read",
      statusColor: "bg-gray-100 text-gray-800"
    },
    { 
      id: 4, 
      name: "Ana Costa", 
      email: "ana@exemplo.com", 
      subject: "Dúvida sobre inscrição", 
      message: "Como faço para me inscrever no próximo evento?", 
      date: "2024-03-12", 
      status: "new",
      statusColor: "bg-blue-100 text-blue-800"
    },
    { 
      id: 5, 
      name: "Pedro Martins", 
      email: "pedro@exemplo.com", 
      subject: "Feedback positivo", 
      message: "Adorei o novo layout do site, muito mais intuitivo!", 
      date: "2024-03-11", 
      status: "replied",
      statusColor: "bg-green-100 text-green-800"
    },
  ];

  const getStatusText = (status: string) => {
    switch(status) {
      case 'new': return 'Nova';
      case 'read': return 'Lida';
      case 'replied': return 'Respondida';
      default: return status;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Mensagens</h1>
          <p className="text-muted-foreground">
            Gerencie as mensagens recebidas através do formulário de contato
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Check className="mr-2 h-4 w-4" />
            Marcar Todas como Lidas
          </Button>
        </div>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">Todas</TabsTrigger>
          <TabsTrigger value="new">Novas</TabsTrigger>
          <TabsTrigger value="replied">Respondidas</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Todas as Mensagens</CardTitle>
              <CardDescription>
                Lista completa de mensagens recebidas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4 flex items-center gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Pesquisar mensagens..."
                    className="pl-8"
                  />
                </div>
                <Button variant="outline">Filtrar por Data</Button>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Remetente</TableHead>
                    <TableHead>Assunto</TableHead>
                    <TableHead>Data</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {messages.map((msg) => (
                    <TableRow key={msg.id} className="cursor-pointer hover:bg-muted/50">
                      <TableCell>
                        <div className="font-medium">{msg.name}</div>
                        <div className="text-sm text-muted-foreground">{msg.email}</div>
                      </TableCell>
                      <TableCell className="font-medium">{msg.subject}</TableCell>
                      <TableCell>{msg.date}</TableCell>
                      <TableCell>
                        <Badge className={msg.statusColor}>
                          {getStatusText(msg.status)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon">
                            <Mail className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Reply className="h-4 w-4" />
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
        </TabsContent>
      </Tabs>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Visualizar Mensagem</CardTitle>
            <CardDescription>
              Detalhes da mensagem selecionada
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="rounded-lg border p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">Consulta sobre benefícios</h3>
                    <p className="text-sm text-muted-foreground">
                      De: João Silva &lt;joao@exemplo.com&gt;
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Data: 15 de Março de 2024
                    </p>
                  </div>
                  <Badge className="bg-blue-100 text-blue-800">Nova</Badge>
                </div>
                <div className="mt-4">
                  <p className="text-sm">
                    Prezados responsáveis,
                    <br /><br />
                    Gostaria de saber mais informações sobre os benefícios disponíveis para associados. 
                    Poderia me enviar a lista completa e os requisitos para cada um?
                    <br /><br />
                    Atenciosamente,
                    <br />
                    João Silva
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold">Responder</h3>
                <form className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Assunto</label>
                    <Input defaultValue="Re: Consulta sobre benefícios" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Mensagem</label>
                    <Textarea 
                      rows={6}
                      placeholder="Digite sua resposta aqui..."
                      defaultValue="Prezado João,

Obrigado pelo seu contato. Segue abaixo a lista completa de benefícios disponíveis para associados:

1. Desconto em medicamentos
2. Acesso a consultas especializadas
3. Programas de prevenção
4. Suporte psicológico

Para mais informações sobre os requisitos, visite nossa página de benefícios ou entre em contato com nosso setor de atendimento.

Atenciosamente,
Equipe SISTHCA"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button type="submit">
                      <Reply className="mr-2 h-4 w-4" />
                      Enviar Resposta
                    </Button>
                    <Button variant="outline" type="button">
                      Salvar como Rascunho
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Estatísticas</CardTitle>
            <CardDescription>
              Informações sobre mensagens
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Total de Mensagens</span>
                <span className="font-medium">{messages.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Mensagens Novas</span>
                <span className="font-medium">
                  {messages.filter(m => m.status === 'new').length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Mensagens Respondidas</span>
                <span className="font-medium">
                  {messages.filter(m => m.status === 'replied').length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Taxa de Resposta</span>
                <span className="font-medium">
                  {Math.round((messages.filter(m => m.status === 'replied').length / messages.length) * 100)}%
                </span>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-medium mb-2">Distribuição por Status</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Novas</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500"
                        style={{
                          width: `${(messages.filter(m => m.status === 'new').length / messages.length) * 100}%`,
                        }}
                      ></div>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {messages.filter(m => m.status === 'new').length}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Respondidas</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-500"
                        style={{
                          width: `${(messages.filter(m => m.status === 'replied').length / messages.length) * 100}%`,
                        }}
                      ></div>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {messages.filter(m => m.status === 'replied').length}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Lidas</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gray-500"
                        style={{
                          width: `${(messages.filter(m => m.status === 'read').length / messages.length) * 100}%`,
                        }}
                      ></div>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {messages.filter(m => m.status === 'read').length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}