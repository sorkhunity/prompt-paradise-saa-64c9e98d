import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, Sparkles, Settings, X, Send, Bot, Cat, Palette, Smile, Heart, Zap, RefreshCw, Check, HelpCircle } from "lucide-react";

interface PixelCatConfig {
  bodyColor: string;
  eyeColor: string;
  accessory: string;
  catName: string;
  hat: string;
}

const DEFAULT_CONFIG: PixelCatConfig = {
  bodyColor: "#98ABEE",
  eyeColor: "#1D24CA",
  accessory: "bow",
  catName: "میائو بات",
  hat: "none"
};

const BODY_COLORS = [
  { name: "آبی روشن", value: "#98ABEE" },
  { name: "کرم شیری", value: "#F9E8C9" },
  { name: "بنفش ملو", value: "#3B2F70" },
  { name: "نارنجی پیکسلی", value: "#FF9F43" },
  { name: "صورتی نئونی", value: "#FF6B6B" },
];

const EYE_COLORS = [
  { name: "آبی تیره", value: "#1D24CA" },
  { name: "سبز ماتریکس", value: "#2ED573" },
  { name: "قرمز آتشین", value: "#EA2027" },
  { name: "مشکی", value: "#111111" },
];

const ACCESSORIES = [
  { id: "none", label: "بدون اکسسوری" },
  { id: "bow", label: "پاپیون شیک" },
  { id: "glasses", label: "عینک سایبرپانک" },
  { id: "scarf", label: "شال گردن" },
];

const HATS = [
  { id: "none", label: "بدون کلاه" },
  { id: "crown", label: "تاج پادشاهی" },
  { id: "cap", label: "کلاه کپ پیکسلی" },
  { id: "wizard", label: "کلاه جادوگر" },
];

export function PixelCatRobot() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"chat" | "customize">("chat");
  const [config, setConfig] = useState<PixelCatConfig>(() => {
    try {
      const saved = localStorage.getItem("pixel_cat_config");
      return saved ? JSON.parse(saved) : DEFAULT_CONFIG;
    } catch {
      return DEFAULT_CONFIG;
    }
  });

  const [messages, setMessages] = useState<Array<{ id: string; sender: "cat" | "user"; text: string; time: string }>>([
    {
      id: "m1",
      sender: "cat",
      text: "سلام! من گربه پیکسلی دستیار شما هستم. می‌تونید از من درباره پرامپت‌نویسی هوش مصنوعی بپرسید یا ظاهر منو از بخش تنظیمات دلخواه بسازید! 🐾",
      time: "همین الان"
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem("pixel_cat_config", JSON.stringify(config));
    } catch (e) {
      console.error(e);
    }
  }, [config]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [isOpen, messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isGenerating) return;

    const userText = inputValue.trim();
    setInputValue("");
    const newMsgId = Date.now().toString();
    const userMsg = {
      id: newMsgId,
      sender: "user" as const,
      text: userText,
      time: new Date().toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" })
    };

    setMessages(prev => [...prev, userMsg]);
    setIsGenerating(true);

    try {
      let replyText = "میو! برای ساخت این پرامپت پیشنهاد می‌کنم از کلمات کلیدی باکیفیت مثل cinematic lighting و ultra realistic استفاده کنی. توی بخش دوره‌ها کلی ترفند خفن داریم!";
      
      if (userText.includes("قیمت") || userText.includes("خرید") || userText.includes("پلن")) {
        replyText = "پلن حرفه‌ای وایرال با قیمت ۲۴۹,۰۰۰ تومان محبوب‌ترین انتخاب اعضاست که دسترسی کامل به تمامی ابزارها و دوره‌ها میده!";
      } else if (userText.includes("سلام") || userText.includes("درود")) {
        replyText = `سلام! من ${config.catName} هستم. امروز چطور می‌تونم در مسیر یادگیری هوش مصنوعی کمکت کنم؟`;
      } else if (userText.includes("عکس") || userText.includes("میدجرنی") || userText.includes("پرامپت")) {
        replyText = "برای ساخت عکس‌های خیره‌کننده، از بخش «مبدل جادویی پرامپت» بالای سایت استفاده کن و سبک دلخواهت رو انتخاب کن!";
      }

      // Simulate a smart AI touch with artificial delay
      await new Promise(r => setTimeout(r, 800));

      const catReply = {
        id: (Date.now() + 1).toString(),
        sender: "cat" as const,
        text: replyText,
        time: new Date().toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" })
      };
      setMessages(prev => [...prev, catReply]);
    } catch {
      setMessages(prev => [
        ...prev,
        {
          id: Date.now().toString(),
          sender: "cat",
          text: "میو... ارتباط با سرور گربه‌ای ما ضعیف شد! دوباره امتحان کن.",
          time: "الان"
        }
      ]);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 font-sans" dir="rtl">
      {/* Floating Pixel Cat Avatar Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-3 bg-[#1D24CA] hover:bg-[#201658] text-white p-3.5 sm:px-5 sm:py-3.5 rounded-2xl shadow-2xl border-2 border-[#98ABEE]/40 transition-all duration-300 hover:scale-105 hover:border-[#F9E8C9]"
          aria-label="باز کردن دستیار گربه پیکسلی"
        >
          <div className="relative w-10 h-10 rounded-xl bg-[#201658] border border-[#98ABEE]/50 flex items-center justify-center overflow-hidden shadow-inner">
            {/* Mini Pixel Cat Face SVG */}
            <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Ears */}
              <path d="M4 8L7 3L10 8H4Z" fill={config.bodyColor} />
              <path d="M14 8L17 3L20 8H14Z" fill={config.bodyColor} />
              {/* Head */}
              <rect x="3" y="7" width="18" height="14" rx="3" fill={config.bodyColor} />
              {/* Eyes */}
              <rect x="7" y="11" width="3" height="3" fill={config.eyeColor} />
              <rect x="14" y="11" width="3" height="3" fill={config.eyeColor} />
              {/* Nose & Whiskers */}
              <rect x="11" y="15" width="2" height="2" fill="#F9E8C9" />
            </svg>
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 border-2 border-[#1D24CA] rounded-full animate-pulse" />
          </div>

          <div className="hidden sm:flex flex-col text-right">
            <span className="text-xs font-bold text-[#F9E8C9] flex items-center gap-1">
              {config.catName}
              <Sparkles className="w-3 h-3 text-[#98ABEE]" />
            </span>
            <span className="text-[11px] text-[#98ABEE]">راهنما و ساخت گربه</span>
          </div>
        </button>
      )}

      {/* Main Drawer / Modal Widget */}
      {isOpen && (
        <div className="absolute bottom-0 left-0 w-[92vw] sm:w-[420px] h-[580px] max-h-[85dvh] bg-[#201658] border-2 border-[#98ABEE]/40 rounded-3xl shadow-2xl flex flex-col overflow-hidden backdrop-blur-xl animate-in fade-in slide-in-from-bottom-6 duration-300">
          
          {/* Header */}
          <div className="bg-[#1D24CA] px-5 py-4 flex items-center justify-between border-b border-[#98ABEE]/20">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#201658] border border-[#98ABEE]/40 flex items-center justify-center relative shadow-md">
                <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 8L7 3L10 8H4Z" fill={config.bodyColor} />
                  <path d="M14 8L17 3L20 8H14Z" fill={config.bodyColor} />
                  <rect x="3" y="7" width="18" height="14" rx="3" fill={config.bodyColor} />
                  <rect x="7" y="11" width="3" height="3" fill={config.eyeColor} />
                  <rect x="14" y="11" width="3" height="3" fill={config.eyeColor} />
                  <rect x="11" y="15" width="2" height="2" fill="#F9E8C9" />
                  {config.accessory === "bow" && <rect x="9" y="18" width="6" height="2" fill="#FF6B6B" />}
                  {config.hat === "crown" && <path d="M7 6L9 3L12 5L15 3L17 6H7Z" fill="#F9E8C9" />}
                </svg>
              </div>
              <div>
                <h3 className="text-white font-bold text-base flex items-center gap-1.5">
                  {config.catName}
                  <span className="text-[10px] bg-[#98ABEE]/20 text-[#F9E8C9] px-2 py-0.5 rounded-full border border-[#98ABEE]/30">آنلاین</span>
                </h3>
                <p className="text-xs text-[#98ABEE]">دستیار هوشمند پیکسلی شما</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setActiveTab(activeTab === "chat" ? "customize" : "chat")}
                className={`p-2 rounded-xl transition-colors ${activeTab === "customize" ? "bg-[#98ABEE] text-[#201658]" : "text-white hover:bg-white/10"}`}
                title="شخصی‌سازی گربه"
                aria-label="شخصی‌سازی گربه"
              >
                <Palette className="w-5 h-5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
                aria-label="بستن"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="grid grid-cols-2 bg-[#1D24CA]/50 p-1.5 border-b border-[#98ABEE]/20 text-xs font-medium">
            <button
              onClick={() => setActiveTab("chat")}
              className={`py-2 rounded-xl transition-all flex items-center justify-center gap-2 ${activeTab === "chat" ? "bg-[#201658] text-[#F9E8C9] shadow-md border border-[#98ABEE]/30" : "text-[#98ABEE] hover:text-white"}`}
            >
              <MessageSquare className="w-4 h-4" />
              گفتگو و راهنما
            </button>
            <button
              onClick={() => setActiveTab("customize")}
              className={`py-2 rounded-xl transition-all flex items-center justify-center gap-2 ${activeTab === "customize" ? "bg-[#201658] text-[#F9E8C9] shadow-md border border-[#98ABEE]/30" : "text-[#98ABEE] hover:text-white"}`}
            >
              <Palette className="w-4 h-4" />
              کارگاه ساخت گربه
            </button>
          </div>

          {/* Content Area */}
          {activeTab === "chat" ? (
            <div className="flex-1 flex flex-col overflow-hidden bg-[#201658]">
              {/* Messages list */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map(msg => (
                  <div
                    key={msg.id}
                    className={`flex gap-3 max-w-[85%] ${msg.sender === "user" ? "ms-auto flex-row-reverse" : "me-auto"}`}
                  >
                    {msg.sender === "cat" && (
                      <div className="w-8 h-8 rounded-xl bg-[#1D24CA] border border-[#98ABEE]/40 flex-shrink-0 flex items-center justify-center shadow">
                        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                          <rect x="3" y="7" width="18" height="14" rx="3" fill={config.bodyColor} />
                          <rect x="7" y="11" width="3" height="3" fill={config.eyeColor} />
                          <rect x="14" y="11" width="3" height="3" fill={config.eyeColor} />
                        </svg>
                      </div>
                    )}
                    <div
                      className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                        msg.sender === "user"
                          ? "bg-[#1D24CA] text-white rounded-es-none border border-[#98ABEE]/30"
                          : "bg-[#1D24CA]/40 text-[#F9E8C9] rounded-ee-none border border-[#98ABEE]/20 shadow"
                      }`}
                    >
                      <p>{msg.text}</p>
                      <span className="block text-[10px] text-white/50 mt-1 text-end">{msg.time}</span>
                    </div>
                  </div>
                ))}
                {isGenerating && (
                  <div className="flex gap-3 me-auto max-w-[85%]">
                    <div className="w-8 h-8 rounded-xl bg-[#1D24CA] border border-[#98ABEE]/40 flex items-center justify-center">
                      <Bot className="w-4 h-4 text-[#F9E8C9] animate-spin" />
                    </div>
                    <div className="bg-[#1D24CA]/40 text-[#F9E8C9] p-3.5 rounded-2xl rounded-ee-none border border-[#98ABEE]/20 text-xs flex items-center gap-2">
                      <span className="animate-pulse">میو... در حال فکر کردن...</span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick suggestions */}
              <div className="px-4 py-2 border-t border-[#98ABEE]/10 flex gap-2 overflow-x-auto no-scrollbar">
                <button
                  onClick={() => setInputValue("چطور عکس گوچی بسازم؟")}
                  className="text-[11px] bg-[#1D24CA]/60 hover:bg-[#1D24CA] text-[#F9E8C9] px-3 py-1.5 rounded-full border border-[#98ABEE]/30 whitespace-nowrap transition-colors"
                >
                  ✨ ساخت عکس گوچی
                </button>
                <button
                  onClick={() => setInputValue("بهترین پلن کدومه؟")}
                  className="text-[11px] bg-[#1D24CA]/60 hover:bg-[#1D24CA] text-[#F9E8C9] px-3 py-1.5 rounded-full border border-[#98ABEE]/30 whitespace-nowrap transition-colors"
                >
                  💎 قیمت پلن‌ها
                </button>
                <button
                  onClick={() => setInputValue("چطور پرامپت بنویسم؟")}
                  className="text-[11px] bg-[#1D24CA]/60 hover:bg-[#1D24CA] text-[#F9E8C9] px-3 py-1.5 rounded-full border border-[#98ABEE]/30 whitespace-nowrap transition-colors"
                >
                  🚀 ترفند پرامپت‌نویسی
                </button>
              </div>

              {/* Input Form */}
              <form onSubmit={handleSendMessage} className="p-3 bg-[#1D24CA]/30 border-t border-[#98ABEE]/20 flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={e => setInputValue(e.target.value)}
                  placeholder="سوال خود را از گربه بپرسید..."
                  className="flex-1 bg-[#201658] border border-[#98ABEE]/40 rounded-xl px-4 py-2.5 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-[#F9E8C9]"
                />
                <button
                  type="submit"
                  disabled={isGenerating || !inputValue.trim()}
                  className="bg-[#98ABEE] hover:bg-white text-[#201658] font-bold px-4 py-2.5 rounded-xl transition-all disabled:opacity-50 flex items-center justify-center shadow-md"
                  aria-label="ارسال پیام"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          ) : (
            /* Customization Studio Tab */
            <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-[#201658]">
              <div className="text-center bg-[#1D24CA]/40 p-4 rounded-2xl border border-[#98ABEE]/30">
                <div className="w-20 h-20 mx-auto bg-[#201658] border-2 border-[#98ABEE] rounded-2xl flex items-center justify-center shadow-lg mb-3 relative overflow-hidden">
                  <svg viewBox="0 0 24 24" className="w-14 h-14" fill="none">
                    <path d="M4 8L7 3L10 8H4Z" fill={config.bodyColor} />
                    <path d="M14 8L17 3L20 8H14Z" fill={config.bodyColor} />
                    <rect x="3" y="7" width="18" height="14" rx="3" fill={config.bodyColor} />
                    <rect x="7" y="11" width="3" height="3" fill={config.eyeColor} />
                    <rect x="14" y="11" width="3" height="3" fill={config.eyeColor} />
                    <rect x="11" y="15" width="2" height="2" fill="#F9E8C9" />
                    {config.accessory === "bow" && <rect x="9" y="18" width="6" height="2" fill="#FF6B6B" />}
                    {config.accessory === "glasses" && <rect x="6" y="10" width="12" height="4" rx="1" fill="#111111" />}
                    {config.hat === "crown" && <path d="M7 6L9 3L12 5L15 3L17 6H7Z" fill="#F9E8C9" />}
                    {config.hat === "cap" && <rect x="4" y="5" width="16" height="3" rx="1" fill="#FF6B6B" />}
                  </svg>
                </div>
                <input
                  type="text"
                  value={config.catName}
                  onChange={e => setConfig({ ...config, catName: e.target.value })}
                  className="bg-[#201658] border border-[#98ABEE]/40 text-center font-bold text-sm text-[#F9E8C9] rounded-xl px-3 py-1.5 w-44 mx-auto focus:outline-none focus:border-[#F9E8C9]"
                  placeholder="نام گربه"
                />
                <span className="block text-[11px] text-[#98ABEE] mt-1">پیش‌نمایش زنده گربه پیکسلی شما</span>
              </div>

              {/* Cat Name */}
              <div>
                <label className="block text-xs font-bold text-[#F9E8C9] mb-2">نام گربه پیکسلی</label>
                <input
                  type="text"
                  value={config.catName}
                  onChange={e => setConfig({ ...config, catName: e.target.value })}
                  className="w-full bg-[#1D24CA]/30 border border-[#98ABEE]/30 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#F9E8C9]"
                />
              </div>

              {/* Body Color Picker */}
              <div>
                <label className="block text-xs font-bold text-[#F9E8C9] mb-2">رنگ بدنه گربه</label>
                <div className="grid grid-cols-5 gap-2">
                  {BODY_COLORS.map(c => (
                    <button
                      key={c.value}
                      onClick={() => setConfig({ ...config, bodyColor: c.value })}
                      className={`h-9 rounded-xl border-2 transition-all flex items-center justify-center ${config.bodyColor === c.value ? "border-white scale-105 shadow-md" : "border-transparent opacity-80"}`}
                      style={{ backgroundColor: c.value }}
                      title={c.name}
                      aria-label={c.name}
                    >
                      {config.bodyColor === c.value && <Check className="w-4 h-4 text-[#201658]" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Eye Color Picker */}
              <div>
                <label className="block text-xs font-bold text-[#F9E8C9] mb-2">رنگ چشم‌ها</label>
                <div className="grid grid-cols-4 gap-2">
                  {EYE_COLORS.map(c => (
                    <button
                      key={c.value}
                      onClick={() => setConfig({ ...config, eyeColor: c.value })}
                      className={`h-9 rounded-xl border-2 transition-all flex items-center justify-center ${config.eyeColor === c.value ? "border-white scale-105 shadow-md" : "border-transparent opacity-80"}`}
                      style={{ backgroundColor: c.value }}
                      title={c.name}
                      aria-label={c.name}
                    >
                      {config.eyeColor === c.value && <Check className="w-4 h-4 text-white" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Accessories */}
              <div>
                <label className="block text-xs font-bold text-[#F9E8C9] mb-2">اکسسوری و زیورآلات</label>
                <div className="grid grid-cols-2 gap-2">
                  {ACCESSORIES.map(acc => (
                    <button
                      key={acc.id}
                      onClick={() => setConfig({ ...config, accessory: acc.id })}
                      className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all text-start ${config.accessory === acc.id ? "bg-[#1D24CA] border-[#F9E8C9] text-white shadow" : "bg-[#1D24CA]/20 border-[#98ABEE]/20 text-[#98ABEE] hover:bg-[#1D24CA]/40"}`}
                    >
                      {acc.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hats */}
              <div>
                <label className="block text-xs font-bold text-[#F9E8C9] mb-2">کلاه و تاج</label>
                <div className="grid grid-cols-2 gap-2">
                  {HATS.map(h => (
                    <button
                      key={h.id}
                      onClick={() => setConfig({ ...config, hat: h.id })}
                      className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all text-start ${config.hat === h.id ? "bg-[#1D24CA] border-[#F9E8C9] text-white shadow" : "bg-[#1D24CA]/20 border-[#98ABEE]/20 text-[#98ABEE] hover:bg-[#1D24CA]/40"}`}
                    >
                      {h.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reset Button */}
              <div className="pt-2">
                <button
                  onClick={() => setConfig(DEFAULT_CONFIG)}
                  className="w-full bg-[#1D24CA]/60 hover:bg-[#1D24CA] text-[#F9E8C9] py-2.5 rounded-xl text-xs font-bold border border-[#98ABEE]/30 transition-colors flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  بازنشانی به حالت پیش‌فرض
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
