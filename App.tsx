
import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Wine, ArrowRight, Instagram, Facebook, Mail, CheckCircle, MessageCircle, Send, Sparkles, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { IMAGES, PACKAGES, INTRO_CONTENT, CONTACT_NUMBER } from './constants';
import { PackageData } from './types';

// --- Decorative Components (African Symbols) ---

const TribalDiamondPattern = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    {/* Geometric Diamond Motif (Ndebele inspired style) */}
    <path d="M50 0L100 50L50 100L0 50L50 0ZM50 15L85 50L50 85L15 50L50 15Z" opacity="0.5"/>
    <path d="M50 25L75 50L50 75L25 50L50 25Z" />
  </svg>
);

const TribalBorder = () => (
  <div className="w-full h-4 overflow-hidden flex opacity-20 text-safari-gold">
     {/* Repeated pattern strip */}
     {[...Array(20)].map((_, i) => (
       <svg key={i} viewBox="0 0 40 10" className="w-20 h-full shrink-0" fill="currentColor">
         <path d="M0 10 L20 0 L40 10 Z" />
       </svg>
     ))}
  </div>
);

// --- Gemini AI Chat Component ---

interface Message {
  role: 'user' | 'model';
  text: string;
}

const GeminiChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Olá! Sou o Concierge Virtual da Ual Viagens. Como posso ajudar a planejar sua experiência na África do Sul hoje?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chatSession, setChatSession] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize Chat Session
  useEffect(() => {
    const initChat = async () => {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        // Construct system instruction with context about the packages
        const systemInstruction = `
          Você é um especialista em viagens de luxo e Concierge da agência "Ual Viagens", representando o produto "Essência da África".
          
          Seu tom deve ser: Elegante, sofisticado, acolhedor e prestativo. Fale sempre em Português do Brasil.
          
          Você deve vender e tirar dúvidas sobre nossos 3 pacotes exclusivos para a África do Sul:
          1. "Entusiasta da Arte e Arquitetura": Focado em hotéis design, curadoria artística e cultura urbana.
          2. "Focados em Bem-Estar": Focado em SPAs premiados, yoga e relaxamento.
          3. "Aventureiros": Focado em Safaris Big 5 no Kruger, safaris a pé e sleep out.
          
          Também temos experiências de Gastronomia e Vinhos (Vinícolas do Cabo).
          
          Informações importantes:
          - A agência se chama Ual Viagens.
          - O WhatsApp para reservas é: 11 918828355.
          - O e-mail é: atendimento@ualviagens.com.br.
          
          Se o cliente demonstrar interesse real em reservar ou pedir valores, direcione-o gentilmente para clicar no botão "RESERVAR" do site ou chamar no WhatsApp.
          Responda de forma concisa, não escreva textos muito longos.
        `;

        const chat = ai.chats.create({
          model: 'gemini-2.5-flash',
          config: {
            systemInstruction: systemInstruction,
          }
        });
        setChatSession(chat);
      } catch (error) {
        console.error("Error initializing AI:", error);
      }
    };

    initChat();
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !chatSession) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const result = await chatSession.sendMessage({ message: userMessage });
      const responseText = result.text;
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Desculpe, tive um momento de instabilidade. Poderia repetir, por favor?" }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className="fixed bottom-6 right-6 z-[80] font-sans">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-[350px] md:w-[400px] h-[500px] bg-white rounded-lg shadow-2xl flex flex-col overflow-hidden border border-gray-100 animate-fade-in-up">
          {/* Header */}
          <div className="bg-safari-dark p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-safari-gold flex items-center justify-center">
                <Sparkles size={16} className="text-white" />
              </div>
              <div>
                <h3 className="font-serif font-bold tracking-wide text-sm">Concierge Ual</h3>
                <p className="text-[10px] text-gray-300 uppercase tracking-widest">Especialista IA</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 custom-scrollbar">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div 
                  className={`max-w-[80%] p-3 text-sm rounded-lg leading-relaxed shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-safari-gold text-white rounded-tr-none' 
                      : 'bg-white text-gray-700 border border-gray-100 rounded-tl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-lg rounded-tl-none border border-gray-100 shadow-sm flex items-center gap-2">
                  <Loader2 size={16} className="animate-spin text-safari-gold" />
                  <span className="text-xs text-gray-400">Digitando...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-gray-100">
            <div className="flex items-center gap-2 bg-gray-50 rounded-full px-4 py-2 border border-gray-200 focus-within:border-safari-gold focus-within:ring-1 focus-within:ring-safari-gold transition-all">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Digite sua dúvida..."
                className="flex-1 bg-transparent text-sm focus:outline-none text-gray-700 placeholder-gray-400"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="text-safari-gold hover:text-safari-dark disabled:opacity-50 transition-colors"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-safari-dark hover:bg-safari-gold text-white shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 group"
      >
        {isOpen ? (
          <X size={24} />
        ) : (
          <MessageCircle size={24} className="group-hover:animate-pulse" />
        )}
      </button>
    </div>
  );
};

// --- Sub-components ---

// 0. Reservation Form Modal
interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialInterest?: string;
}

const ReservationFormModal = ({ isOpen, onClose, initialInterest = 'Personalizado' }: ReservationModalProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    travelDate: '',
    travelers: '',
    interest: initialInterest,
    message: ''
  });

  // Update interest if prop changes
  useEffect(() => {
    if (isOpen) {
      setFormData(prev => ({ ...prev, interest: initialInterest || 'Personalizado' }));
    }
  }, [initialInterest, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct WhatsApp Message
    const text = `*SOLICITAÇÃO DE RESERVA - ESSÊNCIA DA ÁFRICA*\n\n` +
      `*Nome:* ${formData.name}\n` +
      `*Email:* ${formData.email}\n` +
      `*Telefone:* ${formData.phone}\n` +
      `*Data Prevista:* ${formData.travelDate || 'A definir'}\n` +
      `*Viajantes:* ${formData.travelers}\n` +
      `*Pacote de Interesse:* ${formData.interest}\n` +
      `*Mensagem:* ${formData.message}\n\n` +
      `_Gostaria de receber informações sobre disponibilidade e valores._`;

    const whatsappUrl = `https://wa.me/${CONTACT_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-safari-dark/90 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      
      {/* Modal Container */}
      <div className="relative bg-white w-full max-w-5xl shadow-2xl animate-fade-in-up flex overflow-hidden rounded-sm max-h-[95vh]">
        
        {/* Left Column: Image & Inspiration (Hidden on Mobile) */}
        <div className="hidden md:flex w-2/5 relative flex-col justify-end p-10 text-white">
          <div 
            className="absolute inset-0 bg-cover bg-center z-0"
            style={{ backgroundImage: `url('${IMAGES.ADVENTURE}')` }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10"></div>
          
          {/* Decorative Pattern Overlay on Image */}
          <div className="absolute inset-0 opacity-10 z-10" style={{ backgroundImage: 'radial-gradient(circle, #D4AF37 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

          <div className="relative z-20">
            <div className="w-12 h-1 bg-safari-gold mb-6"></div>
            <p className="font-serif text-2xl italic leading-relaxed text-gray-200">
              "A única pessoa que eu invejo é aquela que ainda não foi à África — pois ela tem tanto a descobrir."
            </p>
            <p className="text-safari-gold text-xs font-bold tracking-widest mt-4 uppercase">
              Richard Mullin
            </p>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="w-full md:w-3/5 flex flex-col relative bg-white overflow-hidden">
          
          {/* African Symbol Watermark Background */}
          <div className="absolute -bottom-20 -right-20 text-safari-gold opacity-5 pointer-events-none">
             <TribalDiamondPattern className="w-96 h-96" />
          </div>

          {/* Close Button */}
          <button 
            onClick={onClose} 
            className="absolute top-6 right-6 text-gray-400 hover:text-safari-dark transition-colors z-30"
          >
            <X size={24} />
          </button>

          {/* Form Header */}
          <div className="pt-10 px-10 pb-2 shrink-0 relative z-10">
             <span className="text-safari-gold font-bold tracking-[0.2em] text-[10px] uppercase">Planeje sua viagem</span>
             <h3 className="font-serif text-3xl text-safari-dark mt-2">Comece sua Jornada</h3>
          </div>
          
          {/* Scrollable Form Area */}
          <div className="overflow-y-auto px-10 pb-10 pt-4 custom-scrollbar relative z-10">
            <form onSubmit={handleSubmit} className="space-y-8 mt-4">
              
              <div className="space-y-6">
                
                {/* Nome */}
                <div className="relative">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">
                    Nome Completo
                  </label>
                  <input 
                    required
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="block w-full py-2 px-0 text-gray-900 bg-transparent border-0 border-b border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-safari-gold transition-colors placeholder-gray-300"
                    placeholder="Ex: Ana Silva"
                  />
                </div>

                {/* Grid: Phone / Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">
                      Whatsapp / Celular
                    </label>
                    <input 
                      required
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="block w-full py-2 px-0 text-gray-900 bg-transparent border-0 border-b border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-safari-gold transition-colors placeholder-gray-300"
                      placeholder="(00) 00000-0000"
                    />
                  </div>
                  <div className="relative">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">
                      E-mail
                    </label>
                    <input 
                      required
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="block w-full py-2 px-0 text-gray-900 bg-transparent border-0 border-b border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-safari-gold transition-colors placeholder-gray-300"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                {/* Grid: Date / Travelers */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="relative">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">
                      Data Prevista
                    </label>
                    <input 
                      type="date" 
                      name="travelDate"
                      value={formData.travelDate}
                      onChange={handleChange}
                      className="block w-full py-2 px-0 text-gray-600 bg-transparent border-0 border-b border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-safari-gold transition-colors"
                    />
                  </div>
                   <div className="relative">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">
                      Nº de Viajantes
                    </label>
                    <input 
                      type="number" 
                      name="travelers"
                      min="1"
                      value={formData.travelers}
                      onChange={handleChange}
                      className="block w-full py-2 px-0 text-gray-900 bg-transparent border-0 border-b border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-safari-gold transition-colors placeholder-gray-300"
                      placeholder="Qtd. de pessoas"
                    />
                  </div>
                </div>

                {/* Interest Select */}
                <div className="relative">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">
                    Interesse Principal
                  </label>
                  <select 
                    name="interest"
                    value={formData.interest}
                    onChange={handleChange}
                    className="block w-full py-2 px-0 text-gray-900 bg-transparent border-0 border-b border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-safari-gold transition-colors cursor-pointer"
                  >
                    <option value="Personalizado">Quero um Roteiro Personalizado</option>
                    {PACKAGES.map(pkg => (
                      <option key={pkg.id} value={pkg.title}>{pkg.title}</option>
                    ))}
                    <option value="Gastronomia e Vinhos">Gastronomia e Vinhos</option>
                  </select>
                </div>

                {/* Message Textarea */}
                <div className="relative">
                   <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">
                      Detalhes Adicionais
                   </label>
                   <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={3}
                      className="block w-full py-2 px-0 text-gray-900 bg-transparent border-0 border-b border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-safari-gold transition-colors resize-none placeholder-gray-300"
                      placeholder="Conte-nos mais sobre seus sonhos para essa viagem..."
                   ></textarea>
                </div>
              </div>

              <div className="pt-4">
                <button 
                  type="submit"
                  className="w-full bg-safari-dark text-white py-4 font-bold tracking-widest text-xs hover:bg-safari-gold transition-all duration-500 shadow-xl flex justify-center items-center gap-3 group"
                >
                  SOLICITAR DISPONIBILIDADE
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
                
                <p className="text-[10px] text-gray-400 text-center mt-4">
                  Seus dados estão seguros. Responderemos em até 24 horas via WhatsApp.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

// 0.1 Privacy Policy Modal
const PrivacyPolicyModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-safari-dark/90 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white w-full max-w-2xl max-h-[80vh] overflow-hidden rounded-sm shadow-2xl flex flex-col animate-fade-in-up">
        <div className="p-8 border-b border-gray-100 flex justify-between items-center">
          <div>
             <span className="text-safari-gold font-bold tracking-[0.2em] text-[10px] uppercase">Legal</span>
             <h3 className="font-serif text-2xl text-safari-dark mt-1">Política de Privacidade</h3>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-safari-dark transition-colors">
            <X size={24} />
          </button>
        </div>
        <div className="p-8 overflow-y-auto custom-scrollbar text-sm text-gray-600 leading-relaxed space-y-4">
          <p><strong>Última atualização: Outubro de 2025</strong></p>
          <p>A <strong>Ual Viagens</strong> ("nós", "nosso") está comprometida em proteger a sua privacidade. Esta Política de Privacidade explica como coletamos, usamos e compartilhamos suas informações pessoais ao utilizar nossos serviços e website.</p>
          
          <h4 className="text-safari-dark font-bold mt-4">1. Informações que Coletamos</h4>
          <p>Podemos coletar as seguintes informações: Informações de contato (nome, e-mail, telefone), detalhes de viagem (datas, preferências, número de passageiros) e informações técnicas de navegação.</p>

          <h4 className="text-safari-dark font-bold mt-4">2. Como Usamos Suas Informações</h4>
          <p>Utilizamos seus dados para: Processar reservas e orçamentos, comunicar sobre sua viagem, enviar atualizações e ofertas relevantes (com seu consentimento) e melhorar nossos serviços.</p>

          <h4 className="text-safari-dark font-bold mt-4">3. Compartilhamento de Dados</h4>
          <p>Não vendemos seus dados. Compartilhamos apenas com parceiros essenciais para a realização da sua viagem (hotéis, operadoras de safári, companhias aéreas) e quando exigido por lei.</p>

          <h4 className="text-safari-dark font-bold mt-4">4. Segurança</h4>
          <p>Implementamos medidas técnicas e organizacionais para proteger seus dados contra acesso não autorizado ou perda.</p>

          <h4 className="text-safari-dark font-bold mt-4">5. Seus Direitos</h4>
          <p>Você tem o direito de acessar, corrigir ou solicitar a exclusão de seus dados pessoais a qualquer momento. Entre em contato conosco através do e-mail contato@ualviagens.com.</p>
        </div>
        <div className="p-6 border-t border-gray-100 bg-gray-50 text-center">
           <button onClick={onClose} className="text-xs font-bold tracking-widest text-safari-dark hover:text-safari-gold uppercase">Fechar</button>
        </div>
      </div>
    </div>
  );
};

// 0.2 Terms of Use Modal
const TermsOfUseModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-safari-dark/90 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white w-full max-w-2xl max-h-[80vh] overflow-hidden rounded-sm shadow-2xl flex flex-col animate-fade-in-up">
        <div className="p-8 border-b border-gray-100 flex justify-between items-center">
           <div>
             <span className="text-safari-gold font-bold tracking-[0.2em] text-[10px] uppercase">Legal</span>
             <h3 className="font-serif text-2xl text-safari-dark mt-1">Termos de Uso</h3>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-safari-dark transition-colors">
            <X size={24} />
          </button>
        </div>
        <div className="p-8 overflow-y-auto custom-scrollbar text-sm text-gray-600 leading-relaxed space-y-4">
          <p><strong>Bem-vindo à Ual Viagens.</strong> Ao acessar nosso site e contratar nossos serviços, você concorda com os seguintes termos e condições:</p>
          
          <h4 className="text-safari-dark font-bold mt-4">1. Serviços Oferecidos</h4>
          <p>A Ual Viagens atua como intermediária entre o cliente e os prestadores de serviços turísticos (hotéis, companhias aéreas, receptivos locais na África do Sul).</p>

          <h4 className="text-safari-dark font-bold mt-4">2. Reservas e Pagamentos</h4>
          <p>As reservas estão sujeitas à disponibilidade. Os preços podem sofrer alterações sem aviso prévio até a confirmação do pagamento. Condições específicas de pagamento serão detalhadas no contrato de prestação de serviços.</p>

          <h4 className="text-safari-dark font-bold mt-4">3. Cancelamentos e Reembolsos</h4>
          <p>As políticas de cancelamento variam de acordo com cada fornecedor (hotéis/cias aéreas). Recomendamos fortemente a contratação de seguro viagem com cobertura para cancelamento.</p>

          <h4 className="text-safari-dark font-bold mt-4">4. Documentação</h4>
          <p>É de responsabilidade exclusiva do passageiro possuir a documentação necessária para a viagem (Passaporte válido, Certificado Internacional de Vacinação contra Febre Amarela, Vistos, etc).</p>

          <h4 className="text-safari-dark font-bold mt-4">5. Limitação de Responsabilidade</h4>
          <p>A Ual Viagens não se responsabiliza por eventos de força maior, como fenômenos naturais, greves ou instabilidades políticas que possam afetar a viagem.</p>
        </div>
        <div className="p-6 border-t border-gray-100 bg-gray-50 text-center">
           <button onClick={onClose} className="text-xs font-bold tracking-widest text-safari-dark hover:text-safari-gold uppercase">Li e Concordo</button>
        </div>
      </div>
    </div>
  );
};


// 1. Navigation
const Navbar = ({ onOpenReservation }: { onOpenReservation: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Map menu items to specific section IDs
  const navLinks = [
    { label: 'Experiências', target: 'pacotes' }, // Maps to packages section as it contains the experiences
    { label: 'Gastronomia', target: 'gastronomia' },
    { label: 'Pacotes', target: 'pacotes' },
    { label: 'Contato', target: 'contato' }
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a 
          href="#home" 
          onClick={(e) => handleNavClick(e, 'home')}
          className={`text-2xl font-serif font-bold tracking-widest cursor-pointer ${scrolled ? 'text-safari-dark' : 'text-white'}`}
        >
          AFRICA<span className="text-safari-gold">.</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center">
          {navLinks.map((item) => (
            <a 
              key={item.label} 
              href={`#${item.target}`} 
              onClick={(e) => handleNavClick(e, item.target)}
              className={`text-xs font-bold tracking-widest hover:text-safari-gold transition-colors ${scrolled ? 'text-safari-dark' : 'text-white'}`}
            >
              {item.label.toUpperCase()}
            </a>
          ))}
          <button 
            onClick={onOpenReservation}
            className="px-8 py-3 bg-safari-gold text-white font-bold text-xs tracking-widest hover:bg-white hover:text-safari-gold hover:shadow-lg transition-all duration-300"
          >
            RESERVAR
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className={scrolled ? 'text-safari-dark' : 'text-white'} /> : <Menu className={scrolled ? 'text-safari-dark' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white absolute w-full shadow-xl">
          <div className="flex flex-col px-6 py-4 space-y-4">
             {navLinks.map((item) => (
              <a 
                key={item.label} 
                href={`#${item.target}`}
                onClick={(e) => handleNavClick(e, item.target)}
                className="text-safari-dark font-semibold text-xs tracking-widest hover:text-safari-gold"
              >
                {item.label.toUpperCase()}
              </a>
            ))}
            <button 
              onClick={() => {
                setIsOpen(false);
                onOpenReservation();
              }}
              className="text-left text-safari-gold font-bold text-xs tracking-widest py-2"
            >
              RESERVAR AGORA
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

// 2. Hero Section
const Hero = () => {
  const handleExploreClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('pacotes');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 transform scale-105 animate-slow-zoom"
        style={{ backgroundImage: `url('${IMAGES.HERO}')` }}
      ></div>
      <div className="absolute inset-0 bg-black/40 z-10"></div>

      {/* Content */}
      <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
        <p className="text-safari-gold font-sans font-bold tracking-[0.3em] mb-4 text-xs md:text-sm animate-fade-in-up">
          DESCUBRA A ÁFRICA DO SUL
        </p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight mb-8 animate-fade-in-up delay-100">
          Onde a Aventura <br/> Encontra o Luxo
        </h1>
        <p className="font-sans text-lg md:text-xl font-light max-w-2xl mx-auto mb-10 text-gray-200 animate-fade-in-up delay-200">
          Uma jornada inesquecível através de paisagens selvagens, vinhos premiados e design sofisticado.
        </p>
        <div className="animate-fade-in-up delay-300">
          <a 
            href="#pacotes" 
            onClick={handleExploreClick}
            className="inline-block border border-white px-10 py-4 hover:bg-white hover:text-safari-dark transition-all duration-300 font-bold tracking-widest text-xs cursor-pointer"
          >
            EXPLORAR PACOTES
          </a>
        </div>
      </div>
    </div>
  );
};

// 3. Intro / Gastronomy Section
const IntroSection = ({ onOpenReservation }: { onOpenReservation: (interest: string) => void }) => {
  return (
    <section id="gastronomia" className="py-24 bg-white scroll-mt-20 relative overflow-hidden">
      {/* Background Watermark Symbol */}
      <div className="absolute top-0 right-0 transform translate-x-1/3 -translate-y-1/3 text-safari-gold opacity-5 z-0 pointer-events-none">
        <TribalDiamondPattern className="w-[800px] h-[800px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2 relative">
             <div className="absolute -top-4 -left-4 w-full h-full border-2 border-safari-gold/30 z-0"></div>
             <img 
              src={IMAGES.WINE} 
              alt="Vinhedos na África do Sul" 
              className="relative z-10 w-full h-[500px] object-cover shadow-2xl"
             />
          </div>
          <div className="md:w-1/2">
            <div className="flex items-center space-x-2 mb-4 text-safari-gold">
              <Wine size={24} />
              <span className="font-bold tracking-widest text-xs uppercase">Gastronomia & Vinhos</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-safari-dark mb-6 leading-tight">
              {INTRO_CONTENT.title}
            </h2>
            <div className="w-20 h-1 bg-safari-gold mb-8"></div>
            <p className="font-sans text-gray-600 text-lg leading-relaxed mb-8">
              {INTRO_CONTENT.text}
            </p>
            <button 
              onClick={() => onOpenReservation('Gastronomia e Vinhos')}
              className="group flex items-center text-safari-dark font-bold tracking-widest text-xs hover:text-safari-gold transition-colors"
            >
              SAIBA MAIS <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// 4. Packages Section (The Core Request)
const PackageCard = ({ data, onSelect }: { data: PackageData, onSelect: (packageName: string) => void }) => {
  return (
    <div className="group relative w-full h-[600px] overflow-hidden cursor-pointer">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{ backgroundImage: `url('${data.image}')` }}
      ></div>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"></div>

      {/* Content Container */}
      <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 text-white">
        {/* Title Section */}
        <div className="transform transition-transform duration-500 group-hover:-translate-y-4">
          <p className="text-safari-gold font-bold tracking-[0.2em] text-xs mb-2 uppercase">
            {data.subtitle}
          </p>
          <h3 className="font-serif text-3xl md:text-4xl font-medium leading-tight mb-4 text-center md:text-left">
            {data.title}
          </h3>
        </div>

        {/* Description & Details - Hidden initially, slide up on hover */}
        <div className="max-h-0 overflow-hidden group-hover:max-h-96 transition-all duration-700 ease-in-out opacity-0 group-hover:opacity-100">
           <p className="text-gray-200 text-sm leading-relaxed mb-6 border-l-2 border-safari-gold pl-4">
             {data.description}
           </p>
           
           <div className="mb-8">
             <ul className="grid grid-cols-2 gap-2">
               {data.details.map((detail, idx) => (
                 <li key={idx} className="flex items-center text-xs text-gray-300">
                   <CheckCircle size={12} className="text-safari-gold mr-2" />
                   {detail}
                 </li>
               ))}
             </ul>
           </div>

           <button 
            onClick={() => onSelect(data.title)}
            className="w-full md:w-auto inline-block text-center bg-white text-safari-dark px-8 py-3 font-bold tracking-widest text-xs hover:bg-safari-gold hover:text-white transition-colors duration-300"
           >
             PERSONALIZAR ESSE PACOTE
           </button>
        </div>
      </div>
    </div>
  );
};

const PackagesSection = ({ onSelectPackage }: { onSelectPackage: (name: string) => void }) => {
  return (
    <section id="pacotes" className="bg-safari-dark py-24 scroll-mt-20 relative">
      {/* Subtle Texture Overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #D4AF37 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-safari-gold font-sans font-bold tracking-[0.3em] text-xs uppercase">Nossas Experiências</span>
          <h2 className="font-serif text-4xl md:text-5xl text-white mt-4">Escolha Sua Jornada</h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 border-t border-b border-gray-800">
          {PACKAGES.map((pkg) => (
            <div key={pkg.id} className="lg:border-r border-gray-800 last:border-r-0">
               <PackageCard data={pkg} onSelect={onSelectPackage} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 5. Footer
const Footer = ({ onOpenPrivacy, onOpenTerms }: { onOpenPrivacy: () => void, onOpenTerms: () => void }) => {
  return (
    <footer id="contato" className="bg-white pt-20 pb-10 border-t border-gray-100 scroll-mt-20 relative overflow-hidden">
      {/* Top Tribal Border */}
      <div className="absolute top-0 left-0 w-full">
         <TribalBorder />
      </div>

      {/* Decorative Watermark */}
      <div className="absolute bottom-0 left-0 transform -translate-x-1/2 translate-y-1/2 text-safari-gold opacity-5 z-0 pointer-events-none">
         <TribalDiamondPattern className="w-[600px] h-[600px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-10 mb-16">
          <div className="text-center md:text-left">
            <div className="text-2xl font-serif font-bold tracking-widest text-safari-dark mb-2">
              UAL VIAGENS<span className="text-safari-gold">.</span>
            </div>
            <p className="text-xs font-bold tracking-widest text-gray-400 mb-6 uppercase">
              Essência da África
            </p>
            <p className="text-gray-500 max-w-xs leading-relaxed text-sm">
              Criando memórias inesquecíveis através de viagens personalizadas de luxo na África do Sul.
            </p>
          </div>

          <div className="flex gap-6">
             <a href="https://www.instagram.com/ualviagens" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-safari-gold hover:text-white transition-all">
               <Instagram size={20} />
             </a>
             <a href="https://www.facebook.com/people/Ual-Viagens/61583911408590/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-safari-gold hover:text-white transition-all">
               <Facebook size={20} />
             </a>
             <a href={`mailto:atendimento@ualviagens.com.br`} className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-safari-gold hover:text-white transition-all">
               <Mail size={20} />
             </a>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-400 font-bold tracking-widest uppercase">
          <p>&copy; {new Date().getFullYear()} UAL VIAGENS. TODOS OS DIREITOS RESERVADOS.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button onClick={onOpenPrivacy} className="hover:text-safari-dark uppercase">Política de Privacidade</button>
            <button onClick={onOpenTerms} className="hover:text-safari-dark uppercase">Termos de Uso</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---
const App = () => {
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [selectedInterest, setSelectedInterest] = useState('Personalizado');

  const handleOpenReservation = (interest: string = 'Personalizado') => {
    setSelectedInterest(interest);
    setIsReservationOpen(true);
  };

  return (
    <div className="font-sans text-safari-dark overflow-x-hidden bg-safari-sand/10">
      <Navbar onOpenReservation={() => handleOpenReservation()} />
      <Hero />
      <IntroSection onOpenReservation={handleOpenReservation} />
      <PackagesSection onSelectPackage={handleOpenReservation} />
      
      {/* Call to Action Strip - Falar com Especialista */}
      <section className="bg-safari-gold py-20 px-6 relative overflow-hidden">
        {/* Pattern Overlay on CTA */}
         <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
         
        <div className="container mx-auto text-center relative z-10">
          <h2 className="font-serif text-3xl md:text-5xl text-white mb-6">Pronto para a viagem dos seus sonhos?</h2>
          <p className="text-white/90 mb-10 max-w-2xl mx-auto text-lg font-light">
            Nossos especialistas estão prontos para desenhar o roteiro perfeito para você, cuidando de cada detalhe.
          </p>
          <a 
            href={`https://wa.me/${CONTACT_NUMBER}?text=Olá! Gostaria de falar com um especialista sobre uma viagem para a África.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-safari-gold px-12 py-4 font-bold tracking-widest text-xs hover:bg-safari-dark hover:text-white transition-all duration-300 shadow-xl"
          >
            FALAR COM ESPECIALISTA
          </a>
        </div>
      </section>

      <Footer 
        onOpenPrivacy={() => setIsPrivacyOpen(true)}
        onOpenTerms={() => setIsTermsOpen(true)}
      />
      
      <ReservationFormModal 
        isOpen={isReservationOpen} 
        onClose={() => setIsReservationOpen(false)} 
        initialInterest={selectedInterest}
      />

      <PrivacyPolicyModal 
        isOpen={isPrivacyOpen} 
        onClose={() => setIsPrivacyOpen(false)} 
      />

      <TermsOfUseModal 
        isOpen={isTermsOpen} 
        onClose={() => setIsTermsOpen(false)} 
      />

      <GeminiChat />
    </div>
  );
};

export default App;
