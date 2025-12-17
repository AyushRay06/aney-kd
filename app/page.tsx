"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CategoriesSection from "@/components/CategoriesSection";
import TrendingProductsSection from "@/components/TrendingProductsSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import ProductDetailModal from "@/components/ProductDetailModal";
import WishlistModal from "@/components/WishlistModal";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { WishlistProvider } from "@/lib/contexts/WishlistContext";
import { Product, Language, SearchFilters } from "@/lib/types";
import {
  searchProducts,
  getTrendingProducts,
  getProductsByCategory,
  productsDatabase,
} from "@/lib/products";
import {
  Search,
  Filter,
  SlidersHorizontal,
  Grid,
  List,
  ArrowUp,
} from "lucide-react";

export default function Home() {
  return (
    <WishlistProvider>
      <HomeContent />
    </WishlistProvider>
  );
}

function HomeContent() {
  const [language, setLanguage] = useState<Language>("en");
  const [darkMode, setDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showProductModal, setShowProductModal] = useState(false);
  const [showWishlistModal, setShowWishlistModal] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({});
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Mock data
  const trendingProducts = getTrendingProducts();

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Apply dark mode class to document
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    const results = searchProducts(query, filters);
    setSearchResults(results);
    setShowSearchResults(true);

    // Scroll to results
    setTimeout(() => {
      const resultsElement = document.getElementById("search-results");
      if (resultsElement) {
        resultsElement.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  const handleCategorySelect = (category: string) => {
    if (category === "all") {
      setSearchResults(productsDatabase);
    } else {
      setSearchResults(getProductsByCategory(category));
    }
    setShowSearchResults(true);
    setSearchQuery(category);

    // Scroll to results
    setTimeout(() => {
      const resultsElement = document.getElementById("search-results");
      if (resultsElement) {
        resultsElement.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setShowProductModal(true);
  };

  const handleWishlistClick = () => {
    setShowWishlistModal(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const translations = {
    en: {
      searchResults: "Search Results",
      found: "Found",
      results: "results for",
      noResults: "No products found",
      tryDifferent: "Try searching with different keywords",
      filters: "Filters",
      viewMode: "View Mode",
      sortBy: "Sort By",
      priceRange: "Price Range",
      rating: "Rating",
      availability: "Availability",
      inStock: "In Stock",
      outOfStock: "Out of Stock",
      all: "All",
      clearFilters: "Clear Filters",
    },
    hi: {
      searchResults: "खोज परिणाम",
      found: "मिले",
      results: "परिणाम",
      noResults: "कोई उत्पाद नहीं मिला",
      tryDifferent: "अलग शब्दों से खोजने की कोशिश करें",
      filters: "फिल्टर",
      viewMode: "व्यू मोड",
      sortBy: "क्रमबद्ध करें",
      priceRange: "मूल्य सीमा",
      rating: "रेटिंग",
      availability: "उपलब्धता",
      inStock: "स्टॉक में",
      outOfStock: "स्टॉक खत्म",
      all: "सभी",
      clearFilters: "फिल्टर साफ़ करें",
    },
  };

  const t = translations[language];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Header
        onSearch={handleSearch}
        language={language}
        onLanguageChange={setLanguage}
        darkMode={darkMode}
        onDarkModeToggle={() => setDarkMode(!darkMode)}
        onWishlistClick={handleWishlistClick}
      />

      {!showSearchResults ? (
        <>
          <HeroSection onSearch={handleSearch} language={language} />
          <CategoriesSection
            onCategorySelect={handleCategorySelect}
            language={language}
          />
          <TrendingProductsSection
            products={trendingProducts}
            language={language}
            onProductClick={handleProductClick}
          />
          <HowItWorksSection language={language} />
        </>
      ) : (
        <section id="search-results" className="py-8 min-h-screen">
          <div className="container mx-auto px-4">
            {/* Search Results Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                    {t.searchResults}
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">
                    {t.found} {searchResults.length} {t.results} "{searchQuery}"
                  </p>
                </div>
                <button
                  onClick={() => setShowSearchResults(false)}
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  ← Back to Home
                </button>
              </div>

              {/* Search and Filters Bar */}
              <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                <div className="flex-1 max-w-md">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Refine your search..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyPress={(e) =>
                        e.key === "Enter" && handleSearch(searchQuery)
                      }
                      className="w-full px-4 py-2 pl-10 border border-gray-200 dark:border-gray-600 rounded-lg focus:border-blue-500 focus:outline-none bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white"
                    />
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  {/* View Mode Toggle */}
                  <div className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`p-2 rounded ${
                        viewMode === "grid"
                          ? "bg-white dark:bg-gray-600 shadow"
                          : ""
                      }`}
                    >
                      <Grid className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={`p-2 rounded ${
                        viewMode === "list"
                          ? "bg-white dark:bg-gray-600 shadow"
                          : ""
                      }`}
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>

                  <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                    <SlidersHorizontal className="w-4 h-4" />
                    <span>{t.filters}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Results */}
            {searchResults.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                  {t.noResults}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {t.tryDifferent}
                </p>
                <button
                  onClick={() => setShowSearchResults(false)}
                  className="bg-linear-to-r from-blue-600 to-orange-500 text-white px-6 py-3 rounded-full hover:from-blue-700 hover:to-orange-600 transition-all"
                >
                  Browse Categories
                </button>
              </div>
            ) : (
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                    : "space-y-4"
                }
              >
                {searchResults.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    language={language}
                    onProductClick={handleProductClick}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      <Footer language={language} />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={showProductModal}
        onClose={() => setShowProductModal(false)}
        language={language}
      />

      {/* Wishlist Modal */}
      <WishlistModal
        isOpen={showWishlistModal}
        onClose={() => setShowWishlistModal(false)}
        language={language}
        onProductClick={handleProductClick}
      />

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-all transform hover:scale-110 z-40"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
