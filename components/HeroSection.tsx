"use client";

import { useState } from "react";
import { Search, TrendingUp, Shield, Clock, IndianRupee } from "lucide-react";
import { Language } from "@/lib/types";

interface HeroSectionProps {
  onSearch: (query: string) => void;
  language: Language;
}

const translations = {
  en: {
    title: "Find Best Deals Across",
    titleHighlight: "India's Top Shopping Sites",
    subtitle:
      "Compare prices, read reviews, and save thousands on your favorite products from Amazon, Flipkart, Myntra, and 10+ other retailers.",
    searchPlaceholder:
      "Search for products (e.g., iPhone 15, Nike shoes, Macbook)",
    searchButton: "Search Deals",
    feature1: "Compare Prices",
    feature1desc: "From 10+ retailers",
    feature2: "Save Big",
    feature2desc: "Up to 70% off",
    feature3: "100% Genuine",
    feature3desc: "Original products only",
    feature4: "Latest Prices",
    feature4desc: "Updated hourly",
    popularSearches: "Popular Searches:",
    searches: ["iPhone 15", "Samsung Galaxy", "Dell", "boAt", "Zara", "Nike"],
  },
  hi: {
    title: "भारत की शीर्ष",
    titleHighlight: "शॉपिंग साइटों में सर्वोत्तम सौदे खोजें",
    subtitle:
      "Amazon, Flipkart, Myntra और 10+ अन्य रिटेलर्स से कीमतों की तुलना करें, समीक्षाएं पढ़ें और हजारों की बचत करें।",
    searchPlaceholder: "उत्पाद खोजें (जैसे, iPhone 15, Nike जूते, Macbook)",
    searchButton: "सौदे खोजें",
    feature1: "कीमतों की तुलना करें",
    feature1desc: "10+ रिटेलर्स से",
    feature2: "बड़ी बचत",
    feature2desc: "70% तक की छूट",
    feature3: "100% वास्तविक",
    feature3desc: "केवल मूल उत्पाद",
    feature4: "नवीनतम कीमतें",
    feature4desc: "प्रति घंटे अपडेट",
    popularSearches: "लोकप्रिय खोजें:",
    searches: [
      "iPhone 15",
      "Samsung TV",
      "Nike जूते",
      "Laptop",
      "Air Fryer",
      "Washing Machine",
    ],
  },
};

export default function HeroSection({ onSearch, language }: HeroSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const t = translations[language];

  const handleSearch = (query?: string) => {
    const searchTerm = query || searchQuery;
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim());
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <section className="relative bg-white dark:bg-gray-900 py-20 overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-200 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-gray-200 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 dark:text-white mb-4">
            {t.title} <br />
            <span className="text-blue-600 dark:text-blue-400">
              {t.titleHighlight}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
            {t.subtitle}
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative flex">
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full px-6 py-4 text-lg border-2 border-gray-200 dark:border-gray-600 rounded-l-full focus:border-blue-500 focus:outline-none bg-white dark:bg-gray-800 text-gray-800 dark:text-white shadow-lg"
              />
              <button
                onClick={() => handleSearch()}
                className="px-8 py-4 bg-blue-600 text-white rounded-r-full hover:bg-blue-700 transition-all duration-300 shadow-lg flex items-center space-x-2 font-semibold"
              >
                <Search className="w-5 h-5" />
                <span className="hidden sm:inline">{t.searchButton}</span>
              </button>
            </div>
          </div>

          {/* Popular Searches */}
          <div className="mb-12">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              {t.popularSearches}
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {t.searches.map((term, index) => (
                <button
                  key={index}
                  onClick={() => handleSearch(term)}
                  className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-full mb-3">
                <TrendingUp className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-gray-800 dark:text-white mb-1">
                {t.feature1}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {t.feature1desc}
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400 rounded-full mb-3">
                <IndianRupee className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-gray-800 dark:text-white mb-1">
                {t.feature2}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {t.feature2desc}
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400 rounded-full mb-3">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-gray-800 dark:text-white mb-1">
                {t.feature3}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {t.feature3desc}
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400 rounded-full mb-3">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-gray-800 dark:text-white mb-1">
                {t.feature4}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {t.feature4desc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
