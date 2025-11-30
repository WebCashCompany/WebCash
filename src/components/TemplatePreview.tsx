import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Smartphone, Monitor, Code, Star, MessageSquare, Eye, Loader, Share2, Check } from 'lucide-react';

const TemplatePreview = ({ 
  template, 
  onClose, 
  onSelectTemplate 
}) => {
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

  const handleIframeLoad = () => {
    setIsIframeLoading(false);
    setIframeError(false);
  };

  const handleIframeError = () => {
    setIsIframeLoading(false);
    setIframeError(true);
  };

  const toggleLiveDemo = () => {
    setShowLiveDemo(!showLiveDemo);
  };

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
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="absolute inset-4 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
            <div className="flex items-center space-x-4">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {template.name}
              </h2>
              {template.featured && (
                <Star className="w-6 h-6 text-yellow-500 fill-current" />
              )}
            </div>

            <div className="flex items-center space-x-4">
              {/* Share Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleShare}
                className={`flex items-center px-4 py-2 rounded-lg transition-all ${
                  copied
                    ? 'bg-[#03af00] text-white'
                    : 'bg-blue-500 text-white hover:bg-blue-600'
                }`}
              >
                {copied ? (
                  <>
                    <Check size={18} className="mr-2" />
                    Copiado!
                  </>
                ) : (
                  <>
                    <Share2 size={18} className="mr-2" />
                    Compartilhar
                  </>
                )}
              </motion.button>

              {/* Live Demo Toggle */}
              {template.demoUrl && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={toggleLiveDemo}
                  className={`flex items-center px-4 py-2 rounded-lg transition-all ${
                    showLiveDemo
                      ? 'bg-[#03af00] text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  <Eye size={18} className="mr-2" />
                  {showLiveDemo ? 'Ver Imagem' : 'Demo ao Vivo'}
                </motion.button>
              )}

              {/* View Mode Toggle */}
              {showLiveDemo && (
                <div className="flex rounded-lg border border-gray-300 dark:border-gray-700 overflow-hidden">
                  <button
                    onClick={() => setViewMode('desktop')}
                    className={`p-3 transition-colors ${
                      viewMode === 'desktop'
                        ? 'bg-[#03af00] text-white'
                        : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    <Monitor size={20} />
                  </button>
                  <button
                    onClick={() => setViewMode('mobile')}
                    className={`p-3 transition-colors ${
                      viewMode === 'mobile'
                        ? 'bg-[#03af00] text-white'
                        : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    <Smartphone size={20} />
                  </button>
                </div>
              )}

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <X size={24} />
              </motion.button>
            </div>
          </div>

          <div className="flex flex-1 overflow-hidden">
            {/* Preview Area */}
            <div className="flex-1 bg-gray-100 dark:bg-gray-800 relative overflow-auto">
              {showLiveDemo && template.demoUrl ? (
                <div className="w-full h-full flex items-center justify-center p-8">
                  <motion.div
                    key={viewMode}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`bg-white rounded-lg shadow-2xl transition-all duration-300 ${
                      viewMode === 'desktop' 
                        ? 'w-full h-full' 
                        : 'w-[375px] h-[667px]'
                    }`}
                  >
                    {isIframeLoading && (
                      <div className="absolute inset-0 flex items-center justify-center bg-white dark:bg-gray-800 rounded-lg z-10">
                        <div className="text-center">
                          <Loader className="w-12 h-12 text-[#03af00] animate-spin mx-auto mb-4" />
                          <p className="text-gray-600 dark:text-gray-400">Carregando demo...</p>
                        </div>
                      </div>
                    )}

                    {iframeError && (
                      <div className="absolute inset-0 flex items-center justify-center bg-white dark:bg-gray-800 rounded-lg z-10 p-8">
                        <div className="text-center max-w-md">
                          <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                            <X className="w-8 h-8 text-red-500" />
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                            Não foi possível carregar a demo
                          </h3>
                          <p className="text-gray-600 dark:text-gray-400 mb-6">
                            Este site não permite visualização em iframe. Clique no botão abaixo para abrir em uma nova aba.
                          </p>
                          <motion.a
                            href={template.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-flex items-center px-6 py-3 bg-[#03af00] text-white rounded-lg font-semibold hover:bg-[#028f00] transition-colors"
                          >
                            <ExternalLink size={20} className="mr-2" />
                            Abrir Demo em Nova Aba
                          </motion.a>
                        </div>
                      </div>
                    )}

                    <iframe
                      src={template.demoUrl}
                      className="w-full h-full border-0 rounded-lg"
                      title={`Demo: ${template.name}`}
                      onLoad={handleIframeLoad}
                      onError={handleIframeError}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    />
                  </motion.div>

                  {template.demoUrl && (
                    <motion.a
                      href={template.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="absolute top-6 right-6 p-3 bg-[#03af00] text-white rounded-full shadow-lg hover:bg-[#028f00] transition-colors z-20"
                      title="Abrir demo em nova aba"
                    >
                      <ExternalLink size={20} />
                    </motion.a>
                  )}
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-lg shadow-xl mx-auto mt-8 w-[95%] h-[90%]"
                >
                  <div className="w-full h-full overflow-hidden rounded-lg">
                    <img
                      src={template.image}
                      alt={template.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>
              )}
            </div>

            {/* Sidebar */}
            <div className="w-80 bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-700 overflow-y-auto flex-shrink-0 flex flex-col">
              <div className="p-6 space-y-6 flex-grow">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Descrição
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {template.description}
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Recursos Principais
                  </h3>
                  <ul className="space-y-2">
                    {template.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-center space-x-2 text-gray-600 dark:text-gray-400"
                      >
                        <div className="w-2 h-2 bg-[#03af00] rounded-full" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#f0fff0] dark:bg-[#04d900]/10 border border-[#e6ffe6] dark:border-[#028f00]/30 rounded-xl p-4">
                  <h3 className="text-lg font-semibold text-[#028f00] dark:text-[#04d900] mb-3 flex items-center gap-2">
                    <Code size={20} />
                    Credenciais de Teste
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <label className="block text-[#028f00] dark:text-[#04d900] font-medium mb-1">
                        Usuário:
                      </label>
                      <div className="bg-white dark:bg-gray-800 border border-[#e6ffe6] dark:border-[#028f00]/30 rounded-lg px-3 py-2 text-gray-700 dark:text-gray-300 font-mono">
                        teste@exemplo.com
                      </div>
                    </div>
                    <div>
                      <label className="block text-[#028f00] dark:text-[#04d900] font-medium mb-1">
                        Senha:
                      </label>
                      <div className="bg-white dark:bg-gray-800 border border-[#e6ffe6] dark:border-[#028f00]/30 rounded-lg px-3 py-2 text-gray-700 dark:text-gray-300 font-mono">
                        teste123
                      </div>
                    </div>
                    <p className="text-[#028f00] dark:text-[#04d900] text-xs pt-2 border-t border-[#e6ffe6] dark:border-[#028f00]/30">
                      💡 Use essas credenciais para explorar todas as funcionalidades do sistema
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-6 border-t border-gray-200 dark:border-gray-700 mt-auto">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onSelectTemplate(template)}
                    className="w-full flex items-center justify-center px-6 py-3 bg-gradient-to-r from-[#03af00] to-[#028f00] text-white rounded-lg font-semibold hover:from-[#028f00] hover:to-[#028f00] transition-all duration-200 shadow-lg hover:shadow-[#03af00]/25"
                  >
                    <MessageSquare size={20} className="mr-2" />
                    Solicitar Este Template
                  </motion.button>

                  {template.demoUrl && (
                    <motion.a
                      href={template.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full flex items-center justify-center px-6 py-3 border-2 border-[#03af00] text-[#03af00] dark:text-[#04d900] rounded-lg font-semibold hover:bg-[#f0fff0] dark:hover:bg-[#04d900]/20 transition-all duration-200"
                    >
                      <ExternalLink size={20} className="mr-2" />
                      Abrir Demo em Nova Aba
                    </motion.a>
                  )}
                </div>

                <div className="bg-[#f0fff0] dark:bg-[#04d900]/20 border border-[#e6ffe6] dark:border-[#028f00] rounded-xl p-4">
                  <h4 className="font-semibold text-[#028f00] dark:text-[#04d900] mb-2">
                    Interessado neste template?
                  </h4>
                  <p className="text-[#028f00] dark:text-[#04d900] text-sm mb-3">
                    Nossa equipe entrará em contato para apresentar uma proposta personalizada.
                  </p>
                  <div className="text-[#03af00] dark:text-[#04d900] text-sm">
                    ✓ Consultoria gratuita<br />
                    ✓ Proposta sem compromisso<br />
                    ✓ Suporte especializado
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// Template data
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
  }
];

// Demo component
export default function App() {
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  return (
    <div className="min-h-screen bg-gray-900 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">Template Preview Demo</h1>
        
        <button
          onClick={() => setSelectedTemplate(templates[0])}
          className="px-6 py-3 bg-[#03af00] text-white rounded-lg font-semibold hover:bg-[#028f00] transition-colors"
        >
          Visualizar Template
        </button>

        <TemplatePreview
          template={selectedTemplate}
          onClose={() => setSelectedTemplate(null)}
          onSelectTemplate={(template) => {
            alert(`Template selecionado: ${template.name}`);
            setSelectedTemplate(null);
          }}
        />
      </div>
    </div>
  );
}