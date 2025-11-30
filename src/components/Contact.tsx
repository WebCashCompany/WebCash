import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  MessageSquare,
  Users,
  Zap,
  Star,
  Award,
  Shield
} from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    plan: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'webcashcompany@gmail.com',
      description: 'Resposta em até 2 horas'
    },
    {
      icon: Phone,
      title: 'Telefone',
      value: '+55 (11) 9999-9999',
      description: 'Seg-Sex: 9h às 18h'
    },
    {
      icon: MapPin,
      title: 'Endereço',
      value: 'São Paulo, SP',
      description: 'Brasil'
    },
    {
      icon: Clock,
      title: 'Horário',
      value: '24/7 Online',
      description: 'Suporte sempre disponível'
    }
  ];

  const plans = [
    { value: '', label: 'Selecione um plano' },
    { value: 'starter', label: 'Gerenciamentos - R$ 97/mês' },
    { value: 'professional', label: 'E-commerce - R$ 197/mês' },
    { value: 'enterprise', label: 'Automações e IA - R$ 497/mês' }
  ];

  const benefits = [
    {
      icon: Zap,
      title: 'Resposta Rápida',
      description: 'Retornamos seu contato em até 2 horas úteis'
    },
    {
      icon: Users,
      title: 'Consultoria Gratuita',
      description: 'Primeira consulta sem custo para entender suas necessidades'
    },
    {
      icon: Star,
      title: 'Proposta Personalizada',
      description: 'Criamos uma solução sob medida para seu projeto'
    }
  ];

  if (isSubmitted) {
    return (
      <section id="contato" className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="w-24 h-24 bg-[#03af00] rounded-full flex items-center justify-center mx-auto mb-8"
            >
              <CheckCircle className="w-12 h-12 text-white" />
            </motion.div>

            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Mensagem Enviada com Sucesso!
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
              Recebemos sua solicitação e nossa equipe entrará em contato em até 2 horas úteis.
            </p>

            <div className="bg-[#03af00]/5 dark:bg-[#03af00]/10 border border-[#03af00]/20 rounded-xl p-6 mb-8">
              <h3 className="text-lg font-semibold text-[#027000] dark:text-[#02d900] mb-2">
                Próximos Passos:
              </h3>
              <ul className="text-[#028f00] dark:text-[#02d900]/80 space-y-2 text-left max-w-md mx-auto">
                <li>• Análise detalhada das suas necessidades</li>
                <li>• Proposta personalizada com valores</li>
                <li>• Demonstração dos sistemas selecionados</li>
                <li>• Cronograma de implementação</li>
              </ul>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setIsSubmitted(false);
                setFormData({
                  name: '',
                  email: '',
                  company: '',
                  phone: '',
                  plan: '',
                  message: ''
                });
              }}
              className="px-8 py-3 bg-[#03af00] text-white rounded-lg font-semibold hover:bg-[#028f00] transition-colors"
            >
              Enviar Nova Mensagem
            </motion.button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="contato" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header (MANTIDO) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Vamos Conversar sobre seu Projeto
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Entre em contato conosco e descubra como nossos sistemas podem transformar sua presença digital
          </p>
        </motion.div>

        {/* CONTÊINER PRINCIPAL: Alinhar Colunas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch"> 
          {/* Coluna 1: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            // ADICIONADO: h-full para garantir que o formulário ocupe toda a altura da célula do grid
            // REMOVIDO: h-fit para permitir que ele se estique.
            className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 h-full" 
          >
            <div className="flex items-center space-x-3 mb-6">
              <MessageSquare className="w-8 h-8 text-[#03af00]" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Solicite uma Proposta
              </h3>
            </div>

            <div className="space-y-6">
              {/* Campos do Formulário (MANTIDO) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#03af00] focus:border-transparent transition-all"
                    placeholder="Seu nome completo"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#03af00] focus:border-transparent transition-all"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Empresa
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#03af00] focus:border-transparent transition-all"
                    placeholder="Nome da sua empresa"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Telefone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#03af00] focus:border-transparent transition-all"
                    placeholder="(11) 99999-9999"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Plano de Interesse
                </label>
                <select
                  name="plan"
                  value={formData.plan}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#03af00] focus:border-transparent transition-all text-gray-900 dark:text-gray-300"
                >
                  {plans.map((plan) => (
                    <option key={plan.value} value={plan.value}>
                      {plan.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Mensagem *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#03af00] focus:border-transparent transition-all resize-none"
                  placeholder="Conte-nos sobre seu projeto, necessidades específicas e objetivos..."
                />
              </div>

              {/* Botão de Envio (MANTIDO) */}
              <motion.button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[#03af00] to-[#028f00] text-white rounded-xl font-semibold text-lg hover:from-[#028f00] hover:to-[#027000] transition-all duration-200 shadow-lg hover:shadow-[#03af00]/25 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-6 h-6 border-2 border-white border-t-transparent rounded-full mr-2"
                  />
                ) : (
                  <Send size={20} className="mr-2" />
                )}
                {isSubmitting ? 'Enviando...' : 'Enviar Solicitação'}
              </motion.button>

              {/* Animated Process Steps (MANTIDO) */}
              <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-6 text-center">
                  Como Funciona
                </h4>
                <div className="space-y-4">
                  {[
                    { step: '01', title: 'Análise', desc: 'Estudamos suas necessidades' },
                    { step: '02', title: 'Proposta', desc: 'Criamos solução personalizada' },
                    { step: '03', title: 'Desenvolvimento', desc: 'Implementação profissional' },
                    { step: '04', title: 'Lançamento', desc: 'Seu projeto no ar!' }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center space-x-4 group"
                    >
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="relative w-14 h-14 bg-white dark:bg-gray-700 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg border-2 border-gray-200 dark:border-gray-600 group-hover:border-[#03af00] transition-colors"
                      >
                        <span className="text-[#03af00] font-bold text-lg">{item.step}</span>
                        <motion.div
                          className="absolute inset-0 bg-[#03af00]/5 rounded-xl"
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.3 }}
                        />
                      </motion.div>
                      <div className="flex-1">
                        <h5 className="font-semibold text-gray-900 dark:text-white group-hover:text-[#03af00] transition-colors">
                          {item.title}
                        </h5>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {item.desc}
                        </p>
                      </div>
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + 0.3 }}
                        className="w-2 h-2 bg-[#03af00] rounded-full"
                      />
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Trust Indicators (MANTIDO) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-6 p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-xl border border-gray-200 dark:border-gray-600"
              >
                <div className="flex items-center justify-center space-x-6">
                  <motion.div
                    whileHover={{ y: -8 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="text-center group cursor-pointer"
                  >
                    <motion.div 
                      className="w-16 h-16 bg-gradient-to-br from-[#03af00] to-[#02d900] rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg group-hover:shadow-[#03af00]/50 transition-shadow"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Shield className="w-8 h-8 text-white" />
                    </motion.div>
                    <p className="text-sm font-bold text-gray-700 dark:text-gray-300">Seguro</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">100% Protegido</p>
                  </motion.div>
                  
                  <motion.div
                    whileHover={{ y: -8 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="text-center group cursor-pointer"
                  >
                    <motion.div 
                      className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg group-hover:shadow-orange-500/50 transition-shadow"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Zap className="w-8 h-8 text-white" />
                    </motion.div>
                    <p className="text-sm font-bold text-gray-700 dark:text-gray-300">Rápido</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Resposta em 2h</p>
                  </motion.div>
                  
                  <motion.div
                    whileHover={{ y: -8 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="text-center group cursor-pointer"
                  >
                    <motion.div 
                      className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg group-hover:shadow-purple-600/50 transition-shadow"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Award className="w-8 h-8 text-white" />
                    </motion.div>
                    <p className="text-sm font-bold text-gray-700 dark:text-gray-300">Premiado</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Top Qualidade</p>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Coluna 2: Contact Info & Benefits & CTA */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            // ADICIONADO: flex flex-col justify-between para forçar os elementos a preencherem a altura total
            // e alinhar o último elemento (CTA Banner) à parte inferior.
            className="space-y-8 flex flex-col" 
          >
            {/* Contact Details */}
            <div className="flex-grow space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Informações de Contato
                </h3>
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start space-x-4"
                    >
                      <div className="w-12 h-12 bg-[#03af00]/10 dark:bg-[#03af00]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <info.icon className="w-6 h-6 text-[#028f00] dark:text-[#02d900]" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {info.title}
                        </h4>
                        <p className="text-gray-700 dark:text-gray-300 font-medium">
                          {info.value}
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          {info.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Por que Escolher a WebCash?
                </h3>
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start space-x-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl"
                    >
                      <benefit.icon className="w-6 h-6 text-[#03af00] flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                          {benefit.title}
                        </h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          {benefit.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
            {/* CTA Banner: Empurrado para baixo pelo flex-grow acima */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative w-full min-h-[200px] rounded-2xl overflow-hidden mt-8" // Adicionado mt-8 para espaçamento
            >
              <img 
                src="https://i.postimg.cc/rszg5K7c/task-01kawk32mrfj589mh6kpvdnn3y-1764043707-img-0.webp" 
                alt="Banner personalizado" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;