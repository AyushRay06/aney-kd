"use client";

import { Product, Language } from "@/lib/types";
import ProductCard from "./ProductCard";
import { ChevronLeft, ChevronRight, TrendingUp } from "lucide-react";
import { useState } from "react";

interface TrendingProductsSectionProps {
  products: Product[];
  language: Language;
  onProductClick: (product: Product) => void;
}

const translations = {
  en: {
    title: "Trending Products",
    subtitle: "Most popular products this week",
    viewAll: "View All Trending",
    basedOn: "Based on customer searches and reviews",
  },
  hi: {
    title: "ट्रेंडिंग प्रोडक्ट्स",
    subtitle: "इस सप्ताह के सबसे लोकप्रिय उत्पाद",
    viewAll: "सभी ट्रेंडिंग देखें",
    basedOn: "ग्राहकों की खोज और समीक्षाओं के आधार पर",
  },
};

export default function TrendingProductsSection({
  products,
  language,
  onProductClick,
}: TrendingProductsSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const t = translations[language];

  const itemsPerView = 4;
  const totalSlides = Math.ceil(products.length / itemsPerView);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const visibleProducts = products.slice(
    currentIndex * itemsPerView,
    (currentIndex + 1) * itemsPerView
  );

  return (
    <section className="py-16 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <div className="bg-orange-100 dark:bg-orange-900 p-2 rounded-lg">
                <TrendingUp className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
                {t.title}
              </h2>
            </div>
            <p className="text-gray-600 dark:text-gray-400">{t.subtitle}</p>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
              {t.basedOn}
            </p>
          </div>

          <div className="hidden md:flex items-center space-x-2">
            <button
              onClick={prevSlide}
              disabled={currentIndex === 0}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              disabled={currentIndex === totalSlides - 1}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              language={language}
              onProductClick={onProductClick}
            />
          ))}
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex justify-center space-x-2 mb-6">
          <button
            onClick={prevSlide}
            disabled={currentIndex === 0}
            className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="px-4 py-2 text-sm text-gray-600 dark:text-gray-400">
            {currentIndex + 1} / {totalSlides}
          </span>
          <button
            onClick={nextSlide}
            disabled={currentIndex === totalSlides - 1}
            className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
