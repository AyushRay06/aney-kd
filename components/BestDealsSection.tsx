"use client";

import { Product, Language } from "@/lib/types";
import ProductCard from "./ProductCard";
import { Tag, Clock } from "lucide-react";

interface BestDealsSectionProps {
  products: Product[];
  language: Language;
  onProductClick: (product: Product) => void;
}

const translations = {
  en: {
    title: "Today's Best Deals",
    subtitle: "Limited time offers with maximum savings",
    viewAll: "View All Deals",
    upTo: "Up to",
    off: "OFF",
    limitedTime: "Limited Time Only",
    dealEnds: "Deal ends in",
    hours: "hours",
    minutes: "mins",
  },
  hi: {
    title: "आज के बेस्ट डील्स",
    subtitle: "सीमित समय के ऑफर, अधिकतम बचत के साथ",
    viewAll: "सभी डील्स देखें",
    upTo: "तक",
    off: "छूट",
    limitedTime: "सीमित समय के लिए",
    dealEnds: "डील समाप्त होने में",
    hours: "घंटे",
    minutes: "मिनट",
  },
};

export default function BestDealsSection({
  products,
  language,
  onProductClick,
}: BestDealsSectionProps) {
  const t = translations[language];

  // Calculate maximum savings percentage
  const maxSavings = products.reduce((max, product) => {
    const savings = product.retailers.reduce((maxRetailerSavings, retailer) => {
      if (retailer.originalPrice && retailer.originalPrice > retailer.price) {
        const savingsPercent = Math.round(
          ((retailer.originalPrice - retailer.price) / retailer.originalPrice) *
            100
        );
        return Math.max(maxRetailerSavings, savingsPercent);
      }
      return maxRetailerSavings;
    }, 0);
    return Math.max(max, savings);
  }, 0);

  // Mock countdown timer (in a real app, this would be dynamic)
  const getCountdown = () => {
    const now = new Date();
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const diffMs = endOfDay.getTime() - now.getTime();
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

    return { hours, minutes };
  };

  const countdown = getCountdown();

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        {/* Header with Deal Banner */}
        <div className="text-center mb-8">
          <div className="inline-block bg-gray-900 text-white px-6 py-2 rounded-full mb-4 font-bold text-lg">
            🔥 {t.limitedTime}
          </div>

          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="bg-red-100 dark:bg-red-900 p-2 rounded-lg">
              <Tag className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
              {t.title}
            </h2>
          </div>

          <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
            {t.subtitle}
          </p>

          {/* Savings Highlight */}
          <div className="bg-blue-600 text-white inline-block px-8 py-4 rounded-2xl mb-4">
            <div className="text-center">
              <div className="text-4xl font-bold">
                {t.upTo} {maxSavings}% {t.off}
              </div>
            </div>
          </div>

          {/* Countdown Timer */}
          <div className="flex items-center justify-center space-x-2 text-gray-700 dark:text-gray-300">
            <Clock className="w-5 h-5" />
            <span className="font-semibold">
              {t.dealEnds} {countdown.hours} {t.hours} {countdown.minutes}{" "}
              {t.minutes}
            </span>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              language={language}
              onProductClick={onProductClick}
            />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <button className="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition-all duration-300 hover:shadow-lg transform hover:scale-105 font-medium text-lg">
            {t.viewAll}
          </button>
        </div>
      </div>
    </section>
  );
}
