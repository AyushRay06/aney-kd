"use client";

import { useState } from "react";
import { Product, Language } from "@/lib/types";
import { formatPrice, getPriceSavings } from "@/lib/products";
import {
  X,
  Star,
  ExternalLink,
  Share2,
  Heart,
  TrendingDown,
  TrendingUp,
  Minus,
  Truck,
  CreditCard,
  Gift,
  IndianRupee,
  Shield,
} from "lucide-react";
import Image from "next/image";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

const translations = {
  en: {
    priceHistory: "Price History (30 Days)",
    currentPrice: "Current Price",
    lowestEver: "Lowest Ever",
    highestEver: "Highest Ever",
    specifications: "Specifications",
    compareRetailers: "Compare Retailers",
    retailerName: "Retailer",
    price: "Price",
    rating: "Rating",
    delivery: "Delivery",
    offers: "Offers",
    viewDeal: "View Deal",
    bestDeal: "Best Deal",
    customerAlsoViewed: "Customers Also Viewed",
    share: "Share Product",
    addToWishlist: "Add to Wishlist",
    removeFromWishlist: "Remove from Wishlist",
    priceTooHigh: "Price too high?",
    notifyPrice: "Notify me when price drops",
    gstIncluded: "* Prices include GST",
    emiFrom: "EMI from",
    perMonth: "/month",
    freeDelivery: "Free Delivery",
    cashback: "Cashback Available",
    bankOffer: "Bank Offers",
    festiveOffer: "Festive Sale",
    inStock: "In Stock",
    outOfStock: "Out of Stock",
    madeInIndia: "Made in India",
    genuine: "100% Genuine Product",
  },
  hi: {
    priceHistory: "मूल्य इतिहास (30 दिन)",
    currentPrice: "वर्तमान मूल्य",
    lowestEver: "सबसे कम कभी",
    highestEver: "सबसे ज्यादा कभी",
    specifications: "विशेषताएं",
    compareRetailers: "रिटेलर्स की तुलना करें",
    retailerName: "रिटेलर",
    price: "मूल्य",
    rating: "रेटिंग",
    delivery: "डिलिवरी",
    offers: "ऑफर",
    viewDeal: "डील देखें",
    bestDeal: "बेस्ट डील",
    customerAlsoViewed: "ग्राहकों ने यह भी देखा",
    share: "प्रोडक्ट शेयर करें",
    addToWishlist: "विशलिस्ट में जोड़ें",
    removeFromWishlist: "विशलिस्ट से हटाएं",
    priceTooHigh: "कीमत बहुत ज्यादा है?",
    notifyPrice: "कीमत कम होने पर सूचित करें",
    gstIncluded: "* मूल्यों में GST शामिल है",
    emiFrom: "EMI",
    perMonth: "/महीना से",
    freeDelivery: "मुफ्त डिलिवरी",
    cashback: "कैशबैक उपलब्ध",
    bankOffer: "बैंक ऑफर",
    festiveOffer: "त्योहारी सेल",
    inStock: "स्टॉक में",
    outOfStock: "स्टॉक खत्म",
    madeInIndia: "मेड इन इंडिया",
    genuine: "100% असली उत्पाद",
  },
};

export default function ProductDetailModal({
  product,
  isOpen,
  onClose,
  language,
}: ProductDetailModalProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [showNotifyForm, setShowNotifyForm] = useState(false);

  if (!isOpen || !product) return null;

  const t = translations[language];
  const savings = getPriceSavings(product);
  const lowestPrice = Math.min(...product.retailers.map((r) => r.price));
  const highestPrice = Math.max(...product.retailers.map((r) => r.price));
  const bestRetailer = product.retailers.find((r) => r.price === lowestPrice)!;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: `Check out this deal: ${
            product.name
          } starting from ${formatPrice(lowestPrice)}`,
          url: window.location.href,
        });
      } catch (err) {
        console.log("Share failed:", err);
      }
    }
  };

  const chartData = product.priceHistory.map((point, index) => ({
    date: new Date(point.date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    }),
    price: point.price,
    fullDate: point.date,
  }));

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-auto">
      <div className="bg-white dark:bg-gray-900 rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 p-6 flex items-center justify-between rounded-t-2xl">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white pr-8">
            {product.name}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 p-2"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Image and Basic Info */}
            <div>
              <div className="aspect-square bg-gray-100 dark:bg-gray-800 rounded-xl mb-6 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={500}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Actions */}
              <div className="flex space-x-4 mb-6">
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg border ${
                    isLiked
                      ? "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-600 dark:text-red-400"
                      : "bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400"
                  } hover:scale-105 transition-all`}
                >
                  <Heart
                    className="w-4 h-4"
                    fill={isLiked ? "currentColor" : "none"}
                  />
                  <span>
                    {isLiked ? t.removeFromWishlist : t.addToWishlist}
                  </span>
                </button>
                <button
                  onClick={handleShare}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg border bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:scale-105 transition-all"
                >
                  <Share2 className="w-4 h-4" />
                  <span>{t.share}</span>
                </button>
              </div>

              {/* Specifications */}
              {product.specifications && (
                <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                    {t.specifications}
                  </h3>
                  <div className="space-y-3">
                    {Object.entries(product.specifications).map(
                      ([key, value]) => (
                        <div key={key} className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">
                            {key}:
                          </span>
                          <span className="text-gray-800 dark:text-white font-medium">
                            {value}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column - Pricing and Details */}
            <div>
              {/* Price Section */}
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {t.currentPrice}
                    </p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">
                      {formatPrice(lowestPrice)}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center bg-green-500 text-white px-3 py-1 rounded-full text-sm">
                      <span className="font-semibold">{product.rating}</span>
                      <Star className="w-4 h-4 ml-1 fill-current" />
                    </div>
                  </div>
                </div>

                {/* Price Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {t.lowestEver}
                    </p>
                    <p className="font-semibold text-green-600 dark:text-green-400">
                      {formatPrice(lowestPrice)}
                    </p>
                  </div>
                  <div className="text-center p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {t.highestEver}
                    </p>
                    <p className="font-semibold text-red-600 dark:text-red-400">
                      {formatPrice(highestPrice)}
                    </p>
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.madeInIndia && (
                    <span className="inline-flex items-center text-xs bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 px-3 py-1 rounded-full">
                      🇮🇳 {t.madeInIndia}
                    </span>
                  )}
                  <span className="inline-flex items-center text-xs bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full">
                    <Shield className="w-3 h-3 mr-1" />
                    {t.genuine}
                  </span>
                  {bestRetailer.price >= 10000 && (
                    <span className="inline-flex items-center text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full">
                      <CreditCard className="w-3 h-3 mr-1" />
                      {t.emiFrom}{" "}
                      {formatPrice(Math.round(bestRetailer.price / 12))}
                      {t.perMonth}
                    </span>
                  )}
                </div>

                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {t.gstIncluded}
                </p>
              </div>

              {/* Price History Chart */}
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 mb-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                  {t.priceHistory}
                </h3>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis
                        tickFormatter={(value) =>
                          `₹${(value / 1000).toFixed(0)}K`
                        }
                      />
                      <Tooltip
                        formatter={(value) => [
                          formatPrice(Number(value)),
                          t.price,
                        ]}
                        labelFormatter={(label) => `Date: ${label}`}
                      />
                      <Line
                        type="monotone"
                        dataKey="price"
                        stroke="#3B82F6"
                        strokeWidth={2}
                        dot={{ fill: "#3B82F6", strokeWidth: 2, r: 4 }}
                        activeDot={{ r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Retailer Comparison */}
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                  {t.compareRetailers}
                </h3>
                <div className="space-y-4">
                  {product.retailers
                    .sort((a, b) => a.price - b.price)
                    .map((retailer, index) => (
                      <div
                        key={index}
                        className={`p-4 rounded-lg border ${
                          retailer.price === lowestPrice
                            ? "border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20"
                            : "border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <span className="font-semibold text-gray-800 dark:text-white">
                              {retailer.name}
                            </span>
                            {retailer.price === lowestPrice && (
                              <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                                {t.bestDeal}
                              </span>
                            )}
                          </div>
                          <div className="text-right">
                            <p className="text-xl font-bold text-gray-900 dark:text-white">
                              {formatPrice(retailer.price)}
                            </p>
                            {retailer.originalPrice &&
                              retailer.originalPrice > retailer.price && (
                                <p className="text-sm text-gray-500 line-through">
                                  {formatPrice(retailer.originalPrice)}
                                </p>
                              )}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                          <div>
                            <span className="text-gray-600 dark:text-gray-400">
                              {t.rating}:{" "}
                            </span>
                            <span className="font-medium">
                              {retailer.rating} ⭐
                            </span>
                          </div>
                          <div>
                            <span className="text-gray-600 dark:text-gray-400">
                              {t.delivery}:{" "}
                            </span>
                            <span className="font-medium">
                              {retailer.deliveryInfo}
                            </span>
                          </div>
                        </div>

                        {/* Offers */}
                        <div className="flex flex-wrap gap-2 mb-3">
                          {retailer.cashback && (
                            <span className="inline-flex items-center text-xs bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-2 py-1 rounded">
                              <IndianRupee className="w-3 h-3 mr-1" />
                              {t.cashback}
                            </span>
                          )}
                          {retailer.bankOffers &&
                            retailer.bankOffers.length > 0 && (
                              <span className="inline-flex items-center text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">
                                <CreditCard className="w-3 h-3 mr-1" />
                                {t.bankOffer}
                              </span>
                            )}
                          {retailer.festiveOffer && (
                            <span className="inline-flex items-center text-xs bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 px-2 py-1 rounded">
                              <Gift className="w-3 h-3 mr-1" />
                              {t.festiveOffer}
                            </span>
                          )}
                        </div>

                        <button
                          onClick={() => window.open(retailer.url, "_blank")}
                          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-all flex items-center justify-center space-x-2"
                        >
                          <span>{t.viewDeal}</span>
                          <ExternalLink className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
