import React, { useState } from "react"; // Importamos 'useState' para controlar o estado do modal
import { motion, AnimatePresence } from "framer-motion";
// Importamos 'AnimatePresence' para animação de montagem/desmontagem
// Adicionamos Youtube e Github para as novas redes sociais
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Youtube,
  Github,
  X,
} from "lucide-react";

// --- Componente Modal Genérico ---
interface ModalContentProps {
  title: string;
  content: React.ReactNode;
  onClose: () => void;
}

const ModalContent: React.FC<ModalContentProps> = ({
  title,
  content,
  onClose,
}) => {
  // Configurações de animação para o backdrop
  const backdrop = {
    visible: { opacity: 1 },
    hidden: { opacity: 0 },
  };

  // Configurações de animação para o modal em si (zoom e fade-in)
  const modal = {
    hidden: {
      y: "-100vh",
      opacity: 0,
      scale: 0.8,
    },
    visible: {
      y: "0",
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.1,
        type: "spring",
        damping: 25,
        stiffness: 500,
      },
    },
    exit: {
      y: "100vh",
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.1,
      },
    },
  };

  return (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4"
      variants={backdrop}
      initial="hidden"
      animate="visible"
      exit="hidden"
      onClick={onClose} // Fecha o modal ao clicar fora
    >
      <motion.div
        className="w-full max-w-xl bg-gray-900 rounded-xl shadow-2xl overflow-hidden"
        variants={modal}
        onClick={(e) => e.stopPropagation()} // Impede o fechamento ao clicar dentro
      >
        {/* Cabeçalho do Modal com gradiente VERDE */}
        <div
          className="p-4 flex justify-between items-center text-white font-bold text-xl"
          style={{
            background: "linear-gradient(90deg, #04d900 0%, #03af00 100%)",
          }}
        >
          {title}
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white hover:bg-opacity-20 transition-colors"
            aria-label="Fechar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Corpo do Conteúdo do Modal */}
        <div className="p-6 max-h-[80vh] overflow-y-auto text-gray-300 space-y-4">
          {content}
        </div>

        {/* Rodapé de Ação do Modal */}
        <div className="p-4">
          <button
            onClick={onClose}
            className="w-full py-3 rounded-lg text-white font-bold transition-colors"
            style={{
              background: "linear-gradient(90deg, #04d900 0%, #03af00 100%)",
            }}
          >
            Entendi e Concordo
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};
// --- Fim Componente Modal Genérico ---

const Footer: React.FC = () => {
  // --- Estados para o Modal ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalData, setModalData] = useState({
    title: "",
    content: <p>Conteúdo padrão.</p>,
  });

  const openModal = (title: string, content: React.ReactNode) => {
    setModalData({ title, content });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };
  // -----------------------------

  // --- FUNÇÃO AUXILIAR PARA CORRIGIR O BOLD (MARKDOWN EM JSX) ---
  const formatTextWithBold = (text: string) => {
    if (!text) return null;
    const parts = text.split(/(\*\*.*?\*\*)/g).filter((p) => p.length > 0);

    return parts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        const content = part.slice(2, -2);
        return <strong key={index}>{content}</strong>;
      }
      return part;
    });
  };
  // -------------------------------------------------------------

  // --- Conteúdo Padrão para os Modals ---
  const SobreNosContent = (
    <div className="space-y-4">
      <h4 className="text-lg font-semibold text-[#04d900]">Nossa Missão</h4>
      <p>
        A WebCash nasceu com a missão de transformar a gestão de pequenos e
        médios negócios através de sistemas intuitivos e acessíveis. Acreditamos
        que a tecnologia deve ser um facilitador, não um obstáculo.
      </p>

      <h4 className="text-lg font-semibold text-[#04d900]">Nossa História</h4>
      <p>
        {formatTextWithBold(
          "Fundada em **2025**, a WebCash rapidamente se estabeleceu como um **parceiro tecnológico confiável**, capacitando centenas de empresas a otimizarem seus processos, desde a gestão **financeira** até o **relacionamento com clientes (CRM)**."
        )}
      </p>
      <h4 className="text-lg font-semibold text-[#04d900]">Valores</h4>
      <ul className="list-disc list-inside ml-4 space-y-2">
        {/* APLICANDO A FUNÇÃO DE FORMATAÇÃO */}
        <li>
          {formatTextWithBold(
            "**Inovação:** Buscamos sempre a melhor solução tecnológica."
          )}
        </li>
        <li>
          {formatTextWithBold(
            "**Transparência:** Clareza em nossos termos e comunicação."
          )}
        </li>
        <li>
          {formatTextWithBold(
            "**Foco no Cliente:** Sucesso do nosso cliente é a nossa prioridade."
          )}
        </li>
      </ul>
    </div>
  );

  const CentralDeAjudaContent = (
    <div className="space-y-4">
      <h4 className="text-lg font-semibold text-[#04d900]">Suporte Rápido</h4>
      <p>
        Nossa Central de Ajuda é o seu primeiro ponto de contato para resolver
        dúvidas e problemas. Encontre guias, tutoriais e FAQs sobre todas as
        funcionalidades do nosso sistema.
      </p>

      <h4 className="text-lg font-semibold text-[#04d900]">
        Opções de Contato
      </h4>
      <ul className="list-disc list-inside ml-4 space-y-2">
        {/* APLICANDO A FUNÇÃO DE FORMATAÇÃO */}
        <li>
          {formatTextWithBold(
            "**Chat Online:** Disponível 24/7 para questões urgentes."
          )}
        </li>
        <li>
          {formatTextWithBold("**E-mail:** ")}
          <a
            href="mailto:suporte@webcashcompany.com"
            className="text-gray-200 underline hover:text-[#04d900]"
          >
            suporte@webcashcompany.com
          </a>{" "}
          para solicitações detalhadas.
        </li>
        <li>
          {formatTextWithBold(
            "**Base de Conhecimento:** Busque artigos e vídeos sobre funcionalidades específicas."
          )}
        </li>
      </ul>
    </div>
  );

  const TermosDeUsoContent = (
    <div className="space-y-4">
      <h4 className="text-lg font-semibold text-[#04d900]">
        1. Aceitação dos Termos
      </h4>
      <p>
        Ao acessar ou utilizar qualquer um dos sistemas da WebCash, você
        concorda integralmente com estes Termos. Se não concordar, não utilize o
        software.
      </p>
      <h4 className="text-lg font-semibold text-[#04d900]">
        2. Licença de Uso
      </h4>
      <p>
        A WebCash concede a você uma licença limitada, não exclusiva e
        intransferível para acessar e utilizar o Sistema, conforme o plano de
        assinatura adquirido. A licença não implica em posse do código-fonte ou
        propriedade intelectual.
      </p>
      <h4 className="text-lg font-semibold text-[#04d900]">
        3. Modificações e Interrupção
      </h4>
      <p>
        Reservamo-nos o direito de modificar as funcionalidades do sistema ou
        interromper o serviço (após aviso prévio) para manutenção ou
        atualização. O usuário será notificado sobre mudanças que afetem o
        serviço principal.
      </p>
      <h4 className="text-lg font-semibold text-[#04d900]">4. Rescisão</h4>
      <p>
        A WebCash pode rescindir sua licença de uso imediatamente em caso de
        violação destes Termos, sem prejuízo de outras ações legais.
      </p>
    </div>
  );

  const PoliticaDePrivacidadeContent = (
    <div className="space-y-4">
      <h4 className="text-lg font-semibold text-[#04d900]">
        1. Coleta de Dados Pessoais
      </h4>
      <p>
        Coletamos dados de identificação (nome, e-mail, telefone) e dados de uso
        do sistema para operar, fornecer e aprimorar nossos serviços.
      </p>
      <h4 className="text-lg font-semibold text-[#04d900]">
        2. Segurança e Tratamento
      </h4>
      <p>
        Seus dados são armazenados em servidores seguros com criptografia e
        medidas de segurança rigorosas. Não vendemos ou alugamos suas
        informações para terceiros. O tratamento é feito apenas para a prestação
        do serviço e cumprimento legal.
      </p>
      <h4 className="text-lg font-semibold text-[#04d900]">
        3. Dados da Sua Empresa (Conteúdo do Usuário)
      </h4>
      <p>
        O conteúdo que você insere no sistema (ex: dados de clientes,
        financeiro) é de sua propriedade. A WebCash não acessa ou utiliza esses
        dados para nenhum outro fim que não seja o suporte técnico ou a operação
        da ferramenta.
      </p>
    </div>
  );

  const LGPDContent = (
    <div className="space-y-4">
      <h4 className="text-lg font-semibold text-[#04d900]">
        Direitos do Titular
      </h4>
      <p>
        Conforme a Lei Geral de Proteção de Dados (LGPD), você, como titular dos
        dados, tem o direito de:
      </p>
      <ul className="list-disc list-inside ml-4 space-y-2">
        {/* APLICANDO A FUNÇÃO DE FORMATAÇÃO */}
        <li>
          {formatTextWithBold(
            "**Acesso e Confirmação:** Solicitar a confirmação da existência de tratamento e o acesso aos dados que possuímos."
          )}
        </li>
        <li>
          {formatTextWithBold(
            "**Retificação:** Solicitar a correção de dados incompletos, inexatos ou desatualizados."
          )}
        </li>
        <li>
          {formatTextWithBold(
            "**Anonimização e Bloqueio:** Solicitar a anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a lei."
          )}
        </li>
        <li>
          {formatTextWithBold(
            "**Revogação:** Retirar o consentimento a qualquer momento."
          )}
        </li>
      </ul>
    </div>
  );
  // --- Fim Conteúdo Modals ---

  const footerSections = [
    {
      title: "Produto",
      links: [
        { name: "Sistemas", href: "#sistemas" },
        { name: "Recursos", href: "#recursos" },
        { name: "Preços", href: "#precos" },
      ],
    },
    {
      title: "Empresa",
      links: [
        {
          name: "Sobre Nós",
          action: () => openModal("Sobre a WebCash Company", SobreNosContent),
        },
      ],
    },
    {
      title: "Suporte",
      links: [
        {
          name: "Central de Ajuda",
          action: () =>
            openModal("Central de Ajuda e Suporte", CentralDeAjudaContent),
        },
        { name: "Contato", href: "#contato" },
      ],
    },
    {
      title: "Legal",
      links: [
        {
          name: "Termos de Uso",
          action: () =>
            openModal(
              "Termos de Uso e Licença de Software",
              TermosDeUsoContent
            ),
        },
        {
          name: "Privacidade",
          action: () =>
            openModal("Política de Privacidade", PoliticaDePrivacidadeContent),
        },
        {
          name: "LGPD",
          action: () => openModal("Direitos do Titular (LGPD)", LGPDContent),
        },
      ],
    },
  ];

  const socialLinks = [
    {
      icon: Instagram,
      href: "https://instagram.com/webcashcompany",
      label: "Instagram",
    },
    {
      icon: Youtube,
      href: "https://www.youtube.com/@WebCashLabs",
      label: "Youtube",
    },
    { icon: Github, href: "https://github.com/WebCash-inc", label: "GitHub" },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <AnimatePresence>
        {isModalOpen && (
          <ModalContent
            title={modalData.title}
            content={modalData.content}
            onClose={closeModal}
          />
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity"
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center overflow-hidden">
                    <img
                      src="https://avatars.githubusercontent.com/u/226414119?s=400&u=6645453081113cec86496aecde95a841251986a0e&v=4"
                      alt="Logo WebCash"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <span
                    className="text-xl font-bold"
                    style={{
                      background:
                        "linear-gradient(90deg, #04d900 0%, #03af00 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      textShadow: "0 0 5px rgba(4, 217, 0, 0.4)",
                    }}
                  >
                    WebCash
                  </span>
                </a>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-gray-400">
                    <Mail size={16} />
                    <span>webcashcompany@gmail.com</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-400">
                    <Phone size={16} />
                    <span>+55 (11) 95843-1653</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-400">
                    <Phone size={16} />
                    <span>+55 (11) 92202-5491</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-400">
                    <MapPin size={16} />
                    <span>São Paulo, Brasil</span>
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex space-x-4 pt-4">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#028f00] transition-colors"
                      aria-label={social.label}
                    >
                      <social.icon size={20} />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Footer Links (com lógica de Smooth Scroll) */}
            {footerSections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <h3 className="text-lg font-semibold mb-4">{section.title}</h3>

                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <motion.a
                        // Se for ação (Modal), usa #. Caso contrário, usa o href
                        href={link.action ? "#" : link.href}
                        onClick={(e) => {
                          if (link.action) {
                            e.preventDefault();
                            link.action(); // Abre o modal
                          } else if (link.href.startsWith("#")) {
                            // Lógica de Smooth Scroll para links de âncora
                            e.preventDefault();
                            const targetElement = document.querySelector(
                              link.href
                            );
                            if (targetElement) {
                              // Adicionado offset de 60px para cabeçalhos fixos (pode ser ajustado)
                              const offset = 60;
                              window.scrollTo({
                                top: targetElement.offsetTop - offset,
                                behavior: "smooth",
                              });
                            }
                          }
                        }}
                        whileHover={{ x: 4 }}
                        className="text-gray-400 hover:text-[#02d900] transition-colors cursor-pointer"
                      >
                        {link.name}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Footer (Links de Modal Adicionados) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="py-6 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0"
        >
          <div className="flex items-center space-x-2 text-gray-400">
            <span>WebCashCompany©</span>
          </div>

          <div className="flex items-center space-x-6 text-sm text-gray-400">
            {/* Política de Privacidade (agora abre o Modal) */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                openModal(
                  "Política de Privacidade",
                  PoliticaDePrivacidadeContent
                );
              }}
              className="hover:text-[#02d900] transition-colors cursor-pointer"
            >
              Política de Privacidade
            </a>

            {/* Termos de Serviço (agora abre o Modal) */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                openModal(
                  "Termos de Uso e Licença de Software",
                  TermosDeUsoContent
                );
              }}
              className="hover:text-[#02d900] transition-colors cursor-pointer"
            >
              Termos de Serviço
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
