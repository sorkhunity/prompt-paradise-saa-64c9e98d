export interface Course {
  id: string;
  title: string;
  category: "visual_generator" | "digital_art" | "viral_marketing" | "food_blogging";
  duration: string;
  lessonsCount: number;
  coverImage: string;
  level: "beginner" | "intermediate" | "advanced";
  progress: number;
  description: string;
  instructor: string;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  duration: string;
  videoUrl?: string;
  transcript: string;
  checklist: { id: string; text: string; completed: boolean }[];
}

export interface ViralPrompt {
  id: string;
  title: string;
  category: "cyberpunk" | "fashion" | "food_blogging";
  promptText: string;
  likes: number;
  image: string;
  author: string;
  tags: string[];
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
  badge?: string;
}

export const CATEGORY_LABELS: Record<string, string> = {
  visual_generator: "تصویرساز وایرال",
  digital_art: "هنر دیجیتال",
  viral_marketing: "بازاریابی وایرال",
  food_blogging: "فودبلاگری",
  cyberpunk: "سایبرپانک",
  fashion: "مد و فشن",
  all: "همه"
};

export const LEVEL_LABELS: Record<string, string> = {
  beginner: "مقدماتی",
  intermediate: "متوسط",
  advanced: "پیشرفته"
};
