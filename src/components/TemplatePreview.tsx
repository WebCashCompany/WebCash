import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Smartphone, Monitor, Code, Star, MessageSquare, Eye, Loader, Share2, Check, Lock, Copy } from 'lucide-react';
import { Template } from '../types/template';

interface TemplatePreviewProps {
  template: Template | null;
  onClose: () => void;
  onSelectTemplate: (template: Template) => void;
}

const TemplatePreview: React.FC<TemplatePreviewProps> = ({ 
  template, 
  onClose, 
  onSelectTemplate 
}) => {
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [showLiveDemo, setShowLiveDemo] = useState(true);
  const [isIframeLoading, setIsIframeLoading] = useState(true);
  const [iframeError, setIframeError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedCredential, setCopiedCredential] = useState<'login' | 'password' | null>(null);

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

  const copyToClipboard = async (text: string, type: 'login' | 'password') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCredential(type);
      setTimeout(() => setCopiedCredential(null), 2000);
    } catch (err) {
      console.error('Erro ao copiar credencial:', err);
    }
  };

  // =======================================================
  // FUNÇÃO CORRIGIDA PARA SMOOTH SCROLL
  // =======================================================
  const handleSelectTemplateAndScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault(); // Impede o "pulo" brusco padrão do link <a>

    // 1. Executa a lógica de seleção
    onSelectTemplate(template);
    
    // 2. Fecha o modal (Gatilho da animação de saída)
    onClose();

    // 3. Rola suavemente para a seção de contato
    // Um pequeno timeout garante que a transição de fechamento do modal termine antes de rolar
    setTimeout(() => {
      const targetElement = document.querySelector('#contato');
      if (targetElement) {
        targetElement.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start' 
        });
      }
    }, 150); 
  };
  // =======================================================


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

                {/* Seção de Credenciais de Teste Adicionada */}
                {template.credentials && (
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                      <Lock size={16} className="text-[#03af00]" />
                      Credenciais de Teste
                    </h3>
                    
                    <div className="space-y-3">
                      <div>
                        <span className="text-xs text-gray-500 dark:text-gray-400 block mb-1">Login</span>
                        <div className="flex items-center justify-between bg-white dark:bg-gray-900 p-2 rounded border border-gray-200 dark:border-gray-600">
                          <code className="text-sm text-gray-800 dark:text-gray-200 font-mono truncate mr-2">
                            {template.credentials.login}
                          </code>
                          <button 
                            onClick={() => copyToClipboard(template.credentials.login, 'login')}
                            className="text-gray-400 hover:text-[#03af00] transition-colors"
                            title="Copiar login"
                          >
                            {copiedCredential === 'login' ? <Check size={14} /> : <Copy size={14} />}
                          </button>
                        </div>
                      </div>

                      <div>
                        <span className="text-xs text-gray-500 dark:text-gray-400 block mb-1">Senha</span>
                        <div className="flex items-center justify-between bg-white dark:bg-gray-900 p-2 rounded border border-gray-200 dark:border-gray-600">
                          <code className="text-sm text-gray-800 dark:text-gray-200 font-mono truncate mr-2">
                            {template.credentials.password}
                          </code>
                          <button 
                            onClick={() => copyToClipboard(template.credentials.password, 'password')}
                            className="text-gray-400 hover:text-[#03af00] transition-colors"
                            title="Copiar senha"
                          >
                             {copiedCredential === 'password' ? <Check size={14} /> : <Copy size={14} />}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Seções "Categorias", "Stack Tecnológico", "Nível Responsivo", "Páginas Incluídas" foram removidas aqui */}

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

                {/* Bloco de Ação Corrigido: Substituído <motion.button> por <motion.a> com smooth scroll */}
                <div className="space-y-3 pt-6 border-t border-gray-200 dark:border-gray-700 mt-auto">
                  <motion.a
                    href="#contato" // Mantém o href para acessibilidade
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSelectTemplateAndScroll} // MUDANÇA: Novo handler de smooth scroll
                    className="w-full flex items-center justify-center px-6 py-3 bg-gradient-to-r from-[#03af00] to-[#028f00] text-white rounded-lg font-semibold hover:from-[#028f00] hover:to-[#028f00] transition-all duration-200 shadow-lg hover:shadow-[#03af00]/25" 
                  >
                    <MessageSquare size={20} className="mr-2" />
                    Solicitar Este Template
                  </motion.a>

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

                
                
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default TemplatePreview;