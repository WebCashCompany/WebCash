import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Filter, Search, Star, ArrowRight, X, TrendingUp } from 'lucide-react';
import { Cpu } from 'lucide-react';
// Importando do arquivo externo
import { templates } from '../data/templates';

const extractVideoId = (urlOrId: string | undefined) => {
  if (!urlOrId) return null;
  const urlRegex = /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/|shorts\/))([\w-]{11})/;
  const match = urlOrId.match(urlRegex);
  if (match && match[1]) {
    return match[1];
  }
  if (urlOrId.length === 11 && /^[a-zA-Z0-9_-]+$/.test(urlOrId)) {
    return urlOrId;
  }
  return null;
};

const categories = ['E-commerce', 'Portfólio', 'Corporativo', 'Blog', 'Landing Page', 'Dashboard', 'Saúde & Fitness', 'Gestão SaaS', 'Marketing', 'I.A', 'Núvem'];
const styles = ['Minimalista', 'Moderno', 'Criativo', 'Elegante', 'Ousado', 'Clássico', 'Profissional', 'Gerador', 'Automação'];
const audiences = ['Startups', 'Empresas', 'Freelancers', 'Agências', 'Pequenos Negócios', 'Pessoal', 'Barbearias', 'Consumidores'];
const functions = ['Vendas', 'Portfólio', 'Institucional', 'Marketing', 'Educacional', 'Personal AI', 'Administrativo', 'Ofertas', 'Agendamento', 'Blog', 'eCommerce'];

const MovingStar = ({ delay, speed, layer, index }: any) => {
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
        width: `${size}px`,
        height: `${size}px`,
        left: `${position.x}%`,
        top: `${position.y}%`,
        transitionDuration: `${speed}ms`,
        boxShadow: `0 0 ${size * 3}px ${glow}`,
        animation: `twinkle ${2 + Math.random() * 2}s ease-in-out infinite ${delay}s`
      }}
    />
  );
};

// --- COMPONENTE DE LINHAS OTIMIZADO PARA MOBILE E SCROLL ---
const ConnectionLines = ({ card1Ref, card2Ref, isActive, color }: any) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  const PRIMARY_COLOR = color === 'blue' ? '#06b6d4' : '#03af00';
  const GLOW_COLOR = color === 'blue' ? 'rgba(6, 182, 212, 0.6)' : 'rgba(3, 175, 0, 0.6)';

  useEffect(() => {
    if (!isActive || !card1Ref.current || !card2Ref.current || !canvasRef.current) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = undefined;
      }
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frame = 0;

    const animate = () => {
      // 1. Redimensionar e Limpar Canvas a cada frame para garantir sincronia com scroll
      const containerRect = canvas.parentElement?.getBoundingClientRect();
      if (!containerRect) return;

      // Importante: Ajustar o tamanho do canvas para o container atual
      if (canvas.width !== containerRect.width || canvas.height !== containerRect.height) {
        canvas.width = containerRect.width;
        canvas.height = containerRect.height;
      }
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 2. Calcular posições relativas ao container (dentro do loop para pegar scroll atualizado)
      const rect1 = card1Ref.current.getBoundingClientRect();
      const rect2 = card2Ref.current.getBoundingClientRect();

      // Detecção de Mobile (Empilhado verticalmente)
      // Se a diferença horizontal for pequena (< 100px), assume-se que estão um sobre o outro
      const isMobileStack = Math.abs(rect1.left - rect2.left) < 100;

      let p1, p2, cp1, cp2; // Pontos e Control Points para Bezier

      if (isMobileStack) {
        // --- LÓGICA MOBILE (Vertical "S" Curve) ---
        // Ponto 1: Fundo do Card 1 (Centro)
        p1 = { 
          x: rect1.left + rect1.width / 2 - containerRect.left, 
          y: rect1.bottom - containerRect.top 
        };
        // Ponto 2: Topo do Card 2 (Centro)
        p2 = { 
          x: rect2.left + rect2.width / 2 - containerRect.left, 
          y: rect2.top - containerRect.top 
        };

        // Curvatura Suave Vertical
        const verticalGap = p2.y - p1.y;
        cp1 = { x: p1.x, y: p1.y + verticalGap * 0.5 };
        cp2 = { x: p2.x, y: p2.y - verticalGap * 0.5 };

      } else {
        // --- LÓGICA DESKTOP (Horizontal Curve) ---
        // Ponto 1: Direita do Card 1 (Meio)
        p1 = { 
            x: rect1.right - containerRect.left, 
            y: rect1.top + rect1.height / 2 - containerRect.top 
        };
        // Ponto 2: Esquerda do Card 2 (Meio)
        p2 = { 
            x: rect2.left - containerRect.left, 
            y: rect2.top + rect2.height / 2 - containerRect.top 
        };

        // Adiciona um leve movimento senoidal no desktop
        const offset = Math.sin(frame / 60) * 10;
        
        const midX = (p1.x + p2.x) / 2;
        // Ajuste dos control points para curva horizontal
        cp1 = { x: midX, y: p1.y };
        cp2 = { x: midX, y: p2.y + offset }; // Pequeno balanço
      }

      // 3. Desenhar a Linha (Cabo de Energia)
      // Gradiente da linha
      const gradient = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
      gradient.addColorStop(0, GLOW_COLOR); // Transparente nas pontas
      gradient.addColorStop(0.5, PRIMARY_COLOR); // Forte no meio
      gradient.addColorStop(1, GLOW_COLOR);

      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.bezierCurveTo(cp1.x, cp1.y, cp2.x, cp2.y, p2.x, p2.y);
      
      ctx.strokeStyle = gradient;
      // Linha mais grossa no mobile para melhor visualização
      ctx.lineWidth = isMobileStack ? 3 : 2; 
      ctx.lineCap = 'round';
      ctx.shadowBlur = 15;
      ctx.shadowColor = PRIMARY_COLOR;
      ctx.stroke();

      // 4. Efeitos de Conexão (Pontos nas extremidades)
      const drawEndpoint = (x: number, y: number) => {
          ctx.beginPath();
          ctx.arc(x, y, 4, 0, Math.PI * 2);
          ctx.fillStyle = PRIMARY_COLOR;
          ctx.fill();
          
          // Onda de pulso
          const pulseSize = (Math.sin(frame / 10) + 1) * 4; // 0 a 8
          ctx.beginPath();
          ctx.arc(x, y, 4 + pulseSize, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${color === 'blue' ? '6, 182, 212' : '3, 175, 0'}, ${1 - pulseSize/8})`;
          ctx.lineWidth = 1;
          ctx.stroke();
      };
      
      drawEndpoint(p1.x, p1.y);
      drawEndpoint(p2.x, p2.y);

      // 5. Partículas de Dados Viajando (Fluxo)
      // Cria várias partículas viajando ao longo da curva
      const particleCount = isMobileStack ? 2 : 3; // Menos partículas no mobile para limpar visual
      
      for(let i = 0; i < particleCount; i++) {
        // Offset de tempo para cada partícula
        const t = ((frame * 0.005 + (i / particleCount)) % 1); 
        
        // Calcular posição na curva Bezier Cubic
        // Formula: B(t) = (1-t)^3 P0 + 3(1-t)^2 t P1 + 3(1-t) t^2 P2 + t^3 P3
        // Aqui simplificado para usar os pontos que temos (cp1 e cp2)
        const mt = 1 - t;
        const mt2 = mt * mt;
        const mt3 = mt2 * mt;
        const t2 = t * t;
        const t3 = t2 * t;

        const x = mt3 * p1.x + 3 * mt2 * t * cp1.x + 3 * mt * t2 * cp2.x + t3 * p2.x;
        const y = mt3 * p1.y + 3 * mt2 * t * cp1.y + 3 * mt * t2 * cp2.y + t3 * p2.y;

        ctx.beginPath();
        ctx.arc(x, y, isMobileStack ? 4 : 3, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff'; // Núcleo branco
        ctx.shadowBlur = 10;
        ctx.shadowColor = PRIMARY_COLOR;
        ctx.fill();
      }

      frame++;
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isActive, card1Ref, card2Ref, PRIMARY_COLOR, GLOW_COLOR, color]);

  if (!isActive) return null;
  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 10 }} // Aumentado Z-Index para garantir visualização
    />
  );
};

const YouTubePreview = ({ videoId, isHovered }: any) => {
  const [key, setKey] = useState(0);

  useEffect(() => {
    if (!isHovered) {
      setKey(prev => prev + 1);
    }
  }, [isHovered]);

  if (!videoId) return null;

  const youtubeUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&playlist=${videoId}`;
  
  return (
    <div className={`absolute inset-0 transition-opacity duration-300 ${isHovered ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
      <iframe
        key={key}
        src={isHovered ? youtubeUrl : ''} 
        className="w-full h-full border-0"
        title="Preview de vídeo"
        allow="autoplay; encrypted-media"
        style={{
          pointerEvents: 'none'
        }}
      />
      <div className="absolute inset-0 bg-black/5 pointer-events-none" />
    </div>
  );
};

const TemplateGrid = ({ onTemplateSelect }: any) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [sortPopular, setSortPopular] = useState(false);
  const [sortAlphabetical, setSortAlphabetical] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  
  const [filters, setFilters] = useState({
    category: 'Todos',
    style: 'Todos',
    audience: 'Todos',
    function: 'Todos'
  });
  
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  
  const isClientCard = 'ecommerce-minimal'; 
  const isAdminCard = 'david-barber';

  const filteredTemplates = useMemo(() => {
    let result = templates.filter(template => {
      const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            template.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = filters.category === 'Todos' || template.category === filters.category;
      const matchesStyle = filters.style === 'Todos' || template.style === filters.style;
      const matchesAudience = filters.audience === 'Todos' || template.audience === filters.audience;
      const matchesFunction = filters.function === 'Todos' || template.function === filters.function;

      return matchesSearch && matchesCategory && matchesStyle && matchesAudience && matchesFunction;
    });

    if (!searchTerm && !sortPopular && !sortAlphabetical && filters.category === 'Todos') {
        result.sort((a, b) => {
            if (a.id === isClientCard) return -1;
            if (b.id === isClientCard) return 1;
            if (a.id === isAdminCard) return -1;
            if (b.id === isAdminCard) return 1;
            return 0;
        });
    }

    if (sortPopular) {
      result = [...result].sort((a, b) => {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return 0;
      });
    }

    if (sortAlphabetical) {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [searchTerm, filters, sortPopular, sortAlphabetical]);

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearAllFilters = () => {
    setFilters({
      category: 'Todos',
      style: 'Todos',
      audience: 'Todos',
      function: 'Todos'
    });
    setSearchTerm('');
    setSortPopular(false);
    setSortAlphabetical(false);
  };

  const hasActiveFilters = Object.values(filters).some(v => v !== 'Todos') || searchTerm !== '' || sortPopular || sortAlphabetical;
  const isWebSystemCard = (id: string | null) => id === isClientCard || id === isAdminCard;
  
  // Lógica de Ativação Mobile: Se clicar em UM, ativa a conexão para AMBOS visualmente
  const showConnection = isWebSystemCard(hoveredCard);
  const connectionColor = hoveredCard === isAdminCard ? 'blue' : 'green';

  return (
    <section id="sistemas" className="py-20 relative overflow-hidden bg-[#0f1419]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-30">
          {[...Array(60)].map((_, i) => (
            <MovingStar key={`layer1-${i}`} index={i} delay={Math.random() * 3} speed={5000 + Math.random() * 3000} layer={1} />
          ))}
        </div>
        <div className="absolute inset-0 opacity-50">
          {[...Array(30)].map((_, i) => (
            <MovingStar key={`layer2-${i}`} index={i + 60} delay={Math.random() * 2} speed={4000 + Math.random() * 2000} layer={2} />
          ))}
        </div>
        <div className="absolute inset-0 opacity-70">
          {[...Array(15)].map((_, i) => (
            <MovingStar key={`layer3-${i}`} index={i + 90} delay={Math.random() * 1} speed={3000 + Math.random() * 1500} layer={3} />
          ))}
        </div>
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px] animate-pulse" style={{ backgroundColor: 'rgba(3, 175, 0, 0.05)', animationDuration: '8s' }} />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full blur-[120px] animate-pulse" style={{ backgroundColor: 'rgba(4, 217, 0, 0.05)', animationDuration: '10s', animationDelay: '2s' }} />
      </div>

      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.4); }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 backdrop-blur-sm border rounded-full mb-6" style={{ backgroundColor: 'rgba(3, 175, 0, 0.1)', borderColor: 'rgba(3, 175, 0, 0.3)' }}>
           <Cpu className="w-4 h-4" style={{ color: '#04d900' }} />
            <span className="text-sm font-medium" style={{ color: '#04d900' }}>{templates.length} Sistemas Premium</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Sistemas Profissionais
          </h2>
          <p className="text-lg text-gray-400">
            Explore nossa coleção de sistemas de alta qualidade
          </p>
        </div>

        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative group">
              <div className="absolute inset-0 rounded-lg blur-xl transition-all" style={{ backgroundColor: 'rgba(3, 175, 0, 0.05)' }} />
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 group-focus-within:transition-colors" style={{ color: '#04d900' }} />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar templates..."
                  className="w-full pl-12 pr-12 py-3.5 bg-[#1a1f2e] border border-gray-700/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 transition-all"
                  style={{ borderColor: 'rgba(3, 175, 0, 0.5)' }}
                  onFocus={(e) => e.target.style.borderColor = 'rgba(3, 175, 0, 0.5)'}
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`px-5 py-3.5 rounded-lg font-medium transition-all flex items-center gap-2 ${
                  showFilters ? 'text-white shadow-lg' : 'bg-[#1a1f2e] border border-gray-700/50 text-gray-300'
                }`}
                style={showFilters ? { backgroundColor: '#03af00', boxShadow: '0 10px 15px -3px rgba(3, 175, 0, 0.25)' } : {}}
              >
                <Filter className="w-5 h-5" />
                <span className="hidden sm:inline">Filtros</span>
              </button>

              <button
                onClick={() => setSortPopular(!sortPopular)}
                className={`px-5 py-3.5 rounded-lg font-medium transition-all flex items-center gap-2 ${
                  sortPopular ? 'text-white shadow-lg' : 'bg-[#1a1f2e] border border-gray-700/50 text-gray-300'
                }`}
                style={sortPopular ? { backgroundColor: '#06b6d4', boxShadow: '0 10px 15px -3px rgba(6, 182, 212, 0.25)' } : {}}
              >
                <TrendingUp className="w-5 h-5" />
                <span className="hidden sm:inline">Popular</span>
              </button>

              <button
                onClick={() => setSortAlphabetical(!sortAlphabetical)}
                className={`px-5 py-3.5 rounded-lg font-medium transition-all flex items-center gap-2 ${
                  sortAlphabetical ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/25' : 'bg-[#1a1f2e] border border-gray-700/50 text-gray-300 hover:border-purple-500/50'
                }`}
                title="Ordenar alfabeticamente"
              >
                <span className="text-lg font-bold">A-Z</span>
              </button>
            </div>
          </div>

          {showFilters && (
            <div className="bg-[#1a1f2e] border border-gray-700/50 rounded-lg p-6 backdrop-blur-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Categoria', val: filters.category, key: 'category', opts: categories },
                    { label: 'Estilo', val: filters.style, key: 'style', opts: styles },
                    { label: 'Público', val: filters.audience, key: 'audience', opts: audiences },
                    { label: 'Função', val: filters.function, key: 'function', opts: functions }
                ].map((f) => (
                    <div key={f.key}>
                        <label className="block text-sm font-medium text-gray-300 mb-2">{f.label}</label>
                        <select
                            value={f.val}
                            onChange={(e) => handleFilterChange(f.key, e.target.value)}
                            className="w-full px-3 py-2 bg-[#0f1419] border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 transition-all"
                            style={{ borderColor: 'rgba(3, 175, 0, 0.5)' }}
                        >
                            <option value="Todos">Todas</option>
                            {f.opts.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                        </select>
                    </div>
                ))}
              </div>
              {hasActiveFilters && (
                <button
                  onClick={clearAllFilters}
                  className="mt-4 text-sm transition-colors flex items-center gap-2"
                  style={{ color: '#04d900' }}
                >
                  <X className="w-4 h-4" /> Limpar filtros
                </button>
              )}
            </div>
          )}

          <div className="flex items-center justify-between">
            <p className="text-gray-400 text-sm">
              <span className="text-white font-semibold">{filteredTemplates.length}</span> templates encontrados
            </p>
          </div>
        </div>

        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 relative">
          <ConnectionLines 
            card1Ref={card1Ref} 
            card2Ref={card2Ref} 
            isActive={showConnection} 
            color={connectionColor}
          />
          
          {filteredTemplates.map((template) => {
            const isClient = template.id === isClientCard;
            const isAdmin = template.id === isAdminCard;
            const isWebSystem = isClient || isAdmin;
            const isActive = showConnection && isWebSystem;
            
            const videoId = extractVideoId(template.youtubeVideo); 
            const isCurrentHovered = hoveredCard === template.id;
            
            // Definição de Cores Dinâmicas
            const cardBorderColor = isActive 
                ? (isClient ? '#03af00' : '#06b6d4')
                : 'rgba(3, 175, 0, 0.5)';
            const cardShadowColor = isActive 
                ? `0 30px 60px -15px ${isClient ? 'rgba(3, 175, 0, 0.4)' : 'rgba(6, 182, 212, 0.4)'}`
                : '0 25px 50px -12px rgba(3, 175, 0, 0.1)';
            const cardBlurColor = isActive 
                ? (isClient ? 'rgba(3, 175, 0, 0.3)' : 'rgba(6, 182, 212, 0.3)')
                : 'rgba(3, 175, 0, 0)';

            return (
              <div
                key={template.id}
                ref={isClient ? card1Ref : isAdmin ? card2Ref : null}
                onClick={() => onTemplateSelect && onTemplateSelect(template)}
                onMouseEnter={() => isWebSystem ? setHoveredCard(template.id) : setHoveredCard(template.id)}
                onMouseLeave={() => setHoveredCard(null)}
                // Eventos de Toque (Mobile)
                onTouchStart={() => setHoveredCard(template.id)}
                className="group cursor-pointer relative"
                style={{
                  transform: isActive ? 'translateZ(50px) scale(1.02)' : 'translateZ(0) scale(1)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  transformStyle: 'preserve-3d',
                  zIndex: isActive ? 20 : 1 // Garante que o card ativo fique acima
                }}
              >
                <div className="absolute inset-0 rounded-xl blur-xl transition-all duration-500" style={{ backgroundColor: cardBlurColor }} />
                
                <div className="relative bg-[#1a1f2e] border border-gray-700/50 rounded-xl overflow-hidden transition-all duration-300 flex flex-col h-full hover:shadow-2xl" 
                     style={{ borderColor: cardBorderColor, boxShadow: cardShadowColor }}>
                  
                  <div className="relative overflow-hidden aspect-video bg-[#0f1419]">
                    <img
                      src={template.image}
                      alt={template.name}
                      className={`w-full h-full object-cover transition-opacity duration-300 ${videoId && isCurrentHovered ? 'opacity-0' : 'opacity-100'}`}
                    />
                    
                    {videoId && (
                      <YouTubePreview 
                        videoId={videoId} 
                        isHovered={isCurrentHovered}
                      />
                    )}

                    {!videoId && template.demoUrl && (
                      <div className={`absolute inset-0 transition-opacity duration-300 ${isCurrentHovered ? 'opacity-100' : 'opacity-0'}`}>
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <span className="text-white font-medium">Visualizar Demo</span>
                        </div>
                      </div>
                    )}
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1f2e] via-transparent to-transparent pointer-events-none" />
          
                    {template.featured && (
                      <div className="absolute top-3 right-3 z-10">
                        <div className="flex items-center gap-1 px-2.5 py-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-md shadow-lg">
                          <Star className="w-3 h-3 text-white fill-white" />
                          <span className="text-xs font-semibold text-white">Premium</span>
                        </div>
                      </div>
                    )}

                    {isWebSystem && isActive && (
                      <div className="absolute top-3 left-3 z-10">
                        <div className="px-3 py-1.5 rounded-lg font-bold text-xs text-white shadow-lg animate-pulse" 
                             style={{ backgroundColor: isClient ? '#03af00' : '#06b6d4' }}>
                          {isClient ? '📱 CLIENTE' : '⚙️ ADMIN'}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="p-5 flex flex-col justify-between flex-grow">
                    <div className="flex-grow">
                      <h3 className="text-lg font-bold text-white mb-2 group-hover:transition-colors" style={{ color: '#04d900' }}>
                        {template.name}
                      </h3>
                      
                      <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                        {template.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="px-2.5 py-1 border text-xs rounded-md font-medium" style={{ backgroundColor: 'rgba(3, 175, 0, 0.1)', borderColor: 'rgba(3, 175, 0, 0.3)', color: '#04d900' }}>
                          {template.category}
                        </span>
                        <span className="px-2.5 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs rounded-md font-medium">
                          {template.style}
                        </span>
                      </div>
                    </div>

                    <button className="w-full px-4 py-2.5 text-white rounded-lg font-medium transition-all flex items-center justify-center gap-2 group/btn shadow-lg mt-auto" 
                            style={{ backgroundColor: '#03af00', boxShadow: '0 10px 15px -3px rgba(3, 175, 0, 0.25)' }}>
                      Testar Sistema
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#1a1f2e] rounded-full mb-6">
              <Search className="w-8 h-8 text-gray-500" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">
              Nenhum template encontrado
            </h3>
            <p className="text-gray-400 mb-6">
              Tente ajustar seus filtros de busca
            </p>
            <button
              onClick={clearAllFilters}
              className="px-6 py-3 text-white rounded-lg font-medium transition-all shadow-lg"
              style={{ backgroundColor: '#03af00', boxShadow: '0 10px 15px -3px rgba(3, 175, 0, 0.25)' }}
            >
              Limpar filtros
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default TemplateGrid;

