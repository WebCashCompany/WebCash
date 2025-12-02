import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Star, Zap, Crown, ArrowRight, ChevronDown, HelpCircle, Quote } from 'lucide-react';

const Pricing: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'purchase'>('monthly');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Função para lidar com a rolagem suave
  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault(); // Impede o salto instantâneo padrão do link
    const contactSection = document.getElementById('contato');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const plans = [
    {
      name: 'Gerenciamentos',
      description: 'Sistema completo para gestão e organização',
      icon: Zap,
      color: 'from-blue-400 to-blue-600',
      price: {
        monthly: 97,
        purchase: 'quote'
      },
      originalPrice: {
        monthly: 197,
        purchase: null
      },
      features: [
        'Dashboard Administrativo',
        'Gestão de Clientes',
        'Controle de Pedidos',
        'Relatórios Personalizados',
        'Suporte Técnico',
        'Atualizações Incluídas',
        'Backup Automático',
        'Multi-usuários'
      ],
      popular: false
    },
    {
      name: 'E-commerce',
      description: 'Plataforma completa de vendas online',
      icon: Star,
      color: 'from-[#03af00] to-[#028f00]',
      price: {
        monthly: 197,
        purchase: 'quote'
      },
      originalPrice: {
        monthly: 397,
        purchase: null
      },
      features: [
        'Loja Virtual Completa',
        'Carrinho de Compras',
        'Gateway de Pagamento',
        'Gestão de Estoque',
        'Catálogo de Produtos',
        'Cupons e Promoções',
        'Painel do Vendedor',
        'Integração com Marketplace',
        'SEO Otimizado',
        'Suporte Prioritário'
      ],
      popular: true
    },
    {
      name: 'Automações e IA',
      description: 'Soluções inteligentes e automatizadas',
      icon: Crown,
      color: 'from-purple-400 to-purple-600',
      price: {
        monthly: 497,
        purchase: 'quote'
      },
      originalPrice: {
        monthly: 997,
        purchase: null
      },
      features: [
        'Chatbot com IA',
        'Automação de Marketing',
        'Análise Preditiva',
        'Integração com APIs',
        'Fluxos Automatizados',
        'Machine Learning',
        'Processamento de Linguagem',
        'Dashboard Analytics',
        'Webhooks Personalizados',
        'Consultoria Especializada'
      ],
      popular: false
    }
  ];

  const testimonials = [
    {
      name: 'Carlos Mendes',
      company: 'Tech Solutions',
      text: 'O sistema de gerenciamento revolucionou nossa operação. Controle total e eficiência máxima!',
      rating: 5
    },
    {
      name: 'Patricia Oliveira',
      company: 'Loja Virtual Plus',
      text: 'Nosso e-commerce cresceu 300% com a plataforma. Sistema completo e intuitivo!',
      rating: 5
    },
    {
      name: 'Roberto Lima',
      company: 'Digital Ventures',
      text: 'As automações com IA otimizaram nossos processos. Economia de tempo e aumento de resultados!',
      rating: 5
    }
  ];

  const faqs = [
    {
      question: 'Qual a diferença entre SaaS e compra do sistema?',
      answer: 'No modelo SaaS (mensal), você usa o sistema em nuvem com atualizações automáticas. Na compra, você adquire o sistema completo para hospedar onde preferir.'
    },
    {
      question: 'Os sistemas podem ser personalizados?',
      answer: 'Sim! Todos os nossos sistemas são altamente personalizáveis e adaptáveis às necessidades específicas do seu negócio.'
    },
    {
      question: 'Como funciona o suporte técnico?',
      answer: 'Oferecemos suporte técnico especializado em todos os planos, com diferentes níveis de prioridade e canais de atendimento.'
    },
    {
      question: 'Há treinamento para uso dos sistemas?',
      answer: 'Sim! Fornecemos documentação completa, tutoriais em vídeo e, em planos superiores, treinamento personalizado para sua equipe.'
    }
  ];

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <section id="precos" className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
            Planos que Cabem no seu Orçamento
          </h2>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8 leading-relaxed">
            Escolha o plano ideal para suas necessidades e comece a criar sites profissionais hoje mesmo
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4 mb-8">
            <span className={`text-sm font-medium transition-colors ${billingCycle === 'monthly' ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>
              Mensal
            </span>
            <motion.button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'purchase' : 'monthly')}
              className={`relative w-14 h-8 rounded-full transition-colors ${
                billingCycle === 'purchase' ? 'bg-[#03af00]' : 'bg-gray-300 dark:bg-gray-600'
              }`}
            >
              <motion.div
                animate={{ x: billingCycle === 'purchase' ? 24 : 2 }}
                className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-md"
              />
            </motion.button>
            <span className={`text-sm font-medium transition-colors ${billingCycle === 'purchase' ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>
              Comprar
            </span>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 mt-12">
          {plans.map((plan, index) => (
            <div key={plan.name} className="relative">
              {plan.popular && (
                <motion.div
                  initial={{ scale: 0, y: -10 }}
                  animate={{ scale: 1, y: 0 }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 200, 
                    damping: 15,
                    delay: 0.3 + index * 0.1 
                  }}
                  className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-20"
                >
                  <motion.div
                    animate={{ 
                      y: [0, -3, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="bg-gradient-to-r from-[#03af00] via-[#02d900] to-[#03af00] text-white px-6 py-2 rounded-full shadow-2xl flex items-center space-x-2"
                  >
                    <Star className="w-4 h-4 fill-white animate-pulse" />
                    <span className="text-sm font-bold whitespace-nowrap">Mais Popular</span>
                    <Star className="w-4 h-4 fill-white animate-pulse" />
                  </motion.div>
                  
                  <motion.div
                    animate={{
                      opacity: [0.3, 0.6, 0.3],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="absolute inset-0 bg-[#03af00] rounded-full blur-xl opacity-40 -z-10"
                  />
                </motion.div>
              )}
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden flex flex-col h-full border border-gray-100 dark:border-gray-700 ${
                  plan.popular ? 'ring-2 ring-[#03af00]' : ''
                }`}
              >
                <div className="p-8 flex flex-col flex-grow">
                  <div className={`w-16 h-16 bg-gradient-to-r ${plan.color} rounded-xl flex items-center justify-center mb-6 shadow-lg`}>
                    <plan.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm leading-relaxed">
                    {plan.description}
                  </p>

                  <div className="mb-6">
                    {billingCycle === 'monthly' ? (
                      <>
                        <div className="flex items-baseline space-x-2">
                          <span className="text-4xl font-bold text-gray-900 dark:text-white">
                            R$ {plan.price.monthly}
                          </span>
                          <span className="text-gray-500 dark:text-gray-400 line-through text-lg">
                            R$ {plan.originalPrice.monthly}
                          </span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                          por mês
                        </p>
                      </>
                    ) : (
                      <>
                        <div className="flex items-baseline">
                          <span className="text-3xl font-bold text-gray-900 dark:text-white">
                            Faça uma cotação!
                          </span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                          Aquisição completa do sistema
                        </p>
                      </>
                    )}
                  </div>

                  <ul className="space-y-3 mb-8 flex-grow">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-[#03af00] flex-shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <motion.a
                    href="#contato"
                    onClick={handleScrollToContact}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full flex items-center justify-center px-6 py-3 rounded-xl font-semibold transition-all duration-200 mt-auto ${
                      plan.popular
                        ? 'bg-gradient-to-r from-[#03af00] to-[#028f00] text-white hover:from-[#028f00] hover:to-[#027000] shadow-lg hover:shadow-[#03af00]/25'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    Escolher Plano
                    <ArrowRight size={20} className="ml-2" />
                  </motion.a>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Testimonials - Estilo Elegante e Profissional */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#03af00]/10 to-[#028f00]/20 dark:from-[#03af00]/20 dark:to-[#028f00]/30 rounded-full mb-4">
              <Quote className="w-8 h-8 text-[#028f00] dark:text-[#02d900]" />
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              O que Nossos Clientes Dizem
            </h3>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Descubra como transformamos negócios com nossas soluções
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="relative bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-800/50 rounded-2xl p-8 shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden group flex flex-col"
              >
                {/* Elemento decorativo de fundo */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#03af00]/5 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
                
                {/* Ícone de aspas */}
                <div className="absolute top-6 right-6 opacity-10 dark:opacity-5">
                  <Quote className="w-16 h-16 text-[#03af00]" />
                </div>

                {/* Estrelas */}
                <div className="flex items-center space-x-1 mb-6 relative z-10">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, rotate: -180 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      transition={{ delay: index * 0.1 + i * 0.05 }}
                      viewport={{ once: true }}
                    >
                      <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    </motion.div>
                  ))}
                </div>

                {/* Depoimento */}
                <p className="text-gray-700 dark:text-gray-300 mb-6 italic leading-relaxed relative z-10 text-base flex-grow">
                  "{testimonial.text}"
                </p>

                {/* Informações do cliente */}
                <div className="relative z-10 pt-4 border-t border-gray-200 dark:border-gray-700 mt-auto">
                  <p className="font-bold text-gray-900 dark:text-white text-lg mb-1">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-[#03af00] dark:text-[#02d900] font-medium">
                    {testimonial.company}
                  </p>
                </div>

                {/* Borda animada no hover */}
                <motion.div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(3, 175, 0, 0.1), transparent)',
                  }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#03af00]/10 dark:bg-[#03af00]/20 rounded-full mb-4">
              <HelpCircle className="w-8 h-8 text-[#028f00] dark:text-[#02d900]" />
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Perguntas Frequentes
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Tire suas dúvidas sobre nossos planos e serviços
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <motion.button
                  onClick={() => toggleFaq(index)}
                  whileHover={{ scale: 1.01 }}
                  className={`w-full text-left bg-white dark:bg-gray-800 rounded-xl shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-700 ${
                    openFaqIndex === index ? 'ring-2 ring-[#03af00]' : ''
                  }`}
                >
                  <div className="p-6 flex items-center justify-between">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white pr-8">
                      {faq.question}
                    </h4>
                    <motion.div
                      animate={{ rotate: openFaqIndex === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0"
                    >
                      <ChevronDown className={`w-6 h-6 ${
                        openFaqIndex === index 
                          ? 'text-[#03af00]' 
                          : 'text-gray-400'
                      }`} />
                    </motion.div>
                  </div>
                  
                  <AnimatePresence>
                    {openFaqIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-0">
                          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Guarantee Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto rounded-3xl p-2 overflow-hidden"
        >
          <a 
            href="#algum-destino" 
            className="block group"
          >
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="https://i.postimg.cc/FHrDNCs6/task-01kawhfsrdef2txfjwqkv9hgxr-1764042029-img-0.webp"
                alt="Banner Promocional"
                className="w-full h-auto object-cover shadow-xl transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;