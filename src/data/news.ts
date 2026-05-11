export type NewsItem = {
  slug: string;
  category: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  image: string;
  body: string[];
};

export const NEWS: NewsItem[] = [
  {
    slug: "novo-acordo-coletivo-rede-hoteleira",
    category: "Acordos",
    title: "Novo Acordo Coletivo de Trabalho assinado com Rede Hoteleira",
    date: "15 de Outubro, 2024",
    author: "António Martins",
    excerpt:
      "Garantimos reajuste salarial e benefícios estendidos para todos os funcionários das redes conveniadas.",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&auto=format&fit=crop&q=70",
    body: [
      "O SISTHCA, em conjunto com as principais associações patronais do setor hoteleiro, fechou na última semana um novo Acordo Coletivo de Trabalho que abrange mais de 15 mil profissionais em todo o território nacional.",
      "O documento prevê reajustes salariais escalonados, melhoria das condições de trabalho, plano de saúde estendido às famílias e um conjunto de garantias para trabalhadores em regime de turnos.",
      "Para a direção do sindicato, este é um marco histórico que reforça a importância do diálogo institucional e da representação organizada dos trabalhadores.",
    ],
  },
  {
    slug: "workshop-direitos-trabalhistas",
    category: "Eventos",
    title: "SISTHCA promove workshop sobre direitos trabalhistas",
    date: "12 de Outubro, 2024",
    author: "Maria Oliveira",
    excerpt:
      "Mais de 200 trabalhadores participaram da formação focada na nova Lei Geral do Trabalho de Angola.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&auto=format&fit=crop&q=70",
    body: [
      "Durante dois dias, especialistas em direito laboral apresentaram as principais alterações da nova Lei Geral do Trabalho e responderam a dúvidas dos participantes.",
      "O workshop abordou temas como contratos a termo certo, direito a férias, segurança no trabalho e proteção contra demissões arbitrárias.",
    ],
  },
  {
    slug: "expansao-turismo-angola",
    category: "Turismo",
    title: "Expansão do Turismo em Angola: Oportunidades e Desafios",
    date: "08 de Outubro, 2024",
    author: "Carlos Fonseca",
    excerpt:
      "Análise setorial sobre o crescimento dos serviços hoteleiros e o impacto na empregabilidade local.",
    image:
      "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=1200&auto=format&fit=crop&q=70",
    body: [
      "O sector turístico angolano vive um período de revitalização sem precedentes, impulsionado tanto pelo turismo de negócios quanto pela descoberta de novos destinos ecológicos no interior do país.",
      "O SISTHCA acompanha de perto esta evolução, assegurando que os direitos dos trabalhadores acompanhem este dinamismo económico.",
    ],
  },
  {
    slug: "nova-convencao-coletiva-luanda",
    category: "Comunicados",
    title: "Nova Convenção Coletiva de Trabalho para o Setor Hoteleiro em Luanda",
    date: "24 de Maio, 2024",
    author: "António Martins",
    excerpt:
      "O sindicato anuncia o fechamento do acordo que prevê reajustes salariais e melhorias nas condições.",
    image:
      "https://images.unsplash.com/photo-1455587734955-081b22074882?w=1200&auto=format&fit=crop&q=70",
    body: [
      "A convenção entra em vigor no próximo trimestre e beneficia diretamente cerca de 15 mil profissionais.",
      "Entre os destaques estão o aumento real de salários acima da inflação e o fortalecimento dos benefícios de saúde.",
    ],
  },
  {
    slug: "guia-seguranca-cozinhas",
    category: "Formação",
    title: "Guia de Segurança e Saúde Ocupacional em Cozinhas Industriais",
    date: "15 de Maio, 2024",
    author: "João Vítor",
    excerpt:
      "Documento oficial atualizado com as normas de higiene e segurança que devem ser seguidas rigorosamente.",
    image:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1200&auto=format&fit=crop&q=70",
    body: [
      "O novo guia consolida as melhores práticas internacionais com a regulamentação angolana.",
      "É leitura obrigatória para gestores e equipas de cozinha de todos os estabelecimentos do setor.",
    ],
  },
  {
    slug: "celebra-aniversario-filiacao",
    category: "Institucional",
    title: "SISTHCA Celebra Aniversário com Campanha de Filiação Facilitada",
    date: "18 de Maio, 2024",
    author: "Dra. Elisa Pedro",
    excerpt:
      "Para marcar a trajetória de lutas e conquistas, o sindicato lança programa especial para novos sócios.",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&auto=format&fit=crop&q=70",
    body: [
      "A campanha inclui isenção de taxa de adesão e benefícios exclusivos em saúde e lazer durante os primeiros seis meses.",
    ],
  },
];
