export const dashboardStats = [
  { label: "Leads Ativos", value: "247", change: "+12%", icon: "users" },
  { label: "Negócios em Andamento", value: "58", change: "+8%", icon: "briefcase" },
  { label: "Taxa de Conversão", value: "34%", change: "+5%", icon: "trending-up" },
  { label: "Receita Prevista", value: "R$ 485.000", change: "+22%", icon: "dollar-sign" },
];

export const opportunities = [
  { id: 1, company: "TechCorp Brasil", contact: "Carlos Mendes", value: "R$ 45.000", stage: "Proposta", probability: "75%", date: "2026-06-05" },
  { id: 2, company: "Innovate Solutions", contact: "Ana Silva", value: "R$ 120.000", stage: "Negociação", probability: "60%", date: "2026-06-03" },
  { id: 3, company: "Digital First", contact: "Pedro Oliveira", value: "R$ 28.000", stage: "Reunião", probability: "40%", date: "2026-06-01" },
  { id: 4, company: "StartupXYZ", contact: "Maria Santos", value: "R$ 67.000", stage: "Fechado", probability: "95%", date: "2026-05-28" },
  { id: 5, company: "MegaRetail", contact: "João Costa", value: "R$ 230.000", stage: "Contato", probability: "20%", date: "2026-06-06" },
];

export const chartData = [
  { month: "Jan", vendas: 42, meta: 40 },
  { month: "Fev", vendas: 38, meta: 42 },
  { month: "Mar", vendas: 55, meta: 45 },
  { month: "Abr", vendas: 48, meta: 48 },
  { month: "Mai", vendas: 62, meta: 50 },
  { month: "Jun", vendas: 71, meta: 55 },
];

export const crmColumns = [
  {
    id: "lead",
    title: "Lead",
    cards: [
      { id: "1", name: "Roberto Almeida", company: "DataTech", value: "R$ 15.000" },
      { id: "2", name: "Fernanda Lima", company: "CloudSys", value: "R$ 22.000" },
      { id: "3", name: "Lucas Martins", company: "WebFlow", value: "R$ 8.500" },
    ],
  },
  {
    id: "contato",
    title: "Contato",
    cards: [
      { id: "4", name: "Juliana Rocha", company: "AppMaster", value: "R$ 35.000" },
      { id: "5", name: "Marcos Paulo", company: "SoftBridge", value: "R$ 42.000" },
    ],
  },
  {
    id: "reuniao",
    title: "Reunião",
    cards: [
      { id: "6", name: "Camila Souza", company: "PixelArt", value: "R$ 18.000" },
      { id: "7", name: "Diego Santos", company: "TechVision", value: "R$ 55.000" },
      { id: "8", name: "Patrícia Neves", company: "InnovateBR", value: "R$ 27.000" },
    ],
  },
  {
    id: "proposta",
    title: "Proposta",
    cards: [
      { id: "9", name: "André Costa", company: "MegaSoft", value: "R$ 89.000" },
      { id: "10", name: "Beatriz Ferreira", company: "DataFlow", value: "R$ 63.000" },
    ],
  },
  {
    id: "negociacao",
    title: "Negociação",
    cards: [
      { id: "11", name: "Ricardo Mendes", company: "CloudFirst", value: "R$ 120.000" },
    ],
  },
  {
    id: "fechado",
    title: "Fechado",
    cards: [
      { id: "12", name: "Carolina Dias", company: "SmartRetail", value: "R$ 95.000" },
      { id: "13", name: "Thiago Ribeiro", company: "LogiTech", value: "R$ 47.000" },
    ],
  },
];

export const simulationMessages = [
  { role: "client" as const, message: "Olá, recebi a proposta de vocês. Achei interessante, mas o valor está um pouco acima do nosso orçamento." },
  { role: "client" as const, message: "Nosso budget para esse trimestre é de R$ 30.000 e vocês estão pedindo R$ 45.000." },
  { role: "client" as const, message: "Além disso, o concorrente de vocês ofereceu um pacote similar por R$ 28.000." },
];

export const simulationScores = {
  comunicacao: 72,
  persuasao: 65,
  negociacao: 58,
  geral: 68,
};

export const aiModels = [
  {
    id: "gpt",
    name: "GPT",
    description: "Criação de scripts, propostas e análises.",
    icon: "brain",
    color: "from-green-500 to-emerald-600",
  },
  {
    id: "gemini",
    name: "Gemini",
    description: "Pesquisa de mercado e concorrência.",
    icon: "sparkles",
    color: "from-blue-500 to-cyan-600",
  },
  {
    id: "nanoBanana",
    name: "Nano Banana",
    description: "Criação de imagens para marketing.",
    icon: "image",
    color: "from-yellow-500 to-orange-600",
  },
  {
    id: "flow",
    name: "Flow",
    description: "Criação de vídeos promocionais.",
    icon: "video",
    color: "from-purple-500 to-pink-600",
  },
];

export const chatMessages = [
  { role: "assistant" as const, content: "Olá! Como posso ajudar suas vendas hoje?" },
  { role: "user" as const, content: "Preciso criar uma proposta comercial para um cliente de tecnologia." },
  { role: "assistant" as const, content: "Ótimo! Vou te ajudar com isso. Para criar uma proposta personalizada, preciso de algumas informações:\n\n1. **Nome da empresa cliente**\n2. **Serviço oferecido**\n3. **Valor estimado**\n4. **Prazo de entrega**\n\nCom esses dados, posso gerar uma proposta profissional e persuasiva. Quer começar?" },
];

export const mockImages = [
  { id: 1, prompt: "Banner corporativo tecnologia azul", url: "https://placehold.co/400x400/1a1a2e/7c3aed?text=Banner+Tech" },
  { id: 2, prompt: "Logo minimalista vendas IA", url: "https://placehold.co/400x400/16213e/7c3aed?text=Logo+IA" },
  { id: 3, prompt: "Infográfico métricas vendas", url: "https://placehold.co/400x400/0f3460/7c3aed?text=Infografico" },
  { id: 4, prompt: "Post Instagram produto SaaS", url: "https://placehold.co/400x400/1a1a2e/7c3aed?text=Post+SaaS" },
  { id: 5, prompt: "Header email marketing premium", url: "https://placehold.co/400x400/16213e/7c3aed?text=Email+MKT" },
  { id: 6, prompt: "Capa apresentação comercial", url: "https://placehold.co/400x400/0f3460/7c3aed?text=Apresentacao" },
];

export const plans = [
  {
    name: "Gratuito",
    price: "R$ 0",
    period: "/mês",
    features: ["5 propostas/mês", "Hub de IA básico", "CRM limitado", "1 usuário"],
    cta: "Começar Grátis",
    highlighted: false,
  },
  {
    name: "Profissional",
    price: "R$ 197",
    period: "/mês",
    features: ["Propostas ilimitadas", "Hub de IA completo", "CRM avançado", "Simulações de clientes", "Criação de imagens", "5 usuários", "Suporte prioritário"],
    cta: "Assinar Agora",
    highlighted: true,
  },
  {
    name: "Empresarial",
    price: "R$ 497",
    period: "/mês",
    features: ["Tudo do Profissional", "Criação de vídeos", "API dedicada", "Usuários ilimitados", "Gerente de conta", "SLA 99.9%", "Treinamento personalizado"],
    cta: "Falar com Vendas",
    highlighted: false,
  },
];
