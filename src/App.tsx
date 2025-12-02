import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import TemplateGrid from './components/TemplateGrid';
import TemplatePreview from './components/TemplatePreview';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Template } from './types/template';
import { templates } from './data/templates';

// ============================================
// ANIMAÇÕES ULTRA-LEVES (GPU-ACCELERATED)
// ============================================
// Apenas Opacity + Transform (translateY/scale)
// Evita repaint pesado, usa camadas de composição do browser
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" }
  }
};

// Wrapper Otimizado para Scroll Reveal
const ScrollReveal = ({ 
  children, 
  animation = "fade",
  delay = 0 
}: { 
  children: React.ReactNode; 
  animation?: "fade" | "scale";
  delay?: number;
}) => {
  const variants = animation === "fade" ? fadeIn : scaleIn;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1, margin: "-50px" }}
      variants={variants}
      transition={{ delay }}
      style={{ 
        willChange: 'opacity, transform',
        transform: 'translateZ(0)' // Force GPU
      }}
    >
      {children}
    </motion.div>
  );
};

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);

  // Detecta template via URL (compartilhamento)
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const templateId = urlParams.get('template');
    
    if (templateId) {
      const template = templates.find(t => t.id === templateId);
      if (template) {
        setSelectedTemplate(template);
        window.history.replaceState({}, '', window.location.pathname);
      }
    }
  }, []);

  const handleTemplateSelect = (template: Template) => {
    setSelectedTemplate(template);
  };

  const handleTemplatePreviewClose = () => {
    setSelectedTemplate(null);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300 overflow-x-hidden">
      <Header 
        onMenuToggle={() => setIsMenuOpen(!isMenuOpen)}
        isMenuOpen={isMenuOpen}
      />
      
      <main className="flex flex-col">
        {/* HERO - Entrada suave */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Hero />
        </motion.div>

        {/* TEMPLATE GRID - Scale suave */}
        <ScrollReveal animation="scale">
          <TemplateGrid onTemplateSelect={handleTemplateSelect} />
        </ScrollReveal>

        {/* FEATURES - Fade simples */}
        <ScrollReveal animation="fade" delay={0.1}>
          <Features />
        </ScrollReveal>

        {/* PRICING - Scale com destaque */}
        <ScrollReveal animation="scale" delay={0.05}>
          <Pricing />
        </ScrollReveal>

        {/* CONTACT - Fade profissional */}
        <ScrollReveal animation="fade">
          <Contact />
        </ScrollReveal>
      </main>

      <Footer />

      {/* WhatsApp Button - Otimizado */}
      <motion.a
        href="https://wa.me/5511958431653?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20os%20sistemas."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg transition-colors duration-300"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200, damping: 15 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </motion.a>

      {/* Template Preview Modal */}
      <TemplatePreview
        template={selectedTemplate}
        onClose={handleTemplatePreviewClose}
        onSelectTemplate={() => {
          setSelectedTemplate(null);
          document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Menu Mobile Overlay */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </div>
  );
}

export default App;