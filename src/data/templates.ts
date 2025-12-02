import { LucideIcon } from 'lucide-react';

// 1. Definição da Interface (Tipagem)
export interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  style: string;
  audience: string;
  function: string;
  image: string;
  demoUrl: string;
  techStack: string[];
  responsiveLevel: number;
  pages: string[];
  features: string[];
  featured: boolean;
  youtubeVideo?: string; // Opcional, pois nem todos têm vídeo
  credentials?: {
    login: string;
    password: string;
  };
}

// 2. Constantes para Filtros (Centralizadas para garantir consistência)
export const categories = ['E-commerce', 'Portfólio', 'Corporativo', 'Blog', 'Landing Page', 'Dashboard', 'Saúde & Fitness', 'Gestão SaaS', 'Marketing', 'I.A', 'Núvem'];
export const styles = ['Minimalista', 'Moderno', 'Criativo', 'Elegante', 'Ousado', 'Clássico', 'Profissional', 'Gerador', 'Automação'];
export const audiences = ['Startups', 'Empresas', 'Freelancers', 'Agências', 'Pequenos Negócios', 'Pessoal', 'Barbearias', 'Consumidores'];
export const functions = ['Vendas', 'Portfólio', 'Institucional', 'Marketing', 'Educacional', 'Personal AI', 'Administrativo', 'Ofertas', 'Agendamento', 'Blog', 'eCommerce'];

// 3. Fonte Única de Dados dos Templates
export const templates: Template[] = [
  {
    id: 'webgym-ai',
    name: 'WebGym',
    description: 'Seu Treinador de Fitness Digital Pessoal powered by AI e Google Gemini',
    category: 'Saúde & Fitness',
    style: 'Moderno',
    audience: 'Pessoal',
    function: 'Personal AI',
    image: 'https://i.ibb.co/ccHpcVxz/carrossel-webgym.png',
    demoUrl: 'https://webgymbeta.netlify.app/login',
    techStack: ['React', 'TypeScript', 'Tailwind', 'Supabase', 'Gemini AI'],
    responsiveLevel: 5,
    pages: ['Login', 'Dashboard', 'Treinos', 'Dieta', 'Perfil'],
    features: ['IA Gemini Personalizada', 'Tracking de Progresso', 'Modo Escuro', 'Auth Seguro'],
    featured: true, // Aparece no Hero
    youtubeVideo: 'https://youtu.be/vrvd4c6wmXo',
    credentials: {
      login: 'teste@webgym.com',
      password: '12345678'
    }
  },
  {
    id: 'david-barber',
    name: 'David Barber (WebSystem)',
    description: 'Sistema administrativo completo para gestão de barbearias',
    category: 'Gestão SaaS',
    style: 'Profissional',
    audience: 'Barbearias',
    function: 'Administrativo',
    image: 'https://i.ibb.co/sJDzxJ6x/carrossel-david-barber.png',
    demoUrl: 'https://davidbarbersystem.netlify.app/login',
    techStack: ['React', 'Next.js', 'TypeScript', 'Supabase', 'Tailwind'],
    responsiveLevel: 5,
    pages: ['Dashboard', 'Agenda', 'Gestão Financeira', 'Serviços'],
    features: ['Agendamento Real-time', 'Painel Administrativo', 'Gestão de Clientes', 'Dashboard Financeiro'],
    featured: true, // Aparece no Hero
    youtubeVideo: 'https://youtu.be/I5HKCaMNmT8',
    credentials: {
      login: 'teste@websystem.com',
      password: '12345678'
    }
  },
  {
    id: 'promoforia',
    name: 'Promoforia',
    description: 'Divulgação das melhores ofertas de grandes empresas, responsivo e seguro',
    category: 'Marketing',
    style: 'Elegante',
    audience: 'Consumidores',
    function: 'Ofertas',
    image: 'https://i.ibb.co/qFRsF4qT/carrossel-promoforia.png',
    demoUrl: 'https://promoforia.netlify.app/',
    techStack: ['React', 'TypeScript', 'Node.js', 'Python', 'MongoDB'],
    responsiveLevel: 5,
    pages: ['Home', 'Ofertas', 'Categorias', 'Detalhes'],
    features: ['Busca Inteligente', 'Segurança Avançada', 'Integração Multi-lojas', 'Alta Performance'],
    featured: true, // Aparece no Hero
    youtubeVideo: 'https://youtu.be/ZXOcyJeiE9E',
    credentials: {
      login: 'teste@promoforia.com',
      password: 'promo#user'
    }
  },
  {
    id: 'ecommerce-minimal',
    name: 'David Barber (Landing Page)',
    description: 'Website para o cliente agendar um horário com o profissional.',
    category: 'Landing Page',
    style: 'Portfólio',
    audience: 'Pequenos Negócios',
    function: 'eCommerce',
    image: 'https://i.ibb.co/wF8jPHmZ/carrossel-landing-page.png',
    demoUrl: 'https://davidbarbersystem.netlify.app',
    techStack: ['React', 'Tailwind CSS', 'Stripe'],
    responsiveLevel: 5,
    pages: ['Home', 'Produtos', 'Carrinho', 'Checkout', 'Conta'],
    features: ['Real-time', 'Agendamento facilitado', 'Portfólio', 'SEO otimizado'],
    featured: true, // Também pode aparecer no Hero se desejar
    youtubeVideo: 'https://youtu.be/X_dg80QovFA',
    credentials: { 
      login: 'admin@davidbarber.com',
      password: 'password123'
    }
  },
  {
    id: 'blog-personal',
    name: 'WebNote',
    description: 'Comunicação entre setores',
    category: 'Núvem',
    style: 'Corporativo',
    audience: 'Freelancers',
    function: 'Blog',
    image: 'https://i.ibb.co/H9yc64r/carrossel-4.png',
    demoUrl: 'https://webnotesp.vercel.app',
    techStack: ['React', 'Markdown', 'Comments API'],
    responsiveLevel: 5,
    pages: ['Home', 'Posts', 'Categorias', 'Sobre', 'Contato'],
    features: ['Conexão entre funcionários', 'Lembrete de tarefas', 'Agilidade nos relatórios', 'Escalável'],
    featured: false,
    youtubeVideo: 'https://youtu.be/XQDl3hjicGA',
    credentials: {
      login: 'writer@webnote.com',
      password: 'write_safe'
    }
  },
  {
    id: 'services-consultancy',
    name: "D'pazz Imports",
    description: 'E-comerce completo',
    category: 'E-commerce',
    style: 'Vendas',
    audience: 'Freelancers',
    function: 'Agendamento',
    image: 'https://i.ibb.co/C35fr2qw/carrossel-3.png',
    demoUrl: 'https://preview.themeforest.net/item/consoel-business-consulting-html-template/full_screen_preview/49147260',
    techStack: ['React', 'Calendar', 'Payment'],
    responsiveLevel: 5,
    pages: ['Home', 'Serviços', 'Agenda', 'Sobre', 'Contato'],
    features: ['Compra online', 'Pagamento integrado', 'Controle de estoque', 'API Correios e WhatsApp'],
    featured: false,
    youtubeVideo: "https://youtu.be/r3u2SRcnpmU",
    credentials: {
      login: 'admin@dpazz.com',
      password: 'import@123'
    }
  }
];