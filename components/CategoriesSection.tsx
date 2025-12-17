"use client";

import {
  Smartphone,
  Laptop,
  Headphones,
  Shirt,
  Home,
  Sparkles,
  Book,
  Dumbbell,
  Zap,
} from "lucide-react";
import { Language } from "@/lib/types";

interface CategoriesSectionProps {
  onCategorySelect: (category: string) => void;
  language: Language;
}

const translations = {
  en: {
    title: "Shop by Category",
    subtitle: "Find the best deals across all categories",
    electronics: "Electronics",
    fashion: "Fashion",
    homeKitchen: "Home & Kitchen",
    personalCare: "Personal Care",
    books: "Books",
    sportsFitness: "Sports & Fitness",
    mobileAccessories: "Mobile Accessories",
    all: "All Categories",
  },
  hi: {
    title: "श्रेणी के अनुसार खरीदारी करें",
    subtitle: "सभी श्रेणियों में सर्वोत्तम सौदे खोजें",
    electronics: "इलेक्ट्रॉनिक्स",
    fashion: "फैशन",
    homeKitchen: "घर और रसोई",
    personalCare: "व्यक्तिगत देखभाल",
    books: "किताबें",
    sportsFitness: "खेल और फिटनेस",
    mobileAccessories: "मोबाइल एक्सेसरीज",
    all: "सभी श्रेणियां",
  },
};

const categories = [
  {
    id: "Electronics",
    icon: Smartphone,
    bgColor: "bg-gray-50 dark:bg-gray-800/50",
    iconColor: "text-gray-700 dark:text-gray-300",
  },
  {
    id: "Fashion",
    icon: Shirt,
    bgColor: "bg-gray-50 dark:bg-gray-800/50",
    iconColor: "text-gray-700 dark:text-gray-300",
  },
  {
    id: "Home & Kitchen",
    icon: Home,
    bgColor: "bg-gray-50 dark:bg-gray-800/50",
    iconColor: "text-gray-700 dark:text-gray-300",
  },
  {
    id: "Personal Care",
    icon: Sparkles,
    bgColor: "bg-gray-50 dark:bg-gray-800/50",
    iconColor: "text-gray-700 dark:text-gray-300",
  },
  {
    id: "Books",
    icon: Book,
    bgColor: "bg-gray-50 dark:bg-gray-800/50",
    iconColor: "text-gray-700 dark:text-gray-300",
  },
  {
    id: "Sports & Fitness",
    icon: Dumbbell,
    bgColor: "bg-gray-50 dark:bg-gray-800/50",
    iconColor: "text-gray-700 dark:text-gray-300",
  },
  {
    id: "Mobile Accessories",
    icon: Zap,
    bgColor: "bg-gray-50 dark:bg-gray-800/50",
    iconColor: "text-gray-700 dark:text-gray-300",
  },
];

export default function CategoriesSection({
  onCategorySelect,
  language,
}: CategoriesSectionProps) {
  const t = translations[language];

  const getCategoryName = (categoryId: string) => {
    const keyMap: { [key: string]: keyof typeof translations.en } = {
      Electronics: "electronics",
      Fashion: "fashion",
      "Home & Kitchen": "homeKitchen",
      "Personal Care": "personalCare",
      Books: "books",
      "Sports & Fitness": "sportsFitness",
      "Mobile Accessories": "mobileAccessories",
    };
    return t[keyMap[categoryId]] || categoryId;
  };

  return (
    <section className="py-12 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
            {t.title}
          </h2>
          <p className="text-gray-600 dark:text-gray-400">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4 mb-6">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => onCategorySelect(category.id)}
                className={`${category.bgColor} hover:shadow-lg transition-all duration-300 rounded-xl p-6 flex flex-col items-center space-y-3 group hover:scale-105 border border-gray-100 dark:border-gray-700`}
              >
                <div
                  className={`${category.iconColor} group-hover:scale-110 transition-transform duration-300`}
                >
                  <IconComponent className="w-8 h-8" />
                </div>
                <span className="text-sm font-medium text-gray-800 dark:text-white text-center leading-tight">
                  {getCategoryName(category.id)}
                </span>
              </button>
            );
          })}
        </div>

        {/* View All Categories Button */}
        <div className="text-center">
          <button
            onClick={() => onCategorySelect("all")}
            className="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition-all duration-300 hover:shadow-lg transform hover:scale-105 font-medium"
          >
            {t.all}
          </button>
        </div>
      </div>
    </section>
  );
}
