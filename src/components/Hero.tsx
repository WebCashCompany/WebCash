import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { ArrowRight, Play, Star, Users, Zap, Sparkles, TrendingUp, Award, Code } from 'lucide-react';
// Certifique-se de que o caminho esteja correto
import TemplatePreview from './TemplatePreview'; 

// =======================================================
// TIPAGEM (Para evitar ts-ignore e erros)
// =======================================================
export interface TemplateProps {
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
}

// =======================================================
// DADOS (Idealmente, mova isso para um arquivo data.ts)
// =======================================================
const templatesData: TemplateProps[] = [
    {
      id: 'ecommerce-minimal',
      name: 'WebSystem (Landing Page)',
      description: 'Template minimalista para e-commerce com foco na experiência do usuário',
      category: 'Loja Online',
      style: 'Minimal',
      audience: 'Pequenos Negócios',
      function: 'eCommerce',
      image: 'https://i.postimg.cc/TYjPjp9P/20251124-2332-Sistema-de-Agendamentos-Moderno-simple-compose-01kawdk35cf9pbfk364wc0wt80.png',
      demoUrl: 'https://davidbarber.netlify.app',
      techStack: ['React', 'Tailwind CSS', 'Stripe'],
      responsiveLevel: 5,
      pages: ['Home', 'Produtos', 'Carrinho', 'Checkout', 'Conta'],
      features: ['Carrinho integrado', 'Pagamento Stripe', 'Gestão de estoque', 'SEO otimizado'],
      featured: true
    },
    {
      id: 'portfolio-creative',
      name: 'WebSystem (Dashboard)',
      description: 'Análise e gestão financeira para empresas',
      category: 'Portfólio',
      style: 'Vibrante',
      audience: 'Freelancers',
      function: 'Portfólio',
      image: 'https://i.postimg.cc/sXSzVNHM/task-01kawdk29xemnra3f43kqb4znx-1764037960-img-0.webp',
      demoUrl: 'https://davidbarbersystem.netlify.app/',
      techStack: ['React', 'Framer Motion', 'CSS Grid'],
      responsiveLevel: 5,
      pages: ['Home', 'Portfólio', 'Sobre', 'Contato'],
      features: ['Galeria interativa', 'Animações suaves', 'Modo escuro', 'Formulário de contato'],
      featured: true
    },
    {
      id: 'restaurant-modern',
      name: 'Promoforia',
      description: 'Automação para vendas afiliadas',
      category: 'Restaurante',
      style: 'Clean',
      audience: 'Pequenos Negócios',
      function: 'Agendamento',
      image: 'https://i.postimg.cc/QC3BQPFv/task-01kawexndfeeqvmznwg5eb9azc-1764039348-img-1.webp',
      demoUrl: '',
      techStack: ['React', 'Calendar API', 'Maps'],
      responsiveLevel: 5,
      pages: ['Home', 'Menu', 'Reservas', 'Sobre', 'Contato'],
      features: ['Sistema de reservas', 'Menu digital', 'Integração com mapas', 'Reviews'],
      featured: true
    },
    {
      id: 'agency-corporate',
      name: 'WebGym',
      description: 'Personal trainer online',
      category: 'Agência',
      style: 'Corporativo',
      audience: 'Agências',
      function: 'Portfólio',
      image: 'https://i.postimg.cc/pT1jHy7H/task-01kawebgzafbtbw0tr2mef2bn4-1764038779-img-1.webp',
      demoUrl: 'https://webgymbeta.netlify.app/login',
      techStack: ['React', 'TypeScript', 'Analytics'],
      responsiveLevel: 5,
      pages: ['Home', 'Serviços', 'Cases', 'Equipe', 'Contato'],
      features: ['Cases de sucesso', 'Equipe dinâmica', 'Analytics integrado', 'CRM'],
      featured: false
    },
    {
      id: 'blog-personal',
      name: 'WebNote',
      description: 'Comunicação entre setores',
      category: 'Blog',
      style: 'Clean',
      audience: 'Freelancers',
      function: 'Blog',
      image: 'https://i.postimg.cc/HxHzxSTt/task-01kawgfrerfcxtrjwmrj4h4xe9-1764041011-img-0.webp',
      demoUrl: 'https://preview.themeforest.net/item/rogan-personal-blog-template/full_screen_preview/25944118',
      techStack: ['React', 'Markdown', 'Comments API'],
      responsiveLevel: 5,
      pages: ['Home', 'Posts', 'Categorias', 'Sobre', 'Contato'],
      features: ['Editor markdown', 'Sistema de comentários', 'Categorização', 'Newsletter'],
      featured: false
    },
    {
      id: 'services-consultancy',
      name: "D'pazz Imports",
      description: 'E-comerce completo',
      category: 'Consultoria',
      style: 'Corporativo',
      audience: 'Freelancers',
      function: 'Agendamento',
      image: 'https://i.postimg.cc/nLfthtgm/task-01kawf4g21fdmb3ktkewb9vybe-1764039593-img-1.webp',
      demoUrl: 'https://preview.themeforest.net/item/consoel-business-consulting-html-template/full_screen_preview/49147260',
      techStack: ['React', 'Calendar', 'Payment'],
      responsiveLevel: 5,
      pages: ['Home', 'Serviços', 'Agenda', 'Sobre', 'Contato'],
      features: ['Agendamento online', 'Pagamento integrado', 'Videoconferência', 'CRM'],
      featured: false
    }
];

const Hero: React.FC = () => {
  // Filtra apenas templates marcados como featured: true
  const featuredTemplates = useMemo(() => templatesData.filter(t => t.featured), []);

  const [currentTemplate, setCurrentTemplate] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  
  // Controle do Modal
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateProps | null>(null);
   
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
   
  const rotateX = useTransform(mouseY, [-300, 300], [5, -5]);
  const rotateY = useTransform(mouseX, [-300, 300], [-5, 5]);

  useEffect(() => {
    // Pausa o carrossel se o mouse estiver em cima OU se o modal estiver aberto
    if (!isHovering && !selectedTemplate && featuredTemplates.length > 0) {
      const timer = setInterval(() => {
        setDirection(1);
        setCurrentTemplate((prev) => (prev + 1) % featuredTemplates.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [featuredTemplates.length, isHovering, selectedTemplate]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleTemplateChange = (index: number) => {
    setDirection(index > currentTemplate ? 1 : -1);
    setCurrentTemplate(index);
  };

  const handleOpenPreview = () => {
    const currentItem = featuredTemplates[currentTemplate];
    if (currentItem) {
       setSelectedTemplate(currentItem);
    }
  };

  const stats = [
    { icon: Users, value: 'SEO', label: 'Top Resultados', color: 'text-[#03af00]' },
    { icon: Star, value: '5.0', label: 'Avaliação', color: 'text-yellow-500' },
    { icon: Zap, value: 'Ultra', label: 'Rápido', color: 'text-purple-500' }
  ];

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 800 : -800,
      opacity: 0,
      scale: 0.85,
      rotateY: direction > 0 ? 20 : -20,
      filter: 'blur(6px)'
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.9,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -800 : 800,
      opacity: 0,
      scale: 0.85,
      rotateY: direction > 0 ? -20 : 20,
      filter: 'blur(6px)',
      transition: {
        duration: 0.9,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    })
  };
   
  if (featuredTemplates.length === 0) {
      return (
          <section id="inicio" className="min-h-screen flex items-center justify-center dark:bg-gray-900">
              <p className="text-xl text-white">Nenhum template destacado encontrado.</p>
          </section>
      );
  }

  const currentItem = featuredTemplates[currentTemplate];

  return (
    <section id="inicio" className="relative min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl"
          style={{ background: 'linear-gradient(to right, #03af0033, #02d90033)' }}
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-gradient-to-r from-purple-200 to-pink-200 dark:from-purple-900 dark:to-pink-900 rounded-full blur-3xl"
        />
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-200/20 to-transparent rounded-full blur-2xl" />
        </motion.div>
      </div>

      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{ backgroundColor: '#03af0050' }}
          initial={{
            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
            y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000)
          }}
          animate={{
            y: [null, Math.random() * -100, Math.random() * 100],
            x: [null, Math.random() * -50, Math.random() * 50],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            delay: Math.random() * 5
          }}
        />
      ))}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8 z-10"
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg border"
                style={{
                  background: 'linear-gradient(to right, #03af0020, #02d90020)',
                  color: '#03af00',
                  borderColor: '#03af0040',
                  boxShadow: '0 10px 15px -3px rgba(3, 175, 0, 0.1)'
                }}
              >
                <Code size={16} className="mr-2" />
                Personalizado para você!
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white leading-[1.1]"
              >
                O Sistema que Você 
                <motion.span
                  animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                  transition={{ duration: 5, repeat: Infinity }}
                  className="bg-clip-text text-transparent bg-[length:200%_auto]"
                  style={{ backgroundImage: 'linear-gradient(to right, #03af00, #02d900, #03af00)' }}
                >
                  &nbsp;Deseja!
                </motion.span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-lg leading-relaxed"
              >
                Sistemas profissionais, customização intuitiva e hospedagem gratuita. 
                <span className="font-semibold" style={{ color: '#03af00' }}> Tudo que você precisa</span> para ter presença digital em minutos.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              {/* ======================================================= */}
              {/* BOTÃO CORRIGIDO: Agora é um 'motion.a' completo         */}
              {/* ======================================================= */}
              <motion.a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-8 py-4 text-white rounded-2xl font-bold text-lg overflow-hidden shadow-2xl transition-all duration-300 inline-flex items-center justify-center cursor-pointer"
                style={{
                  backgroundImage: 'linear-gradient(to right, #03af00, #02d900, #028f00)',
                  boxShadow: '0 25px 50px -12px rgba(3, 175, 0, 0.3)'
                }}
              >
                <motion.div
                  className="absolute inset-0"
                  style={{ backgroundImage: 'linear-gradient(to right, #028f00, #02d900)' }}
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '0%' }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative flex items-center justify-center z-10">
                  Começar Agora
                  <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
              </motion.a>

              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOpenPreview}
                className="group relative px-8 py-4 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-2xl font-bold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl overflow-hidden"
                style={{ borderColor: '#03af00' }}
              >
                <motion.div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to right, #03af0010, #02d90010)' }}
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative flex items-center justify-center">
                  <Play size={20} className="mr-2" />
                  Ver Demo
                </span>
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200 dark:border-gray-700"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="text-center group cursor-pointer"
                >
                  <motion.div 
                    className="flex justify-center mb-3"
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                  >
                    <div 
                      className="p-3 rounded-2xl group-hover:shadow-lg transition-all duration-300"
                      style={{
                        background: index === 0 
                          ? 'linear-gradient(to bottom right, #03af0020, #02d90020)'
                          : 'linear-gradient(to bottom right, rgb(254 249 195), rgb(254 240 138))'
                      }}
                    >
                      <stat.icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                  </motion.div>
                  <div className="text-3xl font-black text-gray-900 dark:text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Template Carousel */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <div className="relative w-full h-96 lg:h-[550px]">
              <motion.div
                style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                onMouseMove={handleMouseMove}
                className="relative w-full h-full"
              >
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={currentTemplate} 
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="absolute inset-0 bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden"
                    style={{
                      transformStyle: 'preserve-3d',
                      backfaceVisibility: 'hidden',
                      zIndex: 1
                    }}
                  >
                    <motion.div
                      className="relative w-full h-full overflow-hidden"
                      initial={{ scale: 1 }}
                      animate={{ 
                        scale: 1.05,
                        x: [0, -5, 5, -3, 3, 0],
                        y: [0, -3, 3, -5, 5, 0]
                      }}
                      transition={{ 
                        scale: { duration: 20, repeat: Infinity, repeatType: 'reverse' },
                        x: { duration: 15, repeat: Infinity, ease: 'easeInOut' },
                        y: { duration: 18, repeat: Infinity, ease: 'easeInOut' }
                      }}
                    >
                      <img
                        src={currentItem.image}
                        alt={currentItem.name}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
                    />
                    
                    <motion.div 
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="absolute bottom-0 left-0 right-0 p-8 text-white"
                    >
                        <div className="p-3 -m-3 rounded-lg backdrop-blur-sm bg-black/30 transition-all duration-300"> 
                        <motion.div
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.4 }}
                        >
                          <h3 className="text-2xl font-black mb-2 flex items-center">
                            {currentItem.name}
                            <Award className="ml-2 w-5 h-5 text-yellow-400" />
                          </h3>
                          <p className="text-base opacity-90 mb-4 font-medium">
                            {currentItem.description}
                          </p>
                          <div className="flex items-center gap-2 flex-wrap">
                            <motion.span 
                              whileHover={{ scale: 1.1 }}
                              className="px-4 py-1.5 text-xs font-bold rounded-full shadow-lg"
                              style={{ backgroundImage: 'linear-gradient(to right, #03af00, #02d900)' }}
                            >
                              {currentItem.category}
                            </motion.span>
                            <motion.span 
                              whileHover={{ scale: 1.1 }}
                              className="px-4 py-1.5 bg-white/20 backdrop-blur-md text-xs font-bold rounded-full border border-white/30"
                            >
                              {currentItem.style}
                            </motion.span>
                            <motion.span 
                              whileHover={{ scale: 1.1 }}
                              className="px-4 py-1.5 bg-white/20 backdrop-blur-md text-xs font-bold rounded-full border border-white/30 flex items-center"
                            >
                              <TrendingUp className="w-3 h-3 mr-1" />
                              Popular
                            </motion.span>
                          </div>
                        </motion.div>
                        </div>
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              {/* Floating Elements */}
              <motion.div
                animate={{ 
                  y: [0, -20, 0],
                  rotate: [0, 10, 0]
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-6 -right-6 w-20 h-20 rounded-2xl shadow-2xl flex items-center justify-center backdrop-blur-sm border-4 border-white dark:border-gray-800 pointer-events-none"
                style={{ 
                  backgroundImage: 'linear-gradient(to bottom right, #03af00, #02d900)',
                  boxShadow: '0 25px 50px -12px rgba(3, 175, 0, 0.4)',
                  zIndex: 50
                }}
              >
                <Zap className="w-10 h-10 text-white" />
              </motion.div>

              <motion.div
                animate={{ 
                  y: [0, 15, 0],
                  rotate: [0, -10, 0]
                }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl shadow-2xl shadow-purple-500/40 flex items-center justify-center backdrop-blur-sm border-4 border-white dark:border-gray-800 pointer-events-none"
                style={{ zIndex: 50 }}
              >
                <Star className="w-8 h-8 text-white" />
              </motion.div>

              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: 360
                }}
                transition={{ duration: 6, repeat: Infinity, delay: 2 }}
                className="absolute top-1/2 -right-8 w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full shadow-2xl shadow-yellow-500/40 flex items-center justify-center backdrop-blur-sm border-4 border-white dark:border-gray-800 pointer-events-none"
                style={{ zIndex: 50 }}
              >
                <Sparkles className="w-6 h-6 text-white" />
              </motion.div>

              {/* Template Indicators */}
              <div className="flex justify-center gap-3 mt-8">
                {featuredTemplates.map((template, index) => (
                  <motion.button
                    key={index}
                    onClick={() => handleTemplateChange(index)}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className={`relative h-3 rounded-full transition-all duration-500 overflow-hidden ${
                      index === currentTemplate
                        ? 'w-12'
                        : 'w-3 bg-gray-300 dark:bg-gray-600'
                    }`}
                    style={index === currentTemplate ? {
                      backgroundImage: 'linear-gradient(to right, #03af00, #02d900)'
                    } : {}}
                  >
                    {index === currentTemplate && (
                      <motion.div
                        className="absolute inset-0 bg-white"
                        initial={{ x: '-100%' }}
                        animate={{ x: '100%' }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                        style={{ opacity: 0.3 }}
                      />
                    )}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>


      <TemplatePreview
        template={selectedTemplate}
        onClose={() => setSelectedTemplate(null)}
        onSelectTemplate={(template: TemplateProps) => {
          console.log("Template selecionado para compra/solicitação:", template.name);
          setSelectedTemplate(null);
        }}
      />
    </section>
  );
};

export default Hero;