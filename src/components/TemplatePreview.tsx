import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Filter, Search, Star, ArrowRight, X, TrendingUp, Cpu, ExternalLink, Smartphone, Monitor, Code, MessageSquare, Eye, Loader, Share2, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- FUNÇÕES E DADOS ---

const extractVideoId = (urlOrId) => {
  if (!urlOrId) return null;
  const urlRegex = /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/|shorts\/))([\w-]{11})/;
  const match = urlOrId.match(urlRegex);
  if (match && match[1]) return match[1];
  if (urlOrId.length === 11 && /^[a-zA-Z0-9_-]+$/.test(urlOrId)) return urlOrId;
  return null;
};

const categories = ['E-commerce', 'Portfólio', 'Corporativo', 'Blog', 'Landing Page', 'Dashboard'];
const styles = ['Minimalista', 'Moderno', 'Criativo', 'Elegante', 'Ousado', 'Clássico'];
const audiences = ['Startups', 'Empresas', 'Freelancers', 'Agências', 'Pequenos Negócios'];
const functions = ['Vendas', 'Portfólio', 'Institucional', 'Marketing', 'Educacional'];

const templates = [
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
    featured: true,
    youtubeVideo: 'https://youtu.be/X_dg80QovFA'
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
    featured: true,
    youtubeVideo: 'https://youtu.be/I5HKCaMNmT8'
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
    demoUrl: 'https://promoforia.netlify.app',
    techStack: ['React', 'Calendar API', 'Maps'],
    responsiveLevel: 5,
    pages: ['Home', 'Menu', 'Reservas', 'Sobre', 'Contato'],
    features: ['Sistema de reservas', 'Menu digital', 'Integração com mapas', 'Reviews'],
    featured: true,
    youtubeVideo: 'https://youtu.be/ZXOcyJeiE9E'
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
    featured: false,
    youtubeVideo: 'https://youtu.be/vrvd4c6wmXo'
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
    demoUrl: 'https://webnotesp.vercel.app',
    techStack: ['React', 'Markdown', 'Comments API'],
    responsiveLevel: 5,
    pages: ['Home', 'Posts', 'Categorias', 'Sobre', 'Contato'],
    features: ['Editor markdown', 'Sistema de comentários', 'Categorização', 'Newsletter'],
    featured: false,
    youtubeVideo: 'https://youtu.be/XQDl3hjicGA'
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
    featured: false,
    youtubeVideo: "https://youtu.be/r3u2SRcnpmU"
  }
];

// --- COMPONENTES AUXILIARES ---

const MovingStar = ({ delay, speed, layer, index }) => {
  const [position, setPosition] = useState(() => ({
    x: (index * 13.37) % 100,
    y: (index * 17.89) % 100
  }));
  useEffect(() => {
    const interval = setInterval(() => {
      setPosition({
        x: Math.random() * 100,
        y: Math.random() * 100
      });
    }, speed);
    return () => clearInterval(interval);
  }, [speed]);
  const size = layer === 1 ? 1 : layer === 2 ? 2 : 3;
  const color = layer === 1 ? 'bg-white' : layer === 2 ? 'bg-[#03af00]' : 'bg-[#04d900]';
  const glow = layer === 1 ? 'rgba(255,255,255,0.6)' : layer === 2 ? 'rgba(3,175,0,0.6)' : 'rgba(4,217,0,0.8)';
  return (
    <div
      className={`absolute ${color} rounded-full transition-all ease-in-out`}
      style={{
        width: `${size}px`, height: `${size}px`, left: `${position.x}%`, top: `${position.y}%`,
        transitionDuration: `${speed}ms`, boxShadow: `0 0 ${size * 3}px ${glow}`,
        animation: `twinkle ${2 + Math.random() * 2}s ease-in-out infinite ${delay}s`
      }}
    />
  );
};

const ConnectionLines = ({ card1Ref, card2Ref, isActive, color }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef();

  const PRIMARY_COLOR = color === 'blue' ? '#06b6d4' : '#03af00';
  const SHADOW_COLOR = color === 'blue' ? 'rgba(6, 182, 212, 0.8)' : 'rgba(4, 217, 0, 0.8)';
  const SECONDARY_COLOR = color === 'blue' ? 'rgba(6, 182, 212, 0.6)' : 'rgba(3, 175, 0, 0.6)';

  useEffect(() => {
    if (!isActive || !card1Ref.current || !card2Ref.current || !canvasRef.current) {
      if (animationRef.current) { cancelAnimationFrame(animationRef.current); animationRef.current = null; }
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const containerRect = canvas.parentElement.getBoundingClientRect();
    
    const getCardPositions = () => {
      const rect1 = card1Ref.current.getBoundingClientRect();
      const rect2 = card2Ref.current.getBoundingClientRect();
      const points1 = [
        { x: rect1.right - containerRect.left, y: rect1.top + rect1.height / 2 - containerRect.top },
        { x: rect1.right - containerRect.left, y: rect1.top + rect1.height * 0.3 - containerRect.top },
        { x: rect1.right - containerRect.left, y: rect1.top + rect1.height * 0.7 - containerRect.top }
      ];
      const points2 = [
        { x: rect2.left - containerRect.left, y: rect2.top + rect2.height / 2 - containerRect.top },
        { x: rect2.left - containerRect.left, y: rect2.top + rect2.height * 0.3 - containerRect.top },
        { x: rect2.left - containerRect.left, y: rect2.top + rect2.height * 0.7 - containerRect.top }
      ];
      return { points1, points2 };
    };

    const resizeCanvas = () => { canvas.width = containerRect.width; canvas.height = containerRect.height; };
    resizeCanvas();

    let frame = 0;
    const animate = () => {
      resizeCanvas();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const { points1, points2 } = getCardPositions();
      points1.forEach((p1, i) => {
        points2.forEach((p2, j) => {
          const gradient = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
          gradient.addColorStop(0, SECONDARY_COLOR); gradient.addColorStop(0.5, PRIMARY_COLOR); gradient.addColorStop(1, SECONDARY_COLOR);
          ctx.strokeStyle = gradient; ctx.lineWidth = 1.5; ctx.shadowBlur = 8; ctx.shadowColor = SHADOW_COLOR;
          
          const offset = Math.sin((frame + i * 15 + j * 20) / 60) * 20;
          const midX = (p1.x + p2.x) / 2;
          const midY = (p1.y + p2.y) / 2 + offset;
          ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.quadraticCurveTo(midX, midY, p2.x, p2.y); ctx.stroke();

          if ((i + j) % 2 === 0) {
            const t = ((frame * 0.5) % 100) / 100;
            const x = Math.pow(1 - t, 2) * p1.x + 2 * (1 - t) * t * midX + Math.pow(t, 2) * p2.x;
            const y = Math.pow(1 - t, 2) * p1.y + 2 * (1 - t) * t * midY + Math.pow(t, 2) * p2.y;
            ctx.beginPath(); ctx.arc(x, y, 2.5, 0, Math.PI * 2); ctx.fillStyle = PRIMARY_COLOR; ctx.shadowBlur = 10; ctx.fill();
          }
        });
      });
      frame++; animationRef.current = requestAnimationFrame(animate);
    };
    animationRef.current = requestAnimationFrame(animate);
    return () => { if (animationRef.current) cancelAnimationFrame(animationRef.current); };
  }, [isActive, card1Ref, card2Ref, PRIMARY_COLOR, SHADOW_COLOR, SECONDARY_COLOR]);

  if (!isActive) return null;
  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" style={{ zIndex: 5 }} />;
};

const YouTubePreview = ({ videoId, isHovered }) => {
  const [key, setKey] = useState(0);
  useEffect(() => { if (!isHovered) setKey(prev => prev + 1); }, [isHovered]);
  if (!videoId) return null;
  const youtubeUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&modestbranding=1&playlist=${videoId}`;
  return (
    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <iframe key={key} src={youtubeUrl} className="w-full h-full border-0" title="Preview de vídeo" loading="lazy" allow="autoplay; encrypted-media" style={{ pointerEvents: 'none' }} />
      <div className="absolute inset-0 bg-black/5 pointer-events-none" />
    </div>
  );
};

// --- COMPONENTE PREVIEW (MODAL) ---

const TemplatePreview = ({ template, onClose, onSelectTemplate }) => {
  const [viewMode, setViewMode] = useState('desktop');
  const [showLiveDemo, setShowLiveDemo] = useState(true);
  const [isIframeLoading, setIsIframeLoading] = useState(true);
  const [iframeError, setIframeError] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (template && showLiveDemo) {
      setIsIframeLoading(true);
      setIframeError(false);
    }
  }, [template, showLiveDemo]);

  if (!template) return null;

  const handleIframeLoad = () => { setIsIframeLoading(false); setIframeError(false); };
  const handleIframeError = () => { setIsIframeLoading(false); setIframeError(true); };
  const toggleLiveDemo = () => setShowLiveDemo(!showLiveDemo);

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}?template=${template.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Erro ao copiar:', err);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" onClick={onClose}>
      <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="absolute inset-4 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden flex flex-col" onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
          <div className="flex items-center space-x-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{template.name}</h2>
            {template.featured && <Star className="w-6 h-6 text-yellow-500 fill-current" />}
          </div>

          <div className="flex items-center space-x-4">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleShare} className={`flex items-center px-4 py-2 rounded-lg transition-all ${copied ? 'bg-[#03af00] text-white' : 'bg-blue-500 text-white hover:bg-blue-600'}`}>
              {copied ? <><Check size={18} className="mr-2" />Copiado!</> : <><Share2 size={18} className="mr-2" />Compartilhar</>}
            </motion.button>

            {template.demoUrl && (
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={toggleLiveDemo} className={`flex items-center px-4 py-2 rounded-lg transition-all ${showLiveDemo ? 'bg-[#03af00] text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`}>
                <Eye size={18} className="mr-2" />{showLiveDemo ? 'Ver Imagem' : 'Demo ao Vivo'}
              </motion.button>
            )}

            {showLiveDemo && (
              <div className="flex rounded-lg border border-gray-300 dark:border-gray-700 overflow-hidden">
                <button onClick={() => setViewMode('desktop')} className={`p-3 transition-colors ${viewMode === 'desktop' ? 'bg-[#03af00] text-white' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300'}`}><Monitor size={20} /></button>
                <button onClick={() => setViewMode('mobile')} className={`p-3 transition-colors ${viewMode === 'mobile' ? 'bg-[#03af00] text-white' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300'}`}><Smartphone size={20} /></button>
              </div>
            )}
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} onClick={onClose} className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"><X size={24} /></motion.button>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 overflow-hidden">
          <div className="flex-1 bg-gray-100 dark:bg-gray-800 relative overflow-auto">
            {showLiveDemo && template.demoUrl ? (
              <div className="w-full h-full flex items-center justify-center p-8">
                <motion.div key={viewMode} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`bg-white rounded-lg shadow-2xl transition-all duration-300 ${viewMode === 'desktop' ? 'w-full h-full' : 'w-[375px] h-[667px]'}`}>
                  {isIframeLoading && <div className="absolute inset-0 flex items-center justify-center bg-white dark:bg-gray-800 rounded-lg z-10"><div className="text-center"><Loader className="w-12 h-12 text-[#03af00] animate-spin mx-auto mb-4" /><p className="text-gray-600 dark:text-gray-400">Carregando demo...</p></div></div>}
                  {iframeError && <div className="absolute inset-0 flex items-center justify-center bg-white dark:bg-gray-800 rounded-lg z-10 p-8"><div className="text-center max-w-md"><h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Não foi possível carregar a demo</h3><p className="text-gray-600 dark:text-gray-400 mb-6">Este site não permite iframe.</p><a href={template.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-6 py-3 bg-[#03af00] text-white rounded-lg font-semibold"><ExternalLink size={20} className="mr-2" />Abrir em Nova Aba</a></div></div>}
                  <iframe src={template.demoUrl} className="w-full h-full border-0 rounded-lg" title={`Demo: ${template.name}`} onLoad={handleIframeLoad} onError={handleIframeError} loading="lazy" />
                </motion.div>
                {template.demoUrl && <motion.a href={template.demoUrl} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className="absolute top-6 right-6 p-3 bg-[#03af00] text-white rounded-full shadow-lg z-20"><ExternalLink size={20} /></motion.a>}
              </div>
            ) : (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-lg shadow-xl mx-auto mt-8 w-[95%] h-[90%]"><div className="w-full h-full overflow-hidden rounded-lg"><img src={template.image} alt={template.name} className="w-full h-full object-cover" /></div></motion.div>
            )}
          </div>

          <div className="w-80 bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-700 overflow-y-auto flex-shrink-0 flex flex-col">
            <div className="p-6 space-y-6 flex-grow">
              <div><h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Descrição</h3><p className="text-gray-600 dark:text-gray-400">{template.description}</p></div>
              <div><h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Categorias</h3><div className="flex flex-wrap gap-2"><span className="px-3 py-1 bg-[#e6ffe6] dark:bg-[#04d900]/30 text-[#028f00] dark:text-[#04d900] text-sm rounded-full">{template.category}</span><span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm rounded-full">{template.style}</span></div></div>
              <div><h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Recursos</h3><ul className="space-y-2">{template.features.map((f, i) => <li key={i} className="flex items-center space-x-2 text-gray-600 dark:text-gray-400"><div className="w-2 h-2 bg-[#03af00] rounded-full" /><span>{f}</span></li>)}</ul></div>
              <div className="space-y-3 pt-6 border-t border-gray-200 dark:border-gray-700 mt-auto">
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => onSelectTemplate(template)} className="w-full flex items-center justify-center px-6 py-3 bg-gradient-to-r from-[#03af00] to-[#028f00] text-white rounded-lg font-semibold shadow-lg">
                  <MessageSquare size={20} className="mr-2" />Solicitar Este Template
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// --- COMPONENTE GRID (PRINCIPAL) ---

const TemplateGrid = () => {
  const [selectedTemplate, setSelectedTemplate] = useState(null); // Estado para controlar o modal
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [sortPopular, setSortPopular] = useState(false);
  const [sortAlphabetical, setSortAlphabetical] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [filters, setFilters] = useState({ category: 'Todos', style: 'Todos', audience: 'Todos', function: 'Todos' });
  
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const isClientCard = 'ecommerce-minimal';
  const isAdminCard = 'portfolio-creative';

  const filteredTemplates = useMemo(() => {
    let result = templates.filter(template => {
      const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) || template.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filters.category === 'Todos' || template.category === filters.category;
      const matchesStyle = filters.style === 'Todos' || template.style === filters.style;
      const matchesAudience = filters.audience === 'Todos' || template.audience === filters.audience;
      const matchesFunction = filters.function === 'Todos' || template.function === filters.function;
      return matchesSearch && matchesCategory && matchesStyle && matchesAudience && matchesFunction;
    });
    if (sortPopular) result = [...result].sort((a, b) => (a.featured === b.featured ? 0 : a.featured ? -1 : 1));
    if (sortAlphabetical) result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [searchTerm, filters, sortPopular, sortAlphabetical]);

  const handleFilterChange = (key, value) => setFilters(prev => ({ ...prev, [key]: value }));
  const clearAllFilters = () => { setFilters({ category: 'Todos', style: 'Todos', audience: 'Todos', function: 'Todos' }); setSearchTerm(''); setSortPopular(false); setSortAlphabetical(false); };
  
  const hasActiveFilters = Object.values(filters).some(v => v !== 'Todos') || searchTerm !== '' || sortPopular || sortAlphabetical;
  const isWebSystemCard = (id) => id === isClientCard || id === isAdminCard;
  const showConnection = isWebSystemCard(hoveredCard);
  const connectionColor = hoveredCard === isAdminCard ? 'blue' : 'green';

  return (
    <section id="sistemas" className="py-20 relative overflow-hidden bg-[#0f1419] min-h-screen">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-30">{[...Array(60)].map((_, i) => <MovingStar key={`layer1-${i}`} index={i} delay={Math.random() * 3} speed={5000 + Math.random() * 3000} layer={1} />)}</div>
        <div className="absolute inset-0 opacity-50">{[...Array(30)].map((_, i) => <MovingStar key={`layer2-${i}`} index={i + 60} delay={Math.random() * 2} speed={4000 + Math.random() * 2000} layer={2} />)}</div>
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px] animate-pulse" style={{ backgroundColor: 'rgba(3, 175, 0, 0.05)', animationDuration: '8s' }} />
      </div>
      <style>{`@keyframes twinkle { 0%, 100% { opacity: 0.3; transform: scale(0.8); } 50% { opacity: 1; transform: scale(1.4); } }`}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 backdrop-blur-sm border rounded-full mb-6" style={{ backgroundColor: 'rgba(3, 175, 0, 0.1)', borderColor: 'rgba(3, 175, 0, 0.3)' }}><Cpu className="w-4 h-4" style={{ color: '#04d900' }} /><span className="text-sm font-medium" style={{ color: '#04d900' }}>{templates.length} Sistemas Premium</span></div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Sistemas Profissionais</h2>
          <p className="text-lg text-gray-400">Explore nossa coleção de sistemas de alta qualidade</p>
        </div>

        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative group">
              <div className="absolute inset-0 rounded-lg blur-xl transition-all" style={{ backgroundColor: 'rgba(3, 175, 0, 0.05)' }} />
              <div className="relative"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" style={{ color: '#04d900' }} /><input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Buscar templates..." className="w-full pl-12 pr-12 py-3.5 bg-[#1a1f2e] border border-gray-700/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 transition-all" style={{ borderColor: 'rgba(3, 175, 0, 0.5)' }} />{searchTerm && <button onClick={() => setSearchTerm('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"><X className="w-5 h-5" /></button>}</div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowFilters(!showFilters)} className={`px-5 py-3.5 rounded-lg font-medium transition-all flex items-center gap-2 ${showFilters ? 'text-white shadow-lg' : 'bg-[#1a1f2e] border border-gray-700/50 text-gray-300'}`} style={showFilters ? { backgroundColor: '#03af00', boxShadow: '0 10px 15px -3px rgba(3, 175, 0, 0.25)' } : {}}><Filter className="w-5 h-5" /><span className="hidden sm:inline">Filtros</span></button>
              <button onClick={() => setSortPopular(!sortPopular)} className={`px-5 py-3.5 rounded-lg font-medium transition-all flex items-center gap-2 ${sortPopular ? 'text-white shadow-lg' : 'bg-[#1a1f2e] border border-gray-700/50 text-gray-300'}`} style={sortPopular ? { backgroundColor: '#06b6d4', boxShadow: '0 10px 15px -3px rgba(6, 182, 212, 0.25)' } : {}}><TrendingUp className="w-5 h-5" /><span className="hidden sm:inline">Popular</span></button>
            </div>
          </div>
          {showFilters && (
             <div className="bg-[#1a1f2e] border border-gray-700/50 rounded-lg p-6 backdrop-blur-sm">
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
               {['category', 'style', 'audience', 'function'].map(f => (
                 <div key={f}><label className="block text-sm font-medium text-gray-300 mb-2 capitalize">{f === 'audience' ? 'Público' : f === 'function' ? 'Função' : f}</label><select value={filters[f]} onChange={(e) => handleFilterChange(f, e.target.value)} className="w-full px-3 py-2 bg-[#0f1419] border border-gray-700 rounded-lg text-white outline-none focus:ring-2" style={{ borderColor: 'rgba(3, 175, 0, 0.5)' }}><option value="Todos">Todos</option>{(f === 'category' ? categories : f === 'style' ? styles : f === 'audience' ? audiences : functions).map(o => <option key={o} value={o}>{o}</option>)}</select></div>
               ))}
             </div>
             {hasActiveFilters && <button onClick={clearAllFilters} className="mt-4 text-sm flex items-center gap-2" style={{ color: '#04d900' }}><X className="w-4 h-4" /> Limpar filtros</button>}
           </div>
          )}
        </div>

        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 relative">
          <ConnectionLines card1Ref={card1Ref} card2Ref={card2Ref} isActive={showConnection} color={connectionColor} />
          {filteredTemplates.map((template) => {
            const isClient = template.id === isClientCard;
            const isAdmin = template.id === isAdminCard;
            const isActive = showConnection && (isClient || isAdmin);
            const videoId = extractVideoId(template.youtubeVideo);
            const isCurrentHovered = hoveredCard === template.id;
            
            return (
              <div key={template.id} ref={isClient ? card1Ref : isAdmin ? card2Ref : null} 
                onClick={() => setSelectedTemplate(template)} 
                onMouseEnter={() => (isClient || isAdmin) && setHoveredCard(template.id)} 
                onMouseLeave={() => (isClient || isAdmin) && setHoveredCard(null)} 
                className="group cursor-pointer relative" 
                style={{ transform: isActive ? 'translateZ(50px) scale(1.02)' : 'translateZ(0) scale(1)', transition: 'all 0.4s', transformStyle: 'preserve-3d' }}>
                
                <div className="absolute inset-0 rounded-xl blur-xl transition-all duration-500" style={{ backgroundColor: isActive ? (isClient ? 'rgba(3, 175, 0, 0.3)' : 'rgba(6, 182, 212, 0.3)') : 'rgba(3, 175, 0, 0)' }} />
                <div className="relative bg-[#1a1f2e] border border-gray-700/50 rounded-xl overflow-hidden transition-all duration-300 flex flex-col h-full hover:shadow-2xl" style={{ borderColor: isActive ? (isClient ? '#03af00' : '#06b6d4') : 'rgba(3, 175, 0, 0.5)' }}>
                  <div className="relative overflow-hidden aspect-video bg-[#0f1419]">
                    <img src={template.image} alt={template.name} className={`w-full h-full object-cover transition-opacity duration-300 ${videoId ? 'group-hover:opacity-0' : 'opacity-100'}`} />
                    {videoId && <YouTubePreview videoId={videoId} isHovered={isCurrentHovered} />}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1f2e] via-transparent to-transparent pointer-events-none" />
                    {template.featured && <div className="absolute top-3 right-3 z-10"><div className="flex items-center gap-1 px-2.5 py-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-md shadow-lg"><Star className="w-3 h-3 text-white fill-white" /><span className="text-xs font-semibold text-white">Premium</span></div></div>}
                  </div>
                  <div className="p-5 flex flex-col justify-between flex-grow">
                    <div className="flex-grow">
                      <h3 className="text-lg font-bold text-white mb-2 group-hover:transition-colors" style={{ color: '#04d900' }}>{template.name}</h3>
                      <p className="text-gray-400 text-sm mb-4 line-clamp-2">{template.description}</p>
                      <div className="flex flex-wrap gap-2 mb-4"><span className="px-2.5 py-1 border text-xs rounded-md font-medium" style={{ backgroundColor: 'rgba(3, 175, 0, 0.1)', borderColor: 'rgba(3, 175, 0, 0.3)', color: '#04d900' }}>{template.category}</span><span className="px-2.5 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs rounded-md font-medium">{template.style}</span></div>
                    </div>
                    <button className="w-full px-4 py-2.5 text-white rounded-lg font-medium transition-all flex items-center justify-center gap-2 group/btn shadow-lg mt-auto" style={{ backgroundColor: '#03af00', boxShadow: '0 10px 15px -3px rgba(3, 175, 0, 0.25)' }}>Ver Template <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" /></button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <AnimatePresence>
          {selectedTemplate && (
            <TemplatePreview 
              template={selectedTemplate} 
              onClose={() => setSelectedTemplate(null)} 
              onSelectTemplate={(t) => console.log('Template selecionado no modal:', t.name)}
            />
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default TemplateGrid;