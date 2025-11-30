import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Filter, Search, Star, ArrowRight, X, TrendingUp, Cpu } from 'lucide-react';

const extractVideoId = (urlOrId) => {
  if (!isActive) return null;
  
  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 5 }}
    />
  );
};

const YouTubePreview = ({ videoId, isHovered }) => {
  const [key, setKey] = useState(0);

  useEffect(() => {
    if (!isHovered) {
      setKey(prev => prev + 1);
    }
  }, [isHovered]);

  if (!videoId) return null;

  const youtubeUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&modestbranding=1&playlist=${videoId}`;
  
  return (
    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <iframe
        key={key}
        src={youtubeUrl}
        className="w-full h-full border-0"
        title="Preview de vídeo"
        loading="lazy"
        allow="autoplay; encrypted-media"
        style={{
          pointerEvents: 'none'
        }}
      />
      <div className="absolute inset-0 bg-black/5 pointer-events-none" />
    </div>
  );
};

const TemplateGrid = ({ onTemplateSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [sortPopular, setSortPopular] = useState(false);
  const [sortAlphabetical, setSortAlphabetical] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [filters, setFilters] = useState({
    category: 'Todos',
    style: 'Todos',
    audience: 'Todos',
    function: 'Todos'
  });
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const isClientCard = 'ecommerce-minimal';
  const isAdminCard = 'portfolio-creative';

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

  const handleFilterChange = (key, value) => {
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
  const isWebSystemCard = (id) => id === isClientCard || id === isAdminCard;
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
                  showFilters
                    ? 'text-white shadow-lg'
                    : 'bg-[#1a1f2e] border border-gray-700/50 text-gray-300'
                }`}
                style={showFilters ? { 
                  backgroundColor: '#03af00',
                  boxShadow: '0 10px 15px -3px rgba(3, 175, 0, 0.25)'
                } : {}}
              >
                <Filter className="w-5 h-5" />
                <span className="hidden sm:inline">Filtros</span>
              </button>

              <button
                onClick={() => setSortPopular(!sortPopular)}
                className={`px-5 py-3.5 rounded-lg font-medium transition-all flex items-center gap-2 ${
                  sortPopular
                    ? 'text-white shadow-lg'
                    : 'bg-[#1a1f2e] border border-gray-700/50 text-gray-300'
                }`}
                style={sortPopular ? { 
                  backgroundColor: '#06b6d4',
                  boxShadow: '0 10px 15px -3px rgba(6, 182, 212, 0.25)'
                } : {}}
              >
                <TrendingUp className="w-5 h-5" />
                <span className="hidden sm:inline">Popular</span>
              </button>

              <button
                onClick={() => setSortAlphabetical(!sortAlphabetical)}
                className={`px-5 py-3.5 rounded-lg font-medium transition-all flex items-center gap-2 ${
                  sortAlphabetical
                    ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/25'
                    : 'bg-[#1a1f2e] border border-gray-700/50 text-gray-300 hover:border-purple-500/50'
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
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Categoria</label>
                  <select
                    value={filters.category}
                    onChange={(e) => handleFilterChange('category', e.target.value)}
                    className="w-full px-3 py-2 bg-[#0f1419] border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 transition-all"
                    style={{ borderColor: 'rgba(3, 175, 0, 0.5)' }}
                  >
                    <option value="Todos">Todas</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Estilo</label>
                  <select
                    value={filters.style}
                    onChange={(e) => handleFilterChange('style', e.target.value)}
                    className="w-full px-3 py-2 bg-[#0f1419] border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 transition-all"
                    style={{ borderColor: 'rgba(3, 175, 0, 0.5)' }}
                  >
                    <option value="Todos">Todos</option>
                    {styles.map(style => (
                      <option key={style} value={style}>{style}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Público</label>
                  <select
                    value={filters.audience}
                    onChange={(e) => handleFilterChange('audience', e.target.value)}
                    className="w-full px-3 py-2 bg-[#0f1419] border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 transition-all"
                    style={{ borderColor: 'rgba(3, 175, 0, 0.5)' }}
                  >
                    <option value="Todos">Todos</option>
                    {audiences.map(aud => (
                      <option key={aud} value={aud}>{aud}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Função</label>
                  <select
                    value={filters.function}
                    onChange={(e) => handleFilterChange('function', e.target.value)}
                    className="w-full px-3 py-2 bg-[#0f1419] border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 transition-all"
                    style={{ borderColor: 'rgba(3, 175, 0, 0.5)' }}
                  >
                    <option value="Todos">Todas</option>
                    {functions.map(func => (
                      <option key={func} value={func}>{func}</option>
                    ))}
                  </select>
                </div>
              </div>

              {hasActiveFilters && (
                <button
                  onClick={clearAllFilters}
                  className="mt-4 text-sm transition-colors flex items-center gap-2"
                  style={{ color: '#04d900' }}
                >
                  <X className="w-4 h-4" />
                  Limpar filtros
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
            const cardBorderColor = 
              isActive 
                ? (isClient ? '#03af00' : '#06b6d4')
                : 'rgba(3, 175, 0, 0.5)';
            const cardShadowColor = 
              isActive 
                ? `0 30px 60px -15px ${isClient ? 'rgba(3, 175, 0, 0.4)' : 'rgba(6, 182, 212, 0.4)'}`
                : '0 25px 50px -12px rgba(3, 175, 0, 0.1)';
            const cardBlurColor = 
              isActive 
                ? (isClient ? 'rgba(3, 175, 0, 0.3)' : 'rgba(6, 182, 212, 0.3)')
                : 'rgba(3, 175, 0, 0)';
            
            return (
              <div
                key={template.id}
                ref={isClient ? card1Ref : isAdmin ? card2Ref : null}
                onClick={() => onTemplateSelect && onTemplateSelect(template)}
                onMouseEnter={() => {
                  if (isWebSystem) setHoveredCard(template.id);
                }}
                onMouseLeave={() => {
                  if (isWebSystem) setHoveredCard(null);
                }}
                className="group cursor-pointer relative"
                style={{
                  transform: isActive ? 'translateZ(50px) scale(1.02)' : 'translateZ(0) scale(1)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  transformStyle: 'preserve-3d'
                }}
              >
                <div className="absolute inset-0 rounded-xl blur-xl transition-all duration-500" style={{ 
                  backgroundColor: cardBlurColor
                }} />
                
                <div className="relative bg-[#1a1f2e] border border-gray-700/50 rounded-xl overflow-hidden transition-all duration-300 flex flex-col h-full hover:shadow-2xl" style={{ 
                  borderColor: cardBorderColor, 
                  boxShadow: cardShadowColor
                }}>
                  <div className="relative overflow-hidden aspect-video bg-[#0f1419]">
                    <img
                      src={template.image}
                      alt={template.name}
                      className={`w-full h-full object-cover transition-opacity duration-300 ${
                        videoId ? 'group-hover:opacity-0' : 'opacity-100'
                      }`}
                    />
                    
                    {videoId && (
                      <YouTubePreview 
                        videoId={videoId} 
                        isHovered={isCurrentHovered}
                      />
                    )}

                    {!videoId && template.demoUrl && (
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <iframe
                          src={template.demoUrl}
                          className="w-full h-full border-0"
                          title={`Preview de ${template.name}`}
                          loading="lazy"
                          sandbox="allow-scripts allow-same-origin"
                          style={{
                            pointerEvents: 'none'
                          }}
                        />
                        <div className="absolute inset-0 bg-black/5 pointer-events-none" />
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
                        <div className="px-3 py-1.5 rounded-lg font-bold text-xs text-white shadow-lg animate-pulse" style={{ 
                          backgroundColor: isClient ? '#03af00' : '#06b6d4',
                          animationDuration: '2s'
                        }}>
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

                      {template.testCredentials && (
                        <div className="bg-[#0f1419] border border-[#03af00]/20 rounded-lg p-3 mb-4">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-2 h-2 bg-[#03af00] rounded-full animate-pulse" />
                            <span className="text-xs font-semibold text-[#04d900]">Acesso de Teste</span>
                          </div>
                          <div className="space-y-1 text-xs">
                            <div className="flex items-center gap-2">
                              <span className="text-gray-500">User:</span>
                              <code className="text-gray-300 font-mono">{template.testCredentials.username}</code>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-gray-500">Pass:</span>
                              <code className="text-gray-300 font-mono">{template.testCredentials.password}</code>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <button className="w-full px-4 py-2.5 text-white rounded-lg font-medium transition-all flex items-center justify-center gap-2 group/btn shadow-lg mt-auto" style={{ backgroundColor: '#03af00', boxShadow: '0 10px 15px -3px rgba(3, 175, 0, 0.25)' }}>
                      Ver Template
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

export default TemplateGrid; (!urlOrId) return null;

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
    youtubeVideo: 'https://youtu.be/X_dg80QovFA',
    testCredentials: {
      username: 'demo@websystem.com',
      password: 'demo2024'
    }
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
    youtubeVideo: 'https://youtu.be/I5HKCaMNmT8',
    testCredentials: {
      username: 'admin@websystem.com',
      password: 'admin123'
    }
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
    youtubeVideo: 'https://youtu.be/ZXOcyJeiE9E',
    testCredentials: {
      username: 'usuario@promoforia.com',
      password: 'promo2024'
    }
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
    youtubeVideo: 'https://youtu.be/vrvd4c6wmXo',
    testCredentials: {
      username: 'teste@webgym.com',
      password: 'gym123'
    }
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
    featured: false,
    youtubeVideo: null,
    testCredentials: {
      username: 'user@webnote.com',
      password: 'note2024'
    }
  },
  {
    id: 'services-consultancy',
    name: "D'pazz Imports",
    description: 'E-commerce completo',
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
    youtubeVideo: "https://youtu.be/r3u2SRcnpmU",
    testCredentials: {
      username: 'cliente@dpazz.com',
      password: 'dpazz2024'
    }
  }
];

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

const ConnectionLines = ({ card1Ref, card2Ref, isActive, color }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef();

  const PRIMARY_COLOR = color === 'blue' ? '#06b6d4' : '#03af00';
  const SHADOW_COLOR = color === 'blue' ? 'rgba(6, 182, 212, 0.8)' : 'rgba(4, 217, 0, 0.8)';
  const SECONDARY_COLOR = color === 'blue' ? 'rgba(6, 182, 212, 0.6)' : 'rgba(3, 175, 0, 0.6)';

  useEffect(() => {
    if (!isActive || !card1Ref.current || !card2Ref.current || !canvasRef.current) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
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

    const resizeCanvas = () => {
      canvas.width = containerRect.width;
      canvas.height = containerRect.height;
    };
    
    resizeCanvas();

    let frame = 0;
    const animate = () => {
      resizeCanvas();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const { points1, points2 } = getCardPositions();
      points1.forEach((p1, i) => {
        points2.forEach((p2, j) => {
          const gradient = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
          gradient.addColorStop(0, SECONDARY_COLOR);
          gradient.addColorStop(0.5, PRIMARY_COLOR);
          gradient.addColorStop(1, SECONDARY_COLOR);

          ctx.strokeStyle = gradient;
          ctx.lineWidth = 1.5;
          ctx.shadowBlur = 8;
          ctx.shadowColor = SHADOW_COLOR;
          
          const offset = Math.sin((frame + i * 15 + j * 20) / 60) * 20;
          const midX = (p1.x + p2.x) / 2;
          const midY = (p1.y + p2.y) / 2 + offset;

          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.quadraticCurveTo(midX, midY, p2.x, p2.y);
          ctx.stroke();

          if ((i + j) % 2 === 0) {
            const t = ((frame * 0.5) % 100) / 100;
            const x = Math.pow(1 - t, 2) * p1.x + 2 * (1 - t) * t * midX + Math.pow(t, 2) * p2.x;
            const y = Math.pow(1 - t, 2) * p1.y + 2 * (1 - t) * t * midY + Math.pow(t, 2) * p2.y;
            ctx.beginPath();
            ctx.arc(x, y, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = PRIMARY_COLOR;
            ctx.shadowBlur = 10;
            ctx.fill();
          }
        });
      });

      frame++;
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isActive, card1Ref, card2Ref, PRIMARY_COLOR, SHADOW_COLOR, SECONDARY_COLOR]);

  if