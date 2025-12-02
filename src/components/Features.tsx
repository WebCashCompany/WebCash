import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
    Zap,
    Palette,
    Smartphone,
    Search,
    Shield,
    Headphones,
    Code,
    Globe,
    Users,
    Award,
    Clock,
    Heart,
    Sparkles,
    TrendingUp,
    LayoutGrid,
    ArrowRight,
    Monitor,
    Settings,
    RotateCw,
    X,
    MoveRight,
    Rocket,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';

// =========================================================================
// COMPONENTE: Modal (Versão Otimizada)
// =========================================================================
const GalleryViewerModal = ({ banner, onClose }) => {
    if (!banner) return null;

    const [rotation, setRotation] = useState({ x: -15, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const modalImageRef = useRef(null);

    // Resetar rotação ao abrir
    useEffect(() => { setRotation({ x: -15, y: 0 }); }, [banner]);

    const handleMouseMove = (e) => {
        // Se não estiver arrastando, faz o efeito suave de "olhar"
        if (!isDragging) {
            const { clientX, clientY, currentTarget } = e;
            const { width, height, left, top } = currentTarget.getBoundingClientRect();
            const x = clientX - left;
            const y = clientY - top;
            const xPct = x / width - 0.5;
            const yPct = y / height - 0.5;
            setRotation({ x: -yPct * 20, y: xPct * 20 });
        }
    };

    const handleMouseLeave = () => {
        if (!isDragging) setRotation({ x: -15, y: 0 });
    };

    const handleModalContactClick = (e) => {
        e.preventDefault();
        onClose();
        const contactSection = document.getElementById('contato');
        if (contactSection) {
            setTimeout(() => contactSection.scrollIntoView({ behavior: 'smooth' }), 300);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-80 backdrop-blur-md transition-opacity duration-300 animate-fadeIn">
            <div className="absolute inset-0" onClick={onClose} aria-label="Fechar Galeria Ampliada"></div>
            
            <div className="relative bg-white dark:bg-gray-900 rounded-3xl shadow-2xl p-8 max-w-4xl w-full mx-auto animate-zoomIn transform transition-all duration-300">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white flex items-center justify-center transition-colors hover:bg-gray-300 dark:hover:bg-gray-600 z-10 focus:outline-none"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="text-center mb-6">
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white">{banner.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">{banner.description}</p>
                </div>

                <div 
                    ref={modalImageRef}
                    className="relative w-full h-96 bg-gray-200 dark:bg-gray-700 rounded-2xl overflow-hidden cursor-grab group perspective-1000"
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    style={{
                        transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                        transformStyle: 'preserve-3d',
                        transition: 'transform 0.1s ease-out',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                    }}
                >
                    <div 
                        className="absolute inset-0 transition-all duration-300"
                        style={{
                            backgroundImage: banner.modalImage || banner.image,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            backfaceVisibility: 'hidden',
                        }}
                    ></div>
                    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <RotateCw className="w-12 h-12 text-white opacity-80 animate-spin-fast-modal" />
                    </div>
                </div>

                <div className="mt-8 flex justify-center space-x-4">
                    <a
                        href="#contato" 
                        onClick={handleModalContactClick}
                        className={`inline-flex items-center px-6 py-3 bg-gradient-to-r ${banner.color} text-white rounded-xl font-semibold hover:opacity-90 transition-all shadow-md text-lg`}
                    >
                        <Sparkles className="w-5 h-5 mr-2" /> Criar o meu Banner
                    </a>
                    <button
                        onClick={onClose}
                        className="inline-flex items-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200 rounded-xl font-semibold hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors shadow-md text-lg"
                    >
                        <MoveRight className="w-5 h-5 mr-2 transform rotate-180" /> Voltar à Galeria
                    </button>
                </div>
            </div>
        </div>
    );
};

// =========================================================================
// COMPONENTE PRINCIPAL
// =========================================================================
const Features = () => {
    // Estados originais restaurados
    const [hoveredFeature, setHoveredFeature] = useState(null);
    const [selectedBanner, setSelectedBanner] = useState(null); 
    const [hoveredGalleryItem, setHoveredGalleryItem] = useState(null);
    const [hoveredTech, setHoveredTech] = useState(null);
    
    // Função para scroll suave até o contato
    const handleScrollToContact = (e) => {
        e.preventDefault();
        const contactSection = document.getElementById('contato');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    // Dados originais restaurados
    const features = [
        { icon: Zap, title: 'Templates Profissionais', description: 'Mais de 100 templates cuidadosamente projetados por designers especialistas', color: 'from-[#03af00] to-[#028f00]', bgGradient: 'from-[#03af00]/10 to-[#028f00]/5', stats: '100+ templates' },
        { icon: Palette, title: 'Personalização Total', description: 'Cores, fontes, layouts e conteúdo totalmente personalizáveis', color: 'from-blue-400 to-blue-600', bgGradient: 'from-blue-500/10 to-blue-600/5', stats: 'Ilimitado' },
        { icon: Smartphone, title: '100% Responsivo', description: 'Todos os templates funcionam perfeitamente em qualquer dispositivo', color: 'from-purple-400 to-purple-600', bgGradient: 'from-purple-500/10 to-purple-600/5', stats: 'Mobile-first' },
        { icon: Search, title: 'SEO Otimizado', description: 'Estrutura otimizada para mecanismos de busca desde o primeiro dia', color: 'from-amber-400 to-yellow-500', bgGradient: 'from-amber-500/10 to-yellow-500/5', stats: 'Top rankings' },
        { icon: Shield, title: 'Segurança Garantida', description: 'Código limpo e seguro seguindo as melhores práticas do mercado', color: 'from-red-400 to-red-600', bgGradient: 'from-red-500/10 to-red-600/5', stats: 'SSL incluso' },
        { icon: Headphones, title: 'Suporte Premium', description: 'Suporte técnico especializado para todos os nossos clientes', color: 'from-teal-400 to-teal-600', bgGradient: 'from-teal-500/10 to-teal-600/5', stats: '24/7 disponível' }
    ];
    const stats = [
        { icon: Rocket, value: '1200+', label: 'Projetos Entregues', description: 'Soluções de alto impacto', color: { bg: 'from-blue-500 to-cyan-600' } },
        { icon: Globe, value: '7', label: 'Continentes Atendidos', description: 'Presença global', color: { bg: 'from-purple-500 to-pink-600' } },
        { icon: Award, value: '100%', label: 'Taxa de Satisfação', description: 'Avaliações positivas', color: { bg: 'from-amber-400 to-yellow-500' } },
        { icon: Clock, value: '24/7', label: 'Suporte Disponível', description: 'Sempre que precisar', color: { bg: 'from-[#03af00] to-[#028f00]' } }
    ];
    const technologies = [
        { name: 'React', description: 'Framework moderno para interfaces dinâmicas', color: 'from-blue-400 to-blue-600', gradient: 'from-blue-500/10 to-blue-600/10', icon: '⚛️' },
        { name: 'TypeScript', description: 'Código mais seguro e manutenível', color: 'from-blue-400 to-blue-600', gradient: 'from-blue-500/10 to-blue-600/10', icon: '📘' },
        { name: 'Tailwind CSS', description: 'Design system profissional', color: 'from-blue-400 to-blue-600', gradient: 'from-blue-500/10 to-blue-600/10', icon: '🎨' },
        { name: 'Next.js', description: 'Performance e SEO otimizados', color: 'from-blue-900 to-black-400', gradient: 'from-blue-500/10 to-cyan-500/10', icon: '▲' },
        { name: 'Python', description: 'Linguagem versátil e poderosa', color: 'from-blue-900 to-black-400', gradient: 'from-blue-500/10 to-cyan-500/10', icon: '🐍' },
        { name: 'SQL', description: 'Linguagem padrão para gerenciar bancos de dados relacionais', color: 'from-blue-900 to-black-400', gradient: 'from-blue-500/10 to-cyan-500/10', icon: '💾' }
    ];
    
    const galleryItems = [
        { id: 1, icon: LayoutGrid, title: "Banners de Saúde", description: "Templates ideais para academias e nutrição.", image: "url('https://i.ibb.co/j9snSDc2/logo-webgym.jpg')", modalImage: "url('https://i.ibb.co/1Y5spHqv/webgym-banner.png')", color: 'from-red-500 to-pink-500', tag: 'Saúde' },
        { id: 2, icon: Monitor, title: "Promoções Relâmpago", description: "Destaque suas ofertas com cores vibrantes.", image: "url('https://i.ibb.co/YFNMd89T/logo-promoforia.png')", modalImage: "url('https://i.ibb.co/N6FmTLFW/promoforia.png')", color: 'from-blue-500 to-cyan-500', tag: 'Promoções' },
        { id: 3, icon: Settings, title: "Estética e Beleza", description: "Elegância e sofisticação para sua marca.", image: "url('https://i.ibb.co/HT8ThSYr/logo-david-barber.jpg')", modalImage: "url('https://i.ibb.co/R4ycfKhb/david-barber-banner.png')", color: 'from-purple-500 to-indigo-500', tag: 'Estética' },
        { id: 4, icon: Heart, title: "E-commerce Moderno", description: "Maximize conversões.", image: "url('https://i.ibb.co/7tWpxHw9/Whats-App-Image-2025-11-30-at-16-59-24.jpg')", modalImage: "url('https://i.ibb.co/XfkYxksW/d-pazz-banner.png')", color: 'from-yellow-500 to-amber-500', tag: 'E-commerce' },
        { id: 5, icon: TrendingUp, title: "Dashboards e Dados", description: "Visualização de dados clara e objetiva.", image: "url('https://i.ibb.co/9j8XDBC/logo-webnote.png')", modalImage: "url('https://i.ibb.co/qwGFHqq/webnote-banner.png')", color: 'from-[#03af00] to-[#02d900]', tag: 'Utilidade' },
    ];

    // Array infinito para o CSS (Duplicado para loop perfeito)
    const infiniteGallery = [...galleryItems, ...galleryItems];

    return (
        <section id="recursos" className="py-20 bg-white dark:bg-gray-900 relative overflow-hidden">
            <style>{`
                /* RESTAURANDO SUAS ANIMAÇÕES ORIGINAIS */
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-8px); }
                }
                @keyframes pulse {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.05); }
                }
                @keyframes rotate {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                @keyframes slideRight {
                    0%, 100% { transform: translateX(0); }
                    50% { transform: translateX(5px); }
                }
                
                /* NOVA ANIMAÇÃO DE SCROLL INFINITO (CSS PURO = SEM TRAVAR) */
                @keyframes scroll {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); } /* Move apenas metade (o set duplicado) */
                }
                
                .animate-scroll-infinite {
                    display: flex;
                    width: max-content;
                    animation: scroll 80s linear infinite; /* VELOCIDADE AJUSTADA PARA 80s (Mais Lento) */
                }
                .animate-scroll-infinite:hover {
                    animation-play-state: paused;
                }

                /* Classes Utilitárias Originais */
                .animate-fadeInUp { animation: fadeInUp 0.6s ease-out; }
                .animate-float { animation: float 2s ease-in-out infinite; }
                .animate-pulse-custom { animation: pulse 2s ease-in-out infinite; }
                .animate-rotate { animation: rotate 0.4s ease-out; }
                .animate-slideRight { animation: slideRight 1.5s ease-in-out infinite; }
                .animate-spin-fast-modal { animation: rotate 5s linear infinite; }
                
                .feature-card:hover .icon-container { transform: scale(1.05) rotate(3deg); }
                .feature-card:hover { transform: translateY(-4px); }
                .stat-card:hover { transform: translateY(-6px) scale(1.02); }
                
                .tech-card { position: relative; overflow: hidden; }
                .tech-card::before { content: ''; position: absolute; top: 0; left: -100%; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent); transition: left 0.5s; }
                .tech-card:hover::before { left: 100%; }
                .tech-card:hover { transform: translateY(-6px); }
                .tech-card:hover .tech-icon-emoji { transform: scale(1.2) rotate(10deg); }
                .tech-icon-emoji { transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); }
                
                .transition-all { transition: all 0.3s ease; }
                .glass-effect { background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.1); }
                .dark .glass-effect { background: rgba(0, 0, 0, 0.2); border: 1px solid rgba(255, 255, 255, 0.05); }

                .scrollbar-hide::-webkit-scrollbar { display: none; }
                .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }

                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes zoomIn { from { transform: scale(0.9); opacity: 0; } to { transform: scale(1); opacity: 1; } }
                .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
                .animate-zoomIn { animation: zoomIn 0.3s cubic-bezier(0.075, 0.82, 0.165, 1); }
                .perspective-1000 { perspective: 1000px; }
            `}</style>

            <GalleryViewerModal banner={selectedBanner} onClose={() => setSelectedBanner(null)} />

            {/* Background decorations - Restaurados */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#03af00] opacity-5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500 opacity-5 rounded-full blur-3xl"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                
                {/* Header da Seção de Recursos - Restaurado */}
                <div className="text-center mb-16 animate-fadeInUp">
                    <div className="inline-flex items-center px-4 py-2 bg-[#03af00] bg-opacity-10 rounded-full mb-6">
                        <Sparkles className="w-5 h-5 text-[#03af00] mr-2" />
                        <span className="text-[#03af00] dark:text-[#02d900] font-semibold">Recursos Premium</span>
                    </div>

                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                        Recursos que Fazem a{' '}
                        <span className="bg-gradient-to-r from-[#03af00] to-[#02d900] bg-clip-text text-transparent">
                            Diferença
                        </span>
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                        Descubra por que milhares de empresas escolhem nossos templates para criar sua presença digital
                    </p>
                </div>

                {/* Features Grid - Restaurado (com todos os hovers e gradients) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
                    {features.map((feature, index) => (
                        <div key={index} onMouseEnter={() => setHoveredFeature(index)} onMouseLeave={() => setHoveredFeature(null)} className="group relative feature-card transition-all" style={{ animationDelay: `${index * 0.1}s` }}>
                            <div className={`absolute inset-0 bg-gradient-to-br ${feature.bgGradient} rounded-2xl transition-opacity duration-300 ${hoveredFeature === index ? 'opacity-100' : 'opacity-0'}`}></div>
                            <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-8 border-2 border-gray-100 dark:border-gray-700 hover:border-transparent transition-all duration-200 shadow-lg hover:shadow-xl">
                                <div className="relative">
                                    <div className={`icon-container w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg relative overflow-hidden transition-all`}>
                                        <div className="absolute inset-0 bg-white opacity-20 group-hover:scale-150 transition-transform duration-300"></div>
                                        <feature.icon className="w-8 h-8 text-white relative z-10" />
                                    </div>
                                    <div className={`absolute -top-2 -right-2 bg-gradient-to-r from-[#03af00] to-[#028f00] text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg transition-opacity ${hoveredFeature === index ? 'opacity-100' : 'opacity-0'}`}>{feature.stats}</div>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-[#03af00] dark:group-hover:text-[#02d900] transition-colors">{feature.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{feature.description}</p>
                                <div className={`h-1 bg-gradient-to-r ${feature.color} rounded-full mt-6 transition-all duration-300 ${hoveredFeature === index ? 'w-full' : 'w-0'}`} />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Stats Section - Restaurado (com animação float e gradients) */}
                <div className="mb-24">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full mb-6">
                            <TrendingUp className="w-5 h-5 text-[#03af00] mr-2" />
                            <span className="text-gray-700 dark:text-gray-300 font-semibold">Crescimento Comprovado</span>
                        </div>

                        <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                            Números que{' '}
                            <span className="bg-gradient-to-r from-[#03af00] to-[#02d900] bg-clip-text text-transparent">
                                Impressionam
                            </span>
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
                            Nossa trajetória de sucesso em números
                        </p>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {stats.map((stat, index) => (
                            <div key={index} className="group relative stat-card transition-all" style={{ animationDelay: `${index * 0.1}s` }}>
                                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color.bg} opacity-0 group-hover:opacity-20 rounded-2xl transition-opacity duration-300 blur-xl`}></div>
                                <div className="relative text-center bg-white dark:bg-gray-800 rounded-2xl p-8 border-2 border-gray-100 dark:border-gray-700 shadow-lg group-hover:shadow-2xl transition-all duration-300">
                                    <div className="animate-float">
                                        <div className={`w-16 h-16 bg-gradient-to-br ${stat.color.bg} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                                            <stat.icon className="w-8 h-8 text-white" />
                                        </div>
                                    </div>
                                    <div className={`text-4xl font-bold bg-gradient-to-r ${stat.color.bg} bg-clip-text text-transparent mb-2`}>{stat.value}</div>
                                    <div className="text-gray-900 dark:text-white font-semibold mb-1">{stat.label}</div>
                                    <div className="text-gray-500 dark:text-gray-400 text-sm">{stat.description}</div>
                                    <div className={`h-1 bg-gradient-to-r ${stat.color.bg} rounded-full mt-6`} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Technology Stack - Restaurado (com hovers específicos e emojis) */}
                <div className="mb-24">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center px-5 py-2.5 glass-effect rounded-full mb-6 shadow-lg">
                            <Code className="w-5 h-5 text-[#03af00] mr-2" />
                            <span className="text-gray-700 dark:text-gray-200 font-semibold tracking-wide">Stack Tecnológico</span>
                        </div>

                        <h3 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                            Tecnologias de{' '}
                            <span className="bg-gradient-to-r from-[#03af00] via-[#02d900] to-cyan-500 bg-clip-text text-transparent">
                                Ponta
                            </span>
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                            Utilizamos as melhores tecnologias do mercado para garantir performance e qualidade excepcional
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {technologies.map((tech, index) => (
                            <div key={index} onMouseEnter={() => setHoveredTech(index)} onMouseLeave={() => setHoveredTech(null)} className="group relative tech-card transition-all duration-300">
                                <div className={`absolute inset-0 bg-gradient-to-br ${tech.gradient} rounded-2xl transition-all duration-300 ${hoveredTech === index ? 'opacity-100' : 'opacity-0'}`}></div>
                                <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-7 border-2 border-gray-100 dark:border-gray-700 hover:border-transparent shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                                    <div className="flex items-start gap-5">
                                        <div className={`tech-icon-emoji text-4xl flex items-center justify-center w-14 h-14 bg-gradient-to-br ${tech.color} rounded-xl shadow-xl`}>
                                            <span className="text-2xl">{tech.icon}</span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-[#03af00] dark:group-hover:text-[#02d900] transition-colors">{tech.name}</h4>
                                            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{tech.description}</p>
                                        </div>
                                    </div>
                                    <div className={`h-1.5 bg-gradient-to-r ${tech.color} rounded-full mt-5 transition-all duration-300 ${hoveredTech === index ? 'w-full opacity-100' : 'w-0 opacity-0'}`} />
                                    <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${tech.color} opacity-5 rounded-bl-full transition-opacity duration-300 ${hoveredTech === index ? 'opacity-10' : 'opacity-0'}`}></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 text-center">
                        <p className="text-gray-500 dark:text-gray-400 text-sm italic">
                            Stack cuidadosamente selecionado para máxima eficiência, escalabilidade e performance
                        </p>
                    </div>
                </div>

                {/* GALERIA DIGITAL - ÚNICA SEÇÃO ALTERADA (PARA O NOVO MÉTODO CSS) */}
                <div id="galeria-digital" className="mb-24 relative">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center px-4 py-2 bg-[#03af00] bg-opacity-10 rounded-full mb-6">
                            <LayoutGrid className="w-5 h-5 text-[#03af00] mr-2" />
                            <span className="text-[#03af00] dark:text-[#02d900] font-semibold">Banners para Marketing Digital</span>
                        </div>

                        <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight max-w-4xl mx-auto">
                            Explore a <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#03af00] to-[#02d900]">Galeria Digital</span>
                        </h3>
                        <p className="text-xl text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto">
                            Coleção de banners.
                            Clique para uma visualização <strong>3D interativa</strong> e profissional.
                        </p>
                    </div>

                    {/* WRAPPER DO CARROSSEL COM MÁSCARAS E PADDING EXTRA (PARA NÃO CORTAR) */}
                    <div className="relative w-full overflow-hidden py-12">
                        {/* Máscaras laterais para efeito de fade suave */}
                        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white dark:from-gray-900 to-transparent z-10 pointer-events-none"></div>
                        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white dark:from-gray-900 to-transparent z-10 pointer-events-none"></div>

                        {/* FAIXA ANIMADA INFINITA (CSS) */}
                        <div className="animate-scroll-infinite gap-8 px-4">
                            {infiniteGallery.map((item, index) => (
                                <div
                                    key={`${item.id}-${index}`}
                                    onMouseEnter={() => setHoveredGalleryItem(`${item.id}-${index}`)}
                                    onMouseLeave={() => setHoveredGalleryItem(null)}
                                    onClick={() => setSelectedBanner(item)}
                                    className={`relative flex-shrink-0 w-72 h-[420px] bg-white dark:bg-gray-800 rounded-3xl 
                                    border-2 border-gray-200 dark:border-gray-700 cursor-pointer shadow-xl transition-all duration-300 ease-in-out perspective-1000 group
                                    ${hoveredGalleryItem === `${item.id}-${index}` ? 'scale-105 shadow-2xl border-[#03af00] dark:border-[#03af00] z-20' : 'hover:scale-105'}`}
                                >
                                    {/* Imagem com efeito Parallax/Zoom */}
                                    <div className="absolute inset-0 rounded-3xl overflow-hidden">
                                        <div 
                                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                            style={{ backgroundImage: item.image }}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80" />
                                    </div>

                                    {/* Conteúdo do Card */}
                                    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className={`text-xs font-semibold px-3 py-1 rounded-full text-white bg-gradient-to-r ${item.color} shadow-md`}>
                                                {item.tag}
                                            </span>
                                        </div>
                                        <h4 className="text-xl font-bold text-white mb-1">{item.title}</h4>
                                        <div className="flex items-center text-sm font-medium text-[#03af00] mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            Ver em 3D <ArrowRight className="w-4 h-4 ml-1" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-16 text-center">
                        <a
                            href="#contato"
                            onClick={handleScrollToContact}
                            className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-[#03af00] to-[#028f00] text-white rounded-2xl font-bold text-xl hover:from-[#028f00] hover:to-[#027000] transition-all duration-300 shadow-2xl hover:shadow-[#03af00]/50 hover:scale-[1.02]"
                        >
                            Criar o meu Banner
                            <ArrowRight className="w-5 h-5 ml-3" />
                        </a>
                    </div>
                </div>
                {/* Fim da Seção Galeria Digital */}
            </div>
        </section>
    );
};

export default Features;