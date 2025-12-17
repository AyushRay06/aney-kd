"use client";

import { useState } from "react";
import { Search, Moon, Sun, Globe, Menu, X, Heart, User } from "lucide-react";
import { Language } from "@/lib/types";
import { useWishlist } from "@/lib/contexts/WishlistContext";
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";

interface HeaderProps {
  onSearch: (query: string) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  darkMode: boolean;
  onDarkModeToggle: () => void;
  onWishlistClick: () => void;
}

const translations = {
  en: {
    search: "Search for products (e.g., iPhone 15, Nike shoes)",
    compare: "Compare",
    save: "Save Big",
    genuine: "100% Genuine",
    latest: "Latest Prices",
    signIn: "Sign In",
    wishlist: "Wishlist",
  },
  hi: {
    search: "उत्पाद खोजें (जैसे, iPhone 15, Nike जूते)",
    compare: "तुलना करें",
    save: "बड़ी बचत",
    genuine: "100% असली",
    latest: "नवीनतम मूल्य",
    signIn: "साइन इन करें",
    wishlist: "इच्छा सूची",
  },
};

export default function Header({
  onSearch,
  language,
  onLanguageChange,
  darkMode,
  onDarkModeToggle,
  onWishlistClick,
}: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { wishlistCount } = useWishlist();
  const t = translations[language];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim());
    }
  };

  return (
    <header className="bg-white dark:bg-gray-900 shadow-lg border-b-2 border-orange-200 sticky top-0 z-50">
      {/* Top bar with features */}
      <div className="bg-gray-900 text-white text-sm py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-center space-x-6 text-center">
            <div className="flex items-center space-x-1">
              <span>✓</span>
              <span>{t.compare}</span>
            </div>
            <div className="flex items-center space-x-1">
              <span>✓</span>
              <span>{t.save}</span>
            </div>
            <div className="flex items-center space-x-1">
              <span>✓</span>
              <span>{t.genuine}</span>
            </div>
            <div className="flex items-center space-x-1">
              <span>✓</span>
              <span>{t.latest}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 text-white p-2 rounded-lg font-bold text-xl">
              PW
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
                PriceWala
              </h1>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                Find Best Deals Across India
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-8 hidden md:block">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder={t.search}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-full focus:border-blue-500 focus:outline-none text-gray-800 bg-gray-50 dark:bg-gray-700 dark:text-white dark:border-gray-600"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-all"
              >
                Search
              </button>
            </form>
          </div>

          {/* Right side buttons */}
          <div className="flex items-center space-x-4">
            {/* Language Toggle */}
            <button
              onClick={() => onLanguageChange(language === "en" ? "hi" : "en")}
              className="flex items-center space-x-1 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
            >
              <Globe className="w-5 h-5" />
              <span className="hidden sm:inline">
                {language === "en" ? "हिं" : "EN"}
              </span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={onDarkModeToggle}
              className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
            >
              {darkMode ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            {/* User actions */}
            <div className="hidden md:flex items-center space-x-4">
              <button
                onClick={onWishlistClick}
                className="flex items-center space-x-1 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 relative"
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
                <span className="hidden lg:inline">{t.wishlist}</span>
              </button>

              {/* Authentication buttons */}
              <SignedOut>
                <div className="flex items-center space-x-2">
                  <SignInButton>
                    <button className="flex items-center space-x-1 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all">
                      <User className="w-4 h-4" />
                      <span>{t.signIn}</span>
                    </button>
                  </SignInButton>
                  <SignUpButton>
                    <button className="bg-blue-600 text-white rounded-full font-medium text-sm h-10 px-4 cursor-pointer hover:bg-blue-700 transition-all">
                      Sign Up
                    </button>
                  </SignUpButton>
                </div>
              </SignedOut>
              <SignedIn>
                <UserButton />
              </SignedIn>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-gray-600 dark:text-gray-300"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden mt-4">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder={t.search}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-full focus:border-blue-500 focus:outline-none text-gray-800 bg-gray-50 dark:bg-gray-700 dark:text-white dark:border-gray-600"
            />
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          </form>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-200 dark:border-gray-600">
            <div className="flex flex-col space-y-4 pt-4">
              <button
                onClick={onWishlistClick}
                className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 relative"
              >
                <Heart className="w-5 h-5" />
                <span>{t.wishlist}</span>
                {wishlistCount > 0 && (
                  <span className="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center ml-auto">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Mobile Authentication buttons */}
              <SignedOut>
                <div className="flex flex-col space-y-2">
                  <SignInButton>
                    <button className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all justify-center">
                      <User className="w-4 h-4" />
                      <span>{t.signIn}</span>
                    </button>
                  </SignInButton>
                  <SignUpButton>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition-all justify-center font-medium">
                      Sign Up
                    </button>
                  </SignUpButton>
                </div>
              </SignedOut>
              <SignedIn>
                <div className="flex justify-center">
                  <UserButton />
                </div>
              </SignedIn>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
