import OrganizationServices from "./components/OrganizationServices";
import { coursesData, lessonsData, viralPromptsData, pricingPlans } from "./data/mockData";
import React, { useState } from "react";
import { 
  Sparkles, BookOpen, Layers, 
  Compass, Flame, Award, Clock, ArrowLeft, 
  CheckCircle2, Play, Search, Shield, Zap, User, Menu, X, DollarSign,
  ChevronLeft, Copy, Check, Star, RefreshCw
} from "lucide-react";
import userImage1 from "./assets/user-image-078f5fb4522a4b5aaf6b3dd985eeca66-1";
import userImageN from "./assets/user-image-5ff3dec49b074c0cb8af93fb8e5f1872-1";
import { Course, Lesson, ViralPrompt, PricingPlan } from "./lib/types";
import { PixelCatRobot } from "./components/PixelCatRobot";

export default function App() {
  const [currentTab, setCurrentTab] = useState<"dashboard" | "catalog" | "player" | "shrinker" | "gallery" | "pricing">("dashboard");
  const [selectedCourse, setSelectedCourse] = useState<Course>(coursesData[0]);
  const [selectedLesson, setSelectedLesson] = useState<Lesson>(lessonsData[0]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Magic Shrinker state
  const [rawIdea, setRawIdea] = useState("");
  const [styleMode, setStyleMode] = useState("سایبرپانک");
  const [isShrinking, setIsShrinking] = useState(false);
  const [generatedPrompt, setGeneratedPrompt] = useState("");
  const [testBoxImage, setTestBoxImage] = useState("");
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Pricing state
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Filter state for catalog
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("همه");

  const handleStartCourse = (course: Course) => {
    setSelectedCourse(course);
    const firstLesson = lessonsData.find(l => l.courseId === course.id) || lessonsData[0];
    setSelectedLesson(firstLesson);
    setCurrentTab("player");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleShrinkPrompt = () => {
    if (!rawIdea.trim()) return;
    setIsShrinking(true);
    setTimeout(() => {
      setGeneratedPrompt(`Masterpiece, 8k resolution, ultra-detailed ${styleMode} aesthetic, ${rawIdea}, trending on artstation, cinematic neon lighting, unreal engine 5 --ar 16:9 --v 6.0`);
      setIsShrinking(false);
    }, 1000);
  };

  const handleGenerateImage = () => {
    if (!generatedPrompt) return;
    setIsGeneratingImage(true);
    setTimeout(() => {
      setTestBoxImage("/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg");
      setIsGeneratingImage(false);
    }, 1500);
  };

  const handleCopy = (text: string, id: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
      }
    } catch (e) {
      // Fallback for restricted iframe or clipboard permission policies
      const textArea = document.createElement("textarea");
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
      } catch (err) {
        console.error('Fallback copy failed', err);
      }
      document.body.removeChild(textArea);
    }
    setCopiedPromptId(id);
    setTimeout(() => setCopiedPromptId(null), 2000);
  };

  return (
    <div className="min-h-dvh bg-[#201658] text-white font-sans antialiased selection:bg-[#F9E8C9] selection:text-[#201658]" dir="rtl">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 bg-[#201658]/90 backdrop-blur-md border-b border-[#98ABEE]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentTab("dashboard")}>
            <img src={userImage1} alt="PSP Logo" className="w-11 h-11 rounded-2xl object-cover shadow-lg shadow-[#F9E8C9]/25" />
            <div>
              <span className="text-xl font-black bg-gradient-to-r from-[#F9E8C9] via-white to-[#98ABEE] bg-clip-text text-transparent">
                Prompt Paradise
              </span>
              <span className="block text-[10px] text-[#F9E8C9] font-medium">متاورس پویا هوش مصنوعی نسل Z</span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#98ABEE]/10 p-1.5 rounded-full border border-[#98ABEE]/30">
            <button 
              onClick={() => setCurrentTab("dashboard")} 
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${currentTab === "dashboard" ? "bg-[#98ABEE] text-white shadow-md" : "text-gray-300 hover:text-white hover:bg-white/5"}`}
            >
              داشبورد
            </button>
            <button 
              onClick={() => setCurrentTab("catalog")} 
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${currentTab === "catalog" || currentTab === "player" ? "bg-[#98ABEE] text-white shadow-md" : "text-gray-300 hover:text-white hover:bg-white/5"}`}
            >
              کاتالوگ دوره‌ها
            </button>
            <button 
              onClick={() => setCurrentTab("shrinker")} 
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${currentTab === "shrinker" ? "bg-[#98ABEE] text-white shadow-md" : "text-gray-300 hover:text-white hover:bg-white/5"}`}
            >
              مبدل جادویی ⚡
            </button>
            <button 
              onClick={() => setCurrentTab("gallery")} 
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${currentTab === "gallery" ? "bg-[#98ABEE] text-white shadow-md" : "text-gray-300 hover:text-white hover:bg-white/5"}`}
            >
              گالری وایرال
            </button>
            <button 
              onClick={() => setCurrentTab("pricing")} 
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${currentTab === "pricing" ? "bg-[#98ABEE] text-white shadow-md" : "text-gray-300 hover:text-white hover:bg-white/5"}`}
            >
              تعرفه و پلن‌ها
            </button>
          </nav>

          {/* User Profile Badge (Rahil) & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <div 
              onClick={() => setCurrentTab("dashboard")}
              className="hidden sm:flex items-center gap-3 bg-[#98ABEE]/20 border border-[#98ABEE]/40 px-3.5 py-2 rounded-2xl cursor-pointer hover:bg-[#98ABEE]/30 transition-all"
            >
              <div className="relative">
                <img 
                  src="/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg" 
                  alt="راحیل" 
                  className="w-9 h-9 rounded-xl object-cover border-2 border-[#F9E8C9]"
                />
                <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-[#F9E8C9] rounded-full border-2 border-[#201658]" />
              </div>
              <div className="text-start">
                <div className="text-xs font-bold text-white">راحیل (۱۶ ساله)</div>
                <div className="text-[10px] text-[#F9E8C9] flex items-center gap-1 font-semibold">
                  <Flame className="w-3 h-3 text-amber-400 fill-amber-400" /> استریک ۷ روزه
                </div>
              </div>
            </div>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-[#98ABEE]/20 border border-[#98ABEE]/40 text-[#F9E8C9]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#201658] border-b border-[#98ABEE]/30 px-4 pt-2 pb-6 space-y-2 animate-fadeIn">
            <div className="flex items-center gap-3 p-3 mb-3 bg-[#98ABEE]/20 rounded-xl border border-[#98ABEE]/30">
              <img 
                src="/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg" 
                alt="راحیل" 
                className="w-10 h-10 rounded-xl object-cover border-2 border-[#F9E8C9]"
              />
              <div>
                <div className="text-sm font-bold text-white">راحیل، خالق وایرال</div>
                <div className="text-xs text-[#F9E8C9]">سطح: طراح حرفه‌ای پرامپت</div>
              </div>
            </div>

            <button 
              onClick={() => { setCurrentTab("dashboard"); setMobileMenuOpen(false); }}
              className={`w-full text-start px-4 py-3 rounded-xl font-medium flex items-center gap-3 ${currentTab === "dashboard" ? "bg-[#98ABEE] text-white" : "text-gray-300 hover:bg-white/5"}`}
            >
              <Compass className="w-5 h-5 text-[#F9E8C9]" /> داشبورد
            </button>
            <button 
              onClick={() => { setCurrentTab("catalog"); setMobileMenuOpen(false); }}
              className={`w-full text-start px-4 py-3 rounded-xl font-medium flex items-center gap-3 ${currentTab === "catalog" || currentTab === "player" ? "bg-[#98ABEE] text-white" : "text-gray-300 hover:bg-white/5"}`}
            >
              <BookOpen className="w-5 h-5 text-[#F9E8C9]" /> کاتالوگ دوره‌ها
            </button>
            <button 
              onClick={() => { setCurrentTab("shrinker"); setMobileMenuOpen(false); }}
              className={`w-full text-start px-4 py-3 rounded-xl font-medium flex items-center gap-3 ${currentTab === "shrinker" ? "bg-[#98ABEE] text-white" : "text-gray-300 hover:bg-white/5"}`}
            >
              <Sparkles className="w-5 h-5 text-[#F9E8C9]" /> مبدل جادویی پرامپت
            </button>
            <button 
              onClick={() => { setCurrentTab("gallery"); setMobileMenuOpen(false); }}
              className={`w-full text-start px-4 py-3 rounded-xl font-medium flex items-center gap-3 ${currentTab === "gallery" ? "bg-[#98ABEE] text-white" : "text-gray-300 hover:bg-white/5"}`}
            >
              <Layers className="w-5 h-5 text-[#F9E8C9]" /> گالری وایرال
            </button>
            <button 
              onClick={() => { setCurrentTab("pricing"); setMobileMenuOpen(false); }}
              className={`w-full text-start px-4 py-3 rounded-xl font-medium flex items-center gap-3 ${currentTab === "pricing" ? "bg-[#98ABEE] text-white" : "text-gray-300 hover:bg-white/5"}`}
            >
              <DollarSign className="w-5 h-5 text-[#F9E8C9]" /> تعرفه و پلن‌ها
            </button>
          </div>
        )}
      <OrganizationServices business={"۱. معرفی محصول:\n- پلتفرم Prompt Paradise ابزار Saa"} />
</header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* ==================== 1. DASHBOARD VIEW ==================== */}
        {currentTab === "dashboard" && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Welcome Banner */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#98ABEE]/40 via-[#201658] to-[#F9E8C9]/20 border border-[#98ABEE]/50 p-6 sm:p-10 shadow-2xl shadow-[#98ABEE]/20">
              <div className="absolute -left-10 -bottom-10 w-72 h-72 bg-[#F9E8C9]/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="space-y-4 text-start max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F9E8C9]/15 border border-[#F9E8C9]/30 text-[#F9E8C9] text-xs font-bold">
                    <Sparkles className="w-3.5 h-3.5" /> خوش آمدید راحیل عزیز! ✨
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                    آماده ساختن وایرال‌ترین پرامپت‌ها و تصاویر امروز هستی؟
                  </h1>
                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                    امروز ۷ روز است که به طور مداوم یاد می‌گیری. دوره «ساخت عکس گوچی استایل» ۷۵٪ پیشرفت داشته است. همین حالا ایده ذهنی‌ات را به مبدل جادویی بده!
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button 
                      onClick={() => setCurrentTab("shrinker")}
                      className="px-6 py-3.5 rounded-2xl bg-[#F9E8C9] text-[#201658] font-extrabold text-sm hover:bg-[#F9E8C9]/90 transition-all flex items-center gap-2 shadow-lg shadow-[#F9E8C9]/30"
                    >
                      <Sparkles className="w-4 h-4" /> شروع با مبدل جادویی
                    </button>
                    <button 
                      onClick={() => setCurrentTab("catalog")}
                      className="px-6 py-3.5 rounded-2xl bg-[#98ABEE] text-white font-bold text-sm hover:bg-[#98ABEE]/80 transition-all flex items-center gap-2 border border-[#98ABEE]/50"
                    >
                      <BookOpen className="w-4 h-4" /> ادامه دوره‌های آموزشی
                    </button>
                  </div>
                </div>

                {/* Subject Visual Image Card */}
                <div className="w-full md:w-80 flex-shrink-0">
                  <div className="relative rounded-2xl overflow-hidden border-2 border-[#F9E8C9]/40 shadow-2xl group">
                    <img 
                      src="/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg" 
                      alt="متاورس پرامپت" 
                      className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#201658] via-transparent to-transparent opacity-90" />
                    <div className="absolute bottom-4 right-4 left-4 flex items-center justify-between">
                      <div>
                        <span className="text-[11px] text-[#F9E8C9] font-bold">دوره محبوب این هفته</span>
                        <div className="text-sm font-bold text-white">گوچی استایل و فشن AI</div>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-[#F9E8C9] text-[#201658] text-xs font-black">۷۵٪ تکمیل</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats & Streak Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-[#98ABEE]/10 border border-[#98ABEE]/30 rounded-2xl p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#F9E8C9]/20 flex items-center justify-center text-[#F9E8C9]">
                  <Flame className="w-6 h-6 fill-[#F9E8C9]" />
                </div>
                <div>
                  <div className="text-2xl font-black text-white">۷ روز</div>
                  <div className="text-xs text-gray-400 font-medium">استریک یادگیری مداوم</div>
                </div>
              </div>

              <div className="bg-[#98ABEE]/10 border border-[#98ABEE]/30 rounded-2xl p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#98ABEE]/30 flex items-center justify-center text-[#F9E8C9]">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-black text-white">۱۲ پرامپت</div>
                  <div className="text-xs text-gray-400 font-medium">ساخته شده این هفته</div>
                </div>
              </div>

              <div className="bg-[#98ABEE]/10 border border-[#98ABEE]/30 rounded-2xl p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#F9E8C9]/20 flex items-center justify-center text-[#F9E8C9]">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-black text-white">۴ درس</div>
                  <div className="text-xs text-gray-400 font-medium">میکروآموزش گذرانده شده</div>
                </div>
              </div>

              <div className="bg-[#98ABEE]/10 border border-[#98ABEE]/30 rounded-2xl p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#98ABEE]/30 flex items-center justify-center text-[#F9E8C9]">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-black text-white">۹۲٪</div>
                  <div className="text-xs text-gray-400 font-medium">نرخ وایرال شدن آثار</div>
                </div>
              </div>
            </div>

            {/* Signature Active Courses Section */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-black text-white">دوره‌های امضادار و فعال شما</h2>
                  <p className="text-sm text-gray-400">ادامه مسیر یادگیری و تسلط بر ابزارهای هوش مصنوعی</p>
                </div>
                <button 
                  onClick={() => setCurrentTab("catalog")}
                  className="text-sm font-bold text-[#F9E8C9] hover:underline flex items-center gap-1"
                >
                  مشاهده همه دوره‌ها <ChevronLeft className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {coursesData.slice(0, 3).map((course) => (
                  <div 
                    key={course.id}
                    className="bg-[#98ABEE]/10 border border-[#98ABEE]/30 rounded-3xl overflow-hidden hover:border-[#F9E8C9]/50 transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-48 overflow-hidden">
                        <img 
                          src={course.coverImage} 
                          alt={course.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        />
                        <div className="absolute top-3 right-3 bg-[#201658]/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#F9E8C9] border border-[#F9E8C9]/30">
                          {course.category}
                        </div>
                        <div className="absolute bottom-3 left-3 bg-[#98ABEE] px-2.5 py-1 rounded-lg text-xs font-bold text-white">
                          {course.level}
                        </div>
                      </div>

                      <div className="p-6 space-y-3">
                        <h3 className="text-lg font-bold text-white group-hover:text-[#F9E8C9] transition-colors">
                          {course.title}
                        </h3>
                        <p className="text-xs text-gray-300 line-clamp-2 leading-relaxed">
                          {course.description}
                        </p>
                        
                        {/* Progress Bar */}
                        <div className="space-y-1.5 pt-2">
                          <div className="flex justify-between text-xs font-semibold">
                            <span className="text-gray-400">پیشرفت شما</span>
                            <span className="text-[#F9E8C9]">{course.progress}%</span>
                          </div>
                          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-[#98ABEE] to-[#F9E8C9] rounded-full transition-all duration-500" 
                              style={{ width: `${course.progress}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 pt-0 flex items-center justify-between border-t border-white/5 mt-4 pt-4">
                      <div className="text-xs text-gray-400 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#F9E8C9]" /> {course.duration} ({course.lessonsCount} درس)
                      </div>
                      <button 
                        onClick={() => handleStartCourse(course)}
                        className="px-4 py-2 rounded-xl bg-[#98ABEE] hover:bg-[#F9E8C9] text-white hover:text-[#201658] font-bold text-xs transition-all flex items-center gap-1.5 shadow-md"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" /> ادامه یادگیری
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Viral Prompts Preview */}
            <div className="bg-gradient-to-br from-[#98ABEE]/20 to-[#201658] border border-[#98ABEE]/40 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-start">
                <span className="text-xs font-bold text-[#F9E8C9] uppercase tracking-wider">داغ‌ترین ترندهای امروز</span>
                <h3 className="text-2xl font-black text-white">به دنبال الهام برای پست بعدی اینستاگرام یا تیک‌تاک هستی؟</h3>
                <p className="text-sm text-gray-300">ده‌ها پرامپت آماده و تست شده با قابلیت کپی با یک کلیک در گالری وایرال منتظر تو هستند.</p>
              </div>
              <button 
                onClick={() => setCurrentTab("gallery")}
                className="px-6 py-3.5 rounded-2xl bg-[#F9E8C9] text-[#201658] font-extrabold text-sm hover:bg-[#F9E8C9]/90 transition-all flex items-center gap-2 shadow-lg flex-shrink-0"
              >
                مشاهده گالری وایرال <ArrowLeft className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

        {/* ==================== 2. COURSE CATALOG VIEW ==================== */}
        {currentTab === "catalog" && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Header & Search */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-[#98ABEE]/10 border border-[#98ABEE]/30 p-8 rounded-3xl">
              <div className="space-y-2 text-start">
                <span className="text-xs font-bold text-[#F9E8C9]">آموزش‌های میکرو زیر ۲ دقیقه</span>
                <h1 className="text-3xl font-black text-white">کاتالوگ دوره‌های تخصصی هوش مصنوعی</h1>
                <p className="text-sm text-gray-300">مهارت‌های ساخت پرامپت، تصویرسازی و ادیت پیشرفته را به ساده‌ترین شکل یاد بگیر.</p>
              </div>

              {/* Search input */}
              <div className="relative w-full md:w-80">
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="جستجوی دوره، مدرس یا تکنیک..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#201658] border border-[#98ABEE]/40 rounded-2xl pr-12 pl-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#F9E8C9] transition-colors"
                />
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {["همه", "فشن و استایل", "تصویرسازی", "وایرال مدیا", "موبایل‌گرافی"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${selectedCategory === cat ? "bg-[#F9E8C9] text-[#201658] shadow-lg shadow-[#F9E8C9]/20" : "bg-[#98ABEE]/15 text-gray-300 hover:bg-[#98ABEE]/30 border border-[#98ABEE]/30"}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Courses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {coursesData
                .filter(c => selectedCategory === "همه" || c.category === selectedCategory)
                .filter(c => c.title.toLowerCase().includes(searchQuery.toLowerCase()) || c.description.toLowerCase().includes(searchQuery.toLowerCase()))
                .map((course) => (
                  <div 
                    key={course.id}
                    className="bg-[#98ABEE]/10 border border-[#98ABEE]/30 rounded-3xl overflow-hidden hover:border-[#F9E8C9]/50 transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-48 overflow-hidden">
                        <img 
                          src={course.coverImage} 
                          alt={course.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        />
                        <div className="absolute top-3 right-3 bg-[#201658]/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#F9E8C9] border border-[#F9E8C9]/30">
                          {course.category}
                        </div>
                        <div className="absolute bottom-3 left-3 bg-[#98ABEE] px-2.5 py-1 rounded-lg text-xs font-bold text-white">
                          {course.level}
                        </div>
                      </div>

                      <div className="p-6 space-y-3">
                        <div className="text-xs text-[#F9E8C9] font-medium">مدرس: {course.instructor}</div>
                        <h3 className="text-lg font-bold text-white group-hover:text-[#F9E8C9] transition-colors">
                          {course.title}
                        </h3>
                        <p className="text-xs text-gray-300 line-clamp-2 leading-relaxed">
                          {course.description}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-0 flex items-center justify-between border-t border-white/5 mt-4 pt-4">
                      <div className="text-xs text-gray-400 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#F9E8C9]" /> {course.duration} ({course.lessonsCount} درس)
                      </div>
                      <button 
                        onClick={() => handleStartCourse(course)}
                        className="px-4 py-2 rounded-xl bg-[#F9E8C9] text-[#201658] font-extrabold text-xs hover:bg-[#F9E8C9]/90 transition-all flex items-center gap-1.5 shadow-md"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" /> شروع دوره
                      </button>
                    </div>
                  </div>
                ))}
            </div>

          </div>
        )}

        {/* ==================== 3. LESSON PLAYER VIEW ==================== */}
        {currentTab === "player" && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* Breadcrumb back */}
            <div className="flex items-center justify-between bg-[#98ABEE]/10 px-6 py-3 rounded-2xl border border-[#98ABEE]/30">
              <button 
                onClick={() => setCurrentTab("catalog")}
                className="text-xs font-bold text-[#F9E8C9] hover:underline flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" /> بازگشت به کاتالوگ دوره‌ها
              </button>
              <div className="text-xs text-gray-300 font-medium">
                دوره فعال: <span className="text-[#F9E8C9] font-bold">{selectedCourse.title}</span>
              </div>
            </div>

            {/* Main Player Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Video & Transcript Area (2 cols) */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Video Simulator Container */}
                <div className="relative rounded-3xl overflow-hidden bg-black border border-[#98ABEE]/40 shadow-2xl aspect-video flex flex-col items-center justify-center group">
                  <img 
                    src={selectedCourse.coverImage} 
                    alt={selectedLesson.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-50"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#201658] via-black/40 to-transparent" />
                  
                  <div className="relative z-10 text-center space-y-3 p-6">
                    <div className="w-16 h-16 rounded-full bg-[#F9E8C9] text-[#201658] flex items-center justify-center mx-auto shadow-xl shadow-[#F9E8C9]/40 cursor-pointer hover:scale-110 transition-transform">
                      <Play className="w-8 h-8 fill-current ml-0.5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#98ABEE] text-white">میکروآموزش زیر ۲ دقیقه</span>
                      <h2 className="text-xl font-black text-white mt-2">{selectedLesson.title}</h2>
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between text-xs text-gray-300">
                    <span>مدت زمان: {selectedLesson.duration}</span>
                    <span className="text-[#F9E8C9] font-bold">پخش با کیفیت HD</span>
                  </div>
                </div>

                {/* Lesson Transcript & Notes */}
                <div className="bg-[#98ABEE]/10 border border-[#98ABEE]/30 rounded-3xl p-6 sm:p-8 space-y-4">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-[#F9E8C9]" /> خلاصه و متن درس
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {selectedLesson.transcript}
                  </p>
                </div>

                {/* Interactive Checklist */}
                <div className="bg-[#98ABEE]/10 border border-[#98ABEE]/30 rounded-3xl p-6 sm:p-8 space-y-4">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#F9E8C9]" /> چک‌لیست تمرین عملی این درس
                  </h3>
                  <p className="text-xs text-gray-400">برای تکمیل این درس، موارد زیر را انجام دهید:</p>
                  
                  <div className="space-y-3 pt-2">
                    {selectedLesson.checklist.map((item) => (
                      <div 
                        key={item.id}
                        onClick={() => {
                          const updated = selectedLesson.checklist.map(i => i.id === item.id ? { ...i, completed: !i.completed } : i);
                          setSelectedLesson({ ...selectedLesson, checklist: updated });
                        }}
                        className={`flex items-center gap-3 p-4 rounded-2xl border cursor-pointer transition-all ${item.completed ? "bg-[#F9E8C9]/10 border-[#F9E8C9]/50 text-[#F9E8C9]" : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10"}`}
                      >
                        <div className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-all ${item.completed ? "bg-[#F9E8C9] border-[#F9E8C9] text-[#201658]" : "border-gray-500"}`}>
                          {item.completed && <Check className="w-4 h-4 stroke-[3]" />}
                        </div>
                        <span className={`text-sm font-medium ${item.completed ? "line-through opacity-80" : ""}`}>
                          {item.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Sidebar Outline (1 col) */}
              <div className="space-y-6">
                <div className="bg-[#98ABEE]/15 border border-[#98ABEE]/40 rounded-3xl p-6 space-y-4 sticky top-28">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <h3 className="text-base font-bold text-white">سرفصل‌های دوره</h3>
                    <span className="text-xs text-[#F9E8C9] font-bold">{selectedCourse.lessonsCount} درس</span>
                  </div>

                  <div className="space-y-2">
                    {lessonsData.filter(l => l.courseId === selectedCourse.id).map((lesson, idx) => {
                      const isSelected = lesson.id === selectedLesson.id;
                      return (
                        <div 
                          key={lesson.id}
                          onClick={() => setSelectedLesson(lesson)}
                          className={`p-3.5 rounded-2xl cursor-pointer transition-all flex items-center gap-3 ${isSelected ? "bg-[#98ABEE] text-white shadow-md border border-[#F9E8C9]/40" : "bg-white/5 hover:bg-white/10 text-gray-300 border border-transparent"}`}
                        >
                          <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0 ${isSelected ? "bg-[#F9E8C9] text-[#201658]" : "bg-[#98ABEE]/30 text-[#F9E8C9]"}`}>
                            {idx + 1}
                          </div>
                          <div className="flex-1 min-w-0 text-start">
                            <div className="text-xs font-bold truncate">{lesson.title}</div>
                            <div className="text-[10px] opacity-80 flex items-center gap-1 mt-0.5">
                              <Clock className="w-3 h-3" /> {lesson.duration}
                            </div>
                          </div>
                          {isSelected && <Play className="w-4 h-4 text-[#F9E8C9] fill-[#F9E8C9] flex-shrink-0" />}
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <button 
                      onClick={() => setCurrentTab("shrinker")}
                      className="w-full py-3 rounded-xl bg-[#F9E8C9] text-[#201658] font-extrabold text-xs hover:bg-[#F9E8C9]/90 transition-all flex items-center justify-center gap-2 shadow-md"
                    >
                      <Sparkles className="w-4 h-4" /> تست ایده در مبدل جادویی
                    </button>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ==================== 4. MAGIC SHRINKER VIEW ==================== */}
        {currentTab === "shrinker" && (
          <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto">
            
            <div className="text-center space-y-3">
              <span className="px-3 py-1 rounded-full bg-[#F9E8C9]/15 border border-[#F9E8C9]/30 text-[#F9E8C9] text-xs font-bold">
                مبدل جادویی پرامپت (Prompt Shrinker ⚡)
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-white">ایده ذهنی‌ت رو بنویس، جادوی پرامپت رو تحویل بگیر!</h1>
              <p className="text-gray-300 text-sm max-w-2xl mx-auto">
                راحیل و سایر خالقان نسل Z از این ابزار برای ساخت سریع پرامپت‌های کوتاه و وایرال در Midjourney و DALL-E استفاده می‌کنند.
              </p>
            </div>

            {/* Pixel Cat Robot inside Magic Converter section */}
            <div className="my-6">
              <PixelCatRobot />
            </div>

            {/* Input Card */}
            <div className="bg-[#98ABEE]/15 border border-[#98ABEE]/40 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
              
              <div className="space-y-2 text-start">
                <label className="text-xs font-bold text-gray-300 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#F9E8C9]" /> ایده خام خود را به زبان ساده بنویسید:
                </label>
                <textarea 
                  rows={3}
                  value={rawIdea}
                  onChange={(e) => setRawIdea(e.target.value)}
                  placeholder="مثال: گربه نئونی سایبرپانک وسط شهر آینده با باران شبانه..."
                  className="w-full bg-[#201658] border border-[#98ABEE]/40 rounded-2xl p-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#F9E8C9] transition-colors resize-none"
                />
              </div>

              {/* Style selector */}
              <div className="space-y-2 text-start">
                <label className="text-xs font-bold text-gray-300">انتخاب سبک و استایل وایرال:</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {["سایبرپانک", "گوچی استایل", "انیمه ژاپنی", "رئال سینمایی"].map((style) => (
                    <button
                      key={style}
                      onClick={() => setStyleMode(style)}
                      className={`p-3 rounded-2xl text-xs font-bold border transition-all ${styleMode === style ? "bg-[#F9E8C9] border-[#F9E8C9] text-[#201658] shadow-md" : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10"}`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={handleShrinkPrompt}
                disabled={isShrinking || !rawIdea.trim()}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#98ABEE] to-[#F9E8C9] text-[#201658] font-black text-base hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-xl shadow-[#F9E8C9]/20 disabled:opacity-50"
              >
                {isShrinking ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" /> در حال فشرده‌سازی و جادو...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" /> تبدیل به پرامپت کوتاه وایرال ⚡
                  </>
                )}
              </button>

            </div>

            {/* Output & Test Box Result */}
            {generatedPrompt && (
              <div className="bg-[#98ABEE]/20 border border-[#F9E8C9]/50 rounded-3xl p-6 sm:p-8 space-y-6 animate-fadeIn shadow-2xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#F9E8C9] text-[#201658]">
                    پرامپت نهایی فشرده شده
                  </span>
                  <button 
                    onClick={() => handleCopy(generatedPrompt, "main")}
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all flex items-center gap-1.5 border border-white/10"
                  >
                    {copiedPromptId === "main" ? <Check className="w-4 h-4 text-[#F9E8C9]" /> : <Copy className="w-4 h-4" />}
                    {copiedPromptId === "main" ? "کپی شد!" : "کپی سریع پرامپت"}
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-[#201658] border border-[#98ABEE]/40 text-sm font-mono text-[#F9E8C9] text-start direction-ltr select-all">
                  {generatedPrompt}
                </div>

                {/* Test Box Image Generator Simulator */}
                <div className="pt-4 border-t border-white/10 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <Play className="w-4 h-4 text-[#F9E8C9]" /> تست‌باکس عکس هوش مصنوعی
                    </h3>
                    <button 
                      onClick={handleGenerateImage}
                      disabled={isGeneratingImage}
                      className="px-4 py-2 rounded-xl bg-[#F9E8C9] text-[#201658] font-bold text-xs hover:bg-[#F9E8C9]/90 transition-all flex items-center gap-1.5 shadow-md disabled:opacity-50"
                    >
                      {isGeneratingImage ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                      {isGeneratingImage ? "در حال ساخت عکس..." : "تولید تصویر نمونه"}
                    </button>
                  </div>

                  {testBoxImage && (
                    <div className="relative rounded-2xl overflow-hidden border border-[#F9E8C9]/40 aspect-video animate-fadeIn">
                      <img 
                        src={testBoxImage} 
                        alt="تصویر تست شده"
                        className="w-full h-full object-cover" 
                      />
                      <div className="absolute bottom-3 right-3 bg-[#201658]/90 backdrop-blur-md px-3 py-1.5 rounded-xl text-xs font-bold text-[#F9E8C9] border border-[#F9E8C9]/30">
                        ✨ خروجی موفقیت‌آمیز تست‌باکس
                      </div>
                    </div>
                  )}
                </div>

              </div>
            )}

          </div>
        )}

        {/* ==================== 5. VIRAL GALLERY VIEW ==================== */}
        {currentTab === "gallery" && (
          <div className="space-y-8 animate-fadeIn">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-[#98ABEE]/10 border border-[#98ABEE]/30 p-8 rounded-3xl">
              <div className="space-y-2 text-start">
                <span className="text-xs font-bold text-[#F9E8C9]">کلکسیون وایرال روز</span>
                <h1 className="text-3xl font-black text-white">گالری پرامپت‌های کوتاه و پرسرصدا</h1>
                <p className="text-sm text-gray-300">برترین پرامپت‌های تست‌شده توسط دانش‌آموزان و کریتورهای Prompt Paradise با کپی سریع.</p>
              </div>
            </div>

            {/* Gallery Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {viralPromptsData.map((item: ViralPrompt) => (
                <div 
                  key={item.id}
                  className="bg-[#98ABEE]/10 border border-[#98ABEE]/30 rounded-3xl overflow-hidden hover:border-[#F9E8C9]/50 transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-52 overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      />
                      <div className="absolute top-3 right-3 bg-[#201658]/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#F9E8C9] border border-[#F9E8C9]/30">
                        {item.category}
                      </div>
                      <div className="absolute bottom-3 left-3 bg-[#201658]/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white flex items-center gap-1 border border-white/10">
                        <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> {item.likes} لایک
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      <h3 className="text-lg font-bold text-white group-hover:text-[#F9E8C9] transition-colors">
                        {item.title}
                      </h3>
                      
                      <div className="p-3 rounded-2xl bg-[#201658] border border-[#98ABEE]/30 text-xs font-mono text-gray-300 text-start line-clamp-2 direction-ltr">
                        {item.promptText}
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.tags.map((tag, i) => (
                          <span key={i} className="px-2.5 py-0.5 rounded-lg bg-[#98ABEE]/20 text-[#F9E8C9] text-[10px] font-bold">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-0 flex items-center justify-between border-t border-white/5 mt-4 pt-4">
                    <span className="text-xs text-gray-400">خالق: {item.author}</span>
                    <button 
                      onClick={() => handleCopy(item.promptText, item.id)}
                      className="px-4 py-2 rounded-xl bg-[#F9E8C9] text-[#201658] font-extrabold text-xs hover:bg-[#F9E8C9]/90 transition-all flex items-center gap-1.5 shadow-md"
                    >
                      {copiedPromptId === item.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedPromptId === item.id ? "کپی شد!" : "کپی سریع پرامپت"}
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* ==================== 6. PRICING VIEW ==================== */}
        {currentTab === "pricing" && (
          <div className="space-y-10 animate-fadeIn max-w-5xl mx-auto">
            
            <div className="text-center space-y-3">
              <span className="px-3 py-1 rounded-full bg-[#F9E8C9]/15 border border-[#F9E8C9]/30 text-[#F9E8C9] text-xs font-bold">
                تعرفه اشتراک‌ها و بسته‌های اعتبار
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-white">سرمایه‌گذاری روی آینده هوش مصنوعی و وایرال شدن</h1>
              <p className="text-gray-300 text-sm max-w-xl mx-auto">
                از پلن رایگان برای شروع تا پلن‌های حرفه‌ای و ویژه برای کریتورهای سطح بالا.
              </p>
            </div>

            {/* Pricing Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {pricingPlans.map((plan: PricingPlan) => (
                <div 
                  key={plan.id}
                  className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all ${plan.popular ? "bg-gradient-to-b from-[#98ABEE]/30 to-[#201658] border-2 border-[#F9E8C9] shadow-2xl shadow-[#F9E8C9]/20 scale-105" : "bg-[#98ABEE]/10 border border-[#98ABEE]/30 hover:border-[#F9E8C9]/40"}`}
                >
                  {plan.badge && (
                    <div className="absolute -top-4 right-1/2 translate-x-1/2 bg-[#F9E8C9] text-[#201658] font-black text-xs px-4 py-1.5 rounded-full shadow-lg">
                      {plan.badge}
                    </div>
                  )}

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-xl font-black text-white">{plan.name}</h3>
                      <p className="text-xs text-gray-300 leading-relaxed">{plan.description}</p>
                    </div>

                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl sm:text-4xl font-black text-white">{plan.price}</span>
                      <span className="text-xs text-gray-400 font-medium">{plan.period}</span>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-white/10">
                      {plan.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-3 text-xs text-gray-200">
                          <Check className="w-4 h-4 text-[#F9E8C9] flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-8">
                    <button 
                      onClick={() => {
                        setSelectedPlan(plan);
                        setPaymentSuccess(false);
                        setIsCheckoutOpen(true);
                      }}
                      className={`w-full py-3.5 rounded-2xl font-extrabold text-sm transition-all shadow-lg ${plan.popular ? "bg-[#F9E8C9] text-[#201658] hover:bg-[#F9E8C9]/90" : "bg-[#98ABEE] text-white hover:bg-[#98ABEE]/80 border border-[#98ABEE]/50"}`}
                    >
                      انتخاب پلین {plan.name}
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

      </main>

      {/* Checkout Modal */}
      {isCheckoutOpen && selectedPlan && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#201658] border-2 border-[#F9E8C9]/50 rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl animate-fadeIn">
            
            {!paymentSuccess ? (
              <>
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-black text-white">تکمیل ثبت‌نام و خرید اشتراک</h3>
                  <button onClick={() => setIsCheckoutOpen(false)} className="text-gray-400 hover:text-white">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-[#98ABEE]/15 border border-[#98ABEE]/30 space-y-2">
                  <div className="text-xs text-[#F9E8C9] font-bold">پلن انتخاب شده:</div>
                  <div className="text-lg font-black text-white">{selectedPlan.name}</div>
                  <div className="text-sm font-bold text-amber-400">{selectedPlan.price} {selectedPlan.period}</div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-300 mb-1">نام و نام خانوادگی:</label>
                    <input 
                      type="text" 
                      defaultValue="راحیل (کاربر فعال)"
                      className="w-full bg-[#98ABEE]/10 border border-[#98ABEE]/40 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#F9E8C9]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-300 mb-1">شماره موبایل یا ایمیل:</label>
                    <input 
                      type="text" 
                      defaultValue="rahil@prompt-paradise.ir"
                      className="w-full bg-[#98ABEE]/10 border border-[#98ABEE]/40 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#F9E8C9]"
                    />
                  </div>
                </div>

                <button 
                  onClick={() => {
                    setPaymentSuccess(true);
                  }}
                  className="w-full py-4 rounded-2xl bg-[#F9E8C9] text-[#201658] font-black text-sm hover:bg-[#F9E8C9]/90 transition-all shadow-lg shadow-[#F9E8C9]/30"
                >
                  پرداخت امن و فعال‌سازی فوری ⚡
                </button>
              </>
            ) : (
              <div className="text-center space-y-6 py-6 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-[#F9E8C9]/20 text-[#F9E8C9] flex items-center justify-center mx-auto border-2 border-[#F9E8C9]">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-white">پرداخت موفقیت‌آمیز بود!</h3>
                  <p className="text-xs text-gray-300">اشتراک {selectedPlan.name} با موفقیت برای شما فعال شد. از امکانات نامحدود لذت ببرید!</p>
                </div>
                <button 
                  onClick={() => {
                    setIsCheckoutOpen(false);
                    setCurrentTab("dashboard");
                  }}
                  className="w-full py-3.5 rounded-2xl bg-[#98ABEE] text-white font-extrabold text-sm hover:bg-[#98ABEE]/80 transition-all shadow-lg"
                >
                  بازگشت به داشبورد و شروع
                </button>
              </div>
            )}

          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-20 border-t border-[#98ABEE]/30 bg-[#201658] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src={userImageN} alt="Logo" className="w-9 h-9 rounded-xl object-contain" />
            <div>
              <span className="text-base font-black text-white">Prompt Paradise</span>
              <span className="block text-[10px] text-[#F9E8C9]">پلتفرم ابزارهای هوش مصنوعی نسل Z</span>
            </div>
          </div>
          <p className="text-xs text-gray-400">
            تمامی حقوق محفوظ است © ۱۴۰۳ | طراحی شده برای راحیل و آرین با عشق و هوش مصنوعی.
          </p>
        </div>
      </footer>

    </div>
  );
}
