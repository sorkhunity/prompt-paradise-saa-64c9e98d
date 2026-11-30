import { Course, Lesson, ViralPrompt, PricingPlan } from "../lib/types";

export const MOCK_COURSES: Course[] = [
  {
    id: "c1",
    title: "ساخت عکس گوچی استایل و لباس‌های لوکس",
    category: "visual_generator",
    duration: "۴۵ دقیقه",
    lessonsCount: 6,
    coverImage: "/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg",
    level: "advanced",
    progress: 75,
    description: "یاد بگیرید چطور با پرامپت‌های کوتاه و کلمات کلیدی قدرتمند، تصاویر مد باکیفیت و ترند جهانی خلق کنید.",
    instructor: "پردیس عطایی"
  },
  {
    id: "c2",
    title: "سایبرپانک و نورون‌های نئونی در Midjourney",
    category: "digital_art",
    duration: "۶۰ دقیقه",
    lessonsCount: 8,
    coverImage: "/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg",
    level: "intermediate",
    progress: 30,
    description: "تسلط بر پارامترهای نوری، رنگ‌های سایبرپانک و ساخت کاراکترهای آینده‌نگرانه جذاب.",
    instructor: "پردیس عطایی"
  },
  {
    id: "c3",
    title: "تولید محتوای اینستاگرام و تیک‌تاک با هوش مصنوعی",
    category: "viral_marketing",
    duration: "۳۰ دقیقه",
    lessonsCount: 5,
    coverImage: "/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg",
    level: "beginner",
    progress: 0,
    description: "راهنمای سریع تبدیل ایده خام به ریلزها و پست‌های با نرخ کلیک فوق‌العاده بالا.",
    instructor: "پردیس عطایی"
  },
  {
    id: "c4",
    title: "طراحی محصولات فودبلاگری فوتورالیستیک",
    category: "food_blogging",
    duration: "۴۰ دقیقه",
    lessonsCount: 6,
    coverImage: "/__l5e/assets-v1/ee055612-0d60-456e-b148-d6c54a724bcf/prototype-food.jpg",
    level: "beginner",
    progress: 10,
    description: "چگونه عکس‌های وسوسه‌انگیز و خوشمزه از غذاها بدون عکاسی حرفه‌ای بسازیم.",
    instructor: "پردیس عطایی"
  }
];

export const MOCK_LESSONS: Lesson[] = [
  {
    id: "l1",
    courseId: "c1",
    title: "آشنایی با ساختار پرامپت‌های گوچی و برندینگ لوکس",
    duration: "۸ دقیقه",
    transcript: "در این درس کوتاه یاد می‌گیرید که چطور با استفاده از کلمات کلیدی مثل cinematic lighting، haute couture، editorial photography و tone گرم، تصاویری خلق کنید که دقیقا شبیه کاتالوگ‌های برندهای لوکس جهانی به نظر برسند. توجه به جزئیات بافت پارچه و زاویه دوربین کلید کار است.",
    checklist: [
      { id: "ck1", text: "درک مفهوم پرامپت لایه‌ای", completed: true },
      { id: "ck2", text: "شناخت کلیدواژه‌های لوکس (Haute Couture)", completed: true },
      { id: "ck3", text: "تمرین ساخت اولین پرامپت در مبدل جادویی", completed: false }
    ]
  },
  {
    id: "l2",
    courseId: "c1",
    title: "تنظیم نسبت تصویر و پارامترهای طلایی",
    duration: "۶ دقیقه",
    transcript: "نسبت تصویر در اینستاگرام و تیک‌تاک متفاوت است. در این درس یاد می‌گیرید چطور با سوییچ `--ar 9:16` تصاویر عمودی خیره‌کننده برای استوری و ریلز بسازید.",
    checklist: [
      { id: "ck4", text: "آشنایی با آرگومان‌های ابعاد تصویر", completed: true },
      { id: "ck5", text: "اعمال تنظیمات نورپردازی استودیویی", completed: false }
    ]
  },
  {
    id: "l3",
    courseId: "c1",
    title: "ترفندهای وایرال‌شدن و خروجی نهایی",
    duration: "۱۰ دقیقه",
    transcript: "چگونه تصاویر تولید شده را با فیلترهای رنگی ترکیب کنیم تا بیشترین لایک و سیو را در اکسپلور بگیرند.",
    checklist: [
      { id: "ck6", text: "افزودن جزئیات نهایی و افکت‌های سینمایی", completed: false },
      { id: "ck7", text: "انتخاب هشتگ‌های هوشمند", completed: false }
    ]
  }
];

export const MOCK_VIRAL_PROMPTS: ViralPrompt[] = [
  {
    id: "vp1",
    title: "Cyberpunk Neon Cat",
    category: "cyberpunk",
    promptText: "Cute cyberpunk cat wearing glowing neon glasses, Tokyo street background at rainy night, highly detailed, 8k, cinematic lighting --ar 9:16",
    likes: 1420,
    image: "/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg",
    author: "راحیل",
    tags: ["گربه", "سایبرپانک", "نئون"]
  },
  {
    id: "vp2",
    title: "Luxury Gucci Fashion Editorial",
    category: "fashion",
    promptText: "High fashion editorial model wearing emerald green silk dress, Milan fashion week runway, golden hour lighting, 35mm lens --ar 9:16",
    likes: 2150,
    image: "/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg",
    author: "آرین",
    tags: ["گوچی", "فشن", "لوکس"]
  },
  {
    id: "vp3",
    title: "Gourmet Avocado Salad Bowl",
    category: "food_blogging",
    promptText: "Fresh gourmet salmon and avocado salad bowl, vibrant colors, top-down view, natural sunlight, restaurant quality food photography --ar 1:1",
    likes: 980,
    image: "/__l5e/assets-v1/ee055612-0d60-456e-b148-d6c54a724bcf/prototype-food.jpg",
    author: "سارا",
    tags: ["سالاد", "رستوران", "خوشمزه"]
  }
];

export const MOCK_PLANS: PricingPlan[] = [
  {
    id: "p1",
    name: "مبتدی هوشمند",
    price: "رایگان",
    period: "همیشه",
    description: "مناسب برای شروع یادگیری پرامپت‌نویسی و آشنایی با ابزارها",
    features: [
      "دسترسی به ۵ درس رایگان اول",
      "۱۰ بار استفاده روزانه از مبدل جادویی پرامپت",
      "عضویت در انجمن عمومی"
    ]
  },
  {
    id: "p2",
    name: "حرفه‌ای وایرال",
    price: "۲۴۹,۰۰۰ تومان",
    period: "ماهانه",
    description: "برای خالقان محتوا، طراحان و مارکترهای حرفه‌ای شبکه های اجتماعی",
    features: [
      "دسترسی کامل به تمامی دوره‌ها و ویدیوها",
      "استفاده نامحدود از مبدل جادویی پرامپت",
      "کدهای اختصاصی میدجرنی و دالی ۳",
      "پشتیبانی اختصاصی ۲۴ ساعته"
    ],
    popular: true,
    badge: "محبوب‌ترین"
  },
  {
    id: "p3",
    name: "سازمانی و آژانس",
    price: "۹۹۰,۰۰۰ تومان",
    period: "ماهانه",
    description: "ویژه آژانس‌های تبلیغاتی و تیم‌های تولید محتوا",
    features: [
      "تمام امکانات طرح حرفه‌ای",
      "اکانت گروهی تا ۵ نفر",
      "مشاوره اختصاصی برندینگ هوش مصنوعی",
      "خروجی با رزولوشن فوق‌العاده"
    ]
  }
];

export const coursesData = MOCK_COURSES;
export const lessonsData = MOCK_LESSONS;
export const viralPromptsData = MOCK_VIRAL_PROMPTS;
export const pricingPlans = MOCK_PLANS;
