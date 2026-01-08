
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { 
  Utensils, 
  ChefHat, 
  MapPin, 
  Phone, 
  Send, 
  MessageCircle, 
  Menu as MenuIcon, 
  X,
  Instagram,
  Facebook,
  Clock
} from 'lucide-react';
import { MENU_DATA } from './constants';
import { ChatMessage } from './types';

// Animation wrapper for smooth transitions
const FadeIn = ({ children, delay = "", className = "" }: { children?: React.ReactNode, delay?: string, className?: string }) => (
  <div className={`animate-fade-in-up ${delay} ${className}`}>
    {children}
  </div>
);

const Nav = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <FadeIn className="flex items-center space-x-3 space-x-reverse">
          <div className="bg-[#7d1e1e] p-2.5 rounded-xl rotate-3 shadow-lg group-hover:rotate-0 transition-transform">
            <Utensils className="text-white w-6 h-6" />
          </div>
          <span className="font-amiri text-2xl md:text-3xl font-bold text-[#7d1e1e] tracking-tight">فلافل الربيع</span>
        </FadeIn>
        
        <div className="hidden md:flex items-center space-x-10 space-x-reverse text-lg font-medium">
          {['الرئيسية', 'قائمة الطعام', 'من نحن', 'اتصل بنا'].map((item, i) => (
            <FadeIn key={item} delay={`delay-${(i + 1) * 100}`}>
              <a href={`#${['hero', 'menu', 'about', 'contact'][i]}`} className="text-[#5d4037] hover:text-[#7d1e1e] transition-colors duration-300 relative group">
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#7d1e1e] transition-all duration-300 group-hover:w-full"></span>
              </a>
            </FadeIn>
          ))}
          <FadeIn delay="delay-500">
            <a href="#contact" className="bg-[#7d1e1e] text-white px-8 py-2.5 rounded-full hover:bg-[#5d4037] hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0">
              اطلب الآن
            </a>
          </FadeIn>
        </div>

        <button className="md:hidden text-[#5d4037]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={32} /> : <MenuIcon size={32} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-white z-[60] transform transition-transform duration-500 flex flex-col items-center justify-center space-y-8 text-2xl font-bold ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <button className="absolute top-6 left-6" onClick={() => setIsMenuOpen(false)}><X size={40} /></button>
        <a href="#hero" onClick={() => setIsMenuOpen(false)} className="hover:text-[#7d1e1e]">الرئيسية</a>
        <a href="#menu" onClick={() => setIsMenuOpen(false)} className="hover:text-[#7d1e1e]">قائمة الطعام</a>
        <a href="#about" onClick={() => setIsMenuOpen(false)} className="hover:text-[#7d1e1e]">من نحن</a>
        <a href="#contact" onClick={() => setIsMenuOpen(false)} className="bg-[#7d1e1e] text-white px-10 py-3 rounded-full">اطلب الآن</a>
      </div>
    </nav>
  );
};

const Hero = () => (
  <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden bg-[#fdf6e3]">
    <div className="absolute inset-0">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#fdf6e3]/40 to-[#fdf6e3] z-10"></div>
      <img 
        src="https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&q=80&w=1920" 
        alt="Delicious Egyptian Food" 
        loading="lazy"
        className="w-full h-full object-cover scale-105 animate-[pulse_10s_infinite]" 
      />
    </div>
    
    <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
      <FadeIn delay="delay-100">
        <span className="inline-block px-4 py-1.5 bg-[#e69b00]/10 text-[#e69b00] rounded-full text-sm font-bold tracking-widest uppercase mb-6 border border-[#e69b00]/20">
          مرحباً بكم في فلافل الربيع
        </span>
      </FadeIn>
      <FadeIn delay="delay-200">
        <h1 className="font-amiri text-6xl md:text-9xl font-bold mb-8 text-[#7d1e1e] leading-[1.1]">
          المذاق المصري <br className="hidden md:block" /> في قلب الإمارات
        </h1>
      </FadeIn>
      <FadeIn delay="delay-300">
        <p className="text-xl md:text-2xl mb-12 text-[#5d4037] max-w-2xl mx-auto font-light leading-relaxed">
          نقدم لكم تجربة طعام فريدة تجمع بين دفء الأصالة المصرية وجودة المكونات الطازجة. كل ساندوتش يحكي قصة حب!
        </p>
      </FadeIn>
      <FadeIn delay="delay-500">
        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <a href="#menu" className="bg-[#7d1e1e] text-white px-12 py-5 rounded-full text-xl font-bold shadow-2xl shadow-[#7d1e1e]/30 hover:shadow-[#7d1e1e]/50 hover:-translate-y-1 transition-all duration-300">
            اكتشف القائمة
          </a>
          <a href="#contact" className="backdrop-blur-sm border-2 border-[#7d1e1e] text-[#7d1e1e] px-12 py-5 rounded-full text-xl font-bold hover:bg-[#7d1e1e] hover:text-white transition-all duration-300">
            تواصل معنا
          </a>
        </div>
      </FadeIn>
    </div>

    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce">
      <div className="w-6 h-10 border-2 border-[#7d1e1e]/30 rounded-full flex justify-center p-1">
        <div className="w-1.5 h-3 bg-[#7d1e1e] rounded-full"></div>
      </div>
    </div>
  </section>
);

const MenuSectionComp = ({ section }: { section: (typeof MENU_DATA)[0] }) => (
  <div className="mb-20">
    <div className="flex flex-col items-center mb-12">
      <div className="bg-[#e69b00]/10 p-4 rounded-2xl mb-4">
        <ChefHat className="text-[#e69b00] w-10 h-10" />
      </div>
      <h3 className="text-4xl md:text-5xl font-amiri font-bold text-[#7d1e1e] relative text-center">
        {section.title}
        <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-12 h-1 bg-[#e69b00] rounded-full"></span>
      </h3>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {section.items.map((item, idx) => (
        <div key={idx} className="bg-white p-6 rounded-3xl shadow-sm border border-[#f3e5ab]/50 hover:shadow-xl hover:border-[#e69b00]/30 transition-all duration-500 group">
          <div className="flex justify-between items-start gap-4">
            <div className="flex-1 text-right">
              <h4 className="text-xl font-bold text-[#5d4037] mb-1 group-hover:text-[#7d1e1e] transition-colors">{item.name}</h4>
              <p className="text-sm text-gray-400 font-light">طازج وساخن</p>
            </div>
            <div className="text-left">
              <div className="bg-[#fdf6e3] px-4 py-2 rounded-2xl text-base font-bold text-[#7d1e1e] border border-[#f3e5ab] whitespace-nowrap">
                {item.price}
              </div>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-dashed border-gray-100 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="text-xs font-bold text-[#e69b00] uppercase tracking-widest">المذاق الأصلي</span>
            <Utensils size={16} className="text-gray-200" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const WhatsAppFloatingButton = () => {
  const phoneNumber = '971523585513';
  const whatsappUrl = `https://wa.me/${phoneNumber}`;

  return (
    <div className="fixed bottom-8 right-8 z-[100] group">
      <div className="absolute -inset-2 bg-[#25D366] rounded-full blur-xl opacity-20 group-hover:opacity-40 animate-pulse transition-opacity duration-500"></div>
      <button 
        onClick={() => window.open(whatsappUrl, '_blank')}
        className="relative bg-[#25D366] text-white p-4 md:p-5 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center border-4 border-white overflow-hidden group"
        aria-label="اطلب عبر واتساب"
      >
        <svg 
          viewBox="0 0 24 24" 
          width="32" 
          height="32" 
          stroke="currentColor" 
          strokeWidth="0" 
          fill="currentColor" 
          className="w-8 h-8 md:w-9 md:h-9"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
        <span className="absolute -left-36 bg-[#25D366] text-white py-2 px-4 rounded-full text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none hidden md:block whitespace-nowrap shadow-xl">
          اطلب عبر واتساب
        </span>
      </button>
    </div>
  );
};

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "أهلاً بك! أنا مساعدك الذكي في فلافل الربيع. اطلب مني أي نصيحة بخصوص القائمة أو الوجبات!" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are the AI Concierge for "Spring Falafel Cafeteria". 
        Our menu: ${JSON.stringify(MENU_DATA)}.
        Phones: 0523585513, 0563064902.
        Tone: Extremely polite, traditional Egyptian hospitality vibes but in modern Arabic. 
        Promote the falafel and koshary especially.
        User query: ${userMsg}`,
        config: {
          systemInstruction: "You are 'Chef Spring', a legendary Egyptian chef. Use words like 'يا فندم', 'نورتنا', 'بالهنا والشفا'. Only recommend items from our menu."
        }
      });

      setMessages(prev => [...prev, { role: 'model', text: response.text || "عذراً يا فندم، الشيف مشغول قليلاً. ممكن تعيد سؤالك؟" }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "نعتذر منك، حصل خطأ بسيط في المطبخ الذكي." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 left-8 z-[100]">
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-[#7d1e1e] text-white p-5 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 flex items-center gap-3 border-4 border-white"
        >
          <MessageCircle className="w-8 h-8" />
          <span className="hidden md:block font-bold">اسأل الشيف</span>
        </button>
      )}

      {isOpen && (
        <div className="bg-white w-[360px] md:w-[420px] h-[550px] rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden border border-[#f3e5ab] animate-fade-in-up">
          <div className="bg-[#7d1e1e] p-6 text-white flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-xl">
                <ChefHat size={24} />
              </div>
              <div className="text-right">
                <span className="block font-bold text-lg">الشيف ربيع</span>
                <span className="text-xs text-white/70">متصل الآن</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-full transition-colors">
              <X size={24} />
            </button>
          </div>
          
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#fdf6e3]/30 text-right">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-[85%] p-4 rounded-3xl text-sm leading-relaxed ${m.role === 'user' ? 'bg-[#7d1e1e] text-white rounded-br-none shadow-lg shadow-[#7d1e1e]/20' : 'bg-white text-[#5d4037] rounded-bl-none shadow-sm border border-[#f3e5ab]/50'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-end">
                <div className="bg-white p-3 rounded-2xl flex gap-1 items-center">
                  <div className="w-1.5 h-1.5 bg-[#7d1e1e] rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-[#7d1e1e] rounded-full animate-bounce delay-100"></div>
                  <div className="w-1.5 h-1.5 bg-[#7d1e1e] rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-6 border-t bg-white flex gap-3">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="بتحب تاكل إيه اليوم؟"
              className="flex-1 bg-gray-50 rounded-2xl px-5 py-3 outline-none focus:ring-2 ring-[#7d1e1e]/10 transition-all border border-gray-100 text-right"
            />
            <button 
              onClick={handleSend}
              className="bg-[#7d1e1e] text-white p-3.5 rounded-2xl hover:bg-[#5d4037] shadow-lg shadow-[#7d1e1e]/20"
            >
              <Send size={22} className="rotate-180" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const About = () => {
  const [imgSrc, setImgSrc] = useState("Meals.png");

  return (
    <section id="about" className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative group order-2 lg:order-1">
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#e69b00] to-[#7d1e1e] rounded-[3rem] blur-2xl opacity-10 group-hover:opacity-20 transition duration-1000"></div>
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl bg-[#fdf6e3]">
              <img 
                src={imgSrc} 
                onError={() => setImgSrc("https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&q=80&w=800")}
                alt="Meals at Spring Falafel" 
                loading="lazy"
                className="w-full h-auto min-h-[400px] object-cover transform group-hover:scale-110 transition duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#5d4037]/60 to-transparent"></div>
              <div className="absolute bottom-10 right-10 left-10 text-white text-right">
                <div className="flex items-center justify-end gap-4 mb-2">
                  <span className="text-sm font-bold uppercase tracking-widest">مفتوح يومياً</span>
                  <Clock className="w-5 h-5" />
                </div>
                <p className="text-2xl font-amiri font-bold">من 7 صباحاً وحتى منتصف الليل</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-10 text-right order-1 lg:order-2">
            <div className="inline-block px-4 py-1.5 bg-[#7d1e1e]/5 text-[#7d1e1e] rounded-full text-sm font-bold tracking-widest uppercase">
              قصتنا
            </div>
            <h2 className="text-5xl md:text-6xl font-amiri font-bold text-[#7d1e1e] leading-tight">
              نحمل مصر في قلوبنا <br /> ونقدمها في أطباقنا
            </h2>
            <p className="text-xl text-[#5d4037]/80 leading-relaxed font-light">
              بدأت رحلة فلافل الربيع برغبة بسيطة: تقديم طعم "البيت" لكل مغترب في الإمارات، ومشاركة كنوز المطبخ المصري مع العالم. نستخدم سر الخلطة التقليدية، ونخبز العيش البلدي طازجاً كل ساعة.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="p-6 bg-[#fdf6e3] rounded-3xl border border-[#f3e5ab]">
                <span className="block text-4xl font-bold text-[#7d1e1e] mb-2 font-amiri">١٠٠٪</span>
                <span className="text-sm text-[#5d4037] font-medium uppercase tracking-wider">مكونات طبيعية</span>
              </div>
              <div className="p-6 bg-[#fdf6e3] rounded-3xl border border-[#f3e5ab]">
                <span className="block text-4xl font-bold text-[#7d1e1e] mb-2 font-amiri">طازج</span>
                <span className="text-sm text-[#5d4037] font-medium uppercase tracking-wider">تحضير يومي</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => (
  <section id="contact" className="py-32 bg-[#fdf6e3]">
    <div className="max-w-7xl mx-auto px-6">
      <div className="bg-[#7d1e1e] rounded-[3.5rem] p-10 md:p-24 text-white text-center relative overflow-hidden shadow-3xl shadow-[#7d1e1e]/40">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#e69b00]/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative z-10">
          <h2 className="text-5xl md:text-7xl font-amiri font-bold mb-10 leading-tight">طلبك على بُعد مكالمة</h2>
          <p className="text-xl md:text-2xl mb-16 opacity-80 max-w-2xl mx-auto font-light">استمتع بخدمة التوصيل السريع إلى منزلك أو مكتبك. طعم الربيع يصلك أينما كنت.</p>
          
          <div className="flex flex-col lg:flex-row gap-8 justify-center items-center">
            {[
              { label: 'رقم الهاتف المتحرك', phone: '0523585513' },
              { label: 'رقم الهاتف المتحرك', phone: '0563064902' }
            ].map((contact, i) => (
              <a 
                key={i} 
                href={`tel:${contact.phone}`} 
                className="group flex items-center gap-6 bg-white/10 p-8 rounded-[2rem] backdrop-blur-md w-full lg:w-auto hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2 border border-white/10"
              >
                <div className="bg-white p-4 rounded-2xl shadow-lg group-hover:rotate-12 transition-transform">
                  <Phone className="text-[#7d1e1e]" size={28} />
                </div>
                <div className="text-right">
                  <p className="text-xs uppercase tracking-[0.2em] opacity-60 mb-1">{contact.label}</p>
                  <p className="text-3xl font-bold tracking-wider">{contact.phone}</p>
                </div>
              </a>
            ))}
          </div>
          
          <div className="mt-20 flex flex-col items-center gap-6">
            <p className="text-lg opacity-70">أو زورونا في موقعنا</p>
            <div className="flex flex-col items-center gap-6 w-full max-w-4xl mx-auto">
              <div className="flex items-center gap-3 bg-white/10 px-6 py-3 rounded-full backdrop-blur-sm border border-white/5">
                <MapPin size={20} className="text-[#e69b00]" />
                <span className="font-medium">الذيد الشارقة ، الإمارات العربية المتحدة</span>
              </div>
              <div className="w-full rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white/10">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.604887316959!2d55.88272072383028!3d25.283873577655193!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ef5bf00680eca81%3A0xdabce5ff9f44c85c!2z2YPYp9mB2YrYqtmK2LHZitinINmB2YTYp9mB2YQg2KfZhNix2KjZiti5!5e0!3m2!1sar!2sae!4v1767868790016!5m2!1sar!2sae" 
                  width="100%" 
                  height="450" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="موقع فلافل الربيع"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-[#5d4037] text-white py-20">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-12 pb-16 border-b border-white/10">
        <div className="text-center md:text-right space-y-4">
          <h3 className="font-amiri text-4xl font-bold text-[#fdf6e3]">فلافل الربيع</h3>
          <p className="text-lg opacity-60 font-light max-w-xs">نحن هنا لنصنع يومك بوجبة مصرية أصيلة تملأ القلب بالسعادة.</p>
        </div>
        
        <div className="flex gap-4">
          {[Instagram, Facebook].map((Icon, i) => (
            <a key={i} href="#" className="bg-white/5 p-5 rounded-3xl hover:bg-[#7d1e1e] transition-all duration-500 hover:-translate-y-2 border border-white/5">
              <Icon size={24} />
            </a>
          ))}
        </div>
      </div>
      
      <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-white/40">
        <p>© ٢٠٢٤ كافيتريا فلافل الربيع. جميع الحقوق محفوظة.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
          <a href="#" className="hover:text-white transition-colors">الشروط والأحكام</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-[#7d1e1e] selection:text-white overflow-x-hidden">
      <Nav />
      
      <main>
        <Hero />
        
        <section id="menu" className="py-32 bg-[#fdf6e3] relative">
          <div className="absolute top-0 right-0 w-full h-24 bg-gradient-to-b from-[#fdf6e3] to-transparent"></div>
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-24 space-y-4">
              <FadeIn>
                <span className="text-[#e69b00] font-bold tracking-[0.3em] uppercase text-sm">تذوق الفن</span>
              </FadeIn>
              <FadeIn delay="delay-100">
                <h2 className="text-6xl md:text-7xl font-amiri font-bold text-[#7d1e1e]">قائمة الطعام</h2>
              </FadeIn>
              <FadeIn delay="delay-200">
                <div className="w-16 h-1 bg-[#e69b00] mx-auto rounded-full"></div>
              </FadeIn>
            </div>
            
            {MENU_DATA.map((section, idx) => (
              <MenuSectionComp key={idx} section={section} />
            ))}
          </div>
        </section>

        <About />
        <Contact />
      </main>

      <Footer />
      <ChatBot />
      <WhatsAppFloatingButton />
    </div>
  );
}
