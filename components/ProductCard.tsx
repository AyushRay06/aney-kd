"use client";

import { useState } from "react";
import { Product, Language } from "@/lib/types";
import { useWishlist } from "@/lib/contexts/WishlistContext";
import {
  formatPrice,
  getBestDealRetailer,
  getPriceSavings,
} from "@/lib/products";
import {
  Star,
  ExternalLink,
  Heart,
  Share2,
  Tag,
  Truck,
  CreditCard,
  Gift,
  IndianRupee,
} from "lucide-react";
import Image from "next/image";

interface ProductCardProps {
  product: Product;
  language: Language;
  onProductClick: (product: Product) => void;
}

const translations = {
  en: {
    bestDeal: "Best Deal",
    lowestPrice: "Lowest Price",
    save: "Save",
    emiAvailable: "EMI Available",
    madeInIndia: "Made in India",
    freeDelivery: "Free Delivery",
    cashback: "Cashback",
    bankOffer: "Bank Offer",
    festiveOffer: "Festive Sale",
    compareFrom: "Compare from",
    retailers: "retailers",
    ratings: "ratings",
    reviews: "reviews",
  },
  hi: {
    bestDeal: "सबसे अच्छा सौदा",
    lowestPrice: "सबसे कम कीमत",
    save: "बचाएं",
    emiAvailable: "EMI उपलब्ध",
    madeInIndia: "मेड इन इंडिया",
    freeDelivery: "मुफ्त डिलिवरी",
    cashback: "कैशबैक",
    bankOffer: "बैंक ऑफर",
    festiveOffer: "त्योहारी सेल",
    compareFrom: "तुलना करें",
    retailers: "दुकानदारों से",
    ratings: "रेटिंग",
    reviews: "समीक्षाएं",
  },
};

export default function ProductCard({
  product,
  language,
  onProductClick,
}: ProductCardProps) {
  const { wishlistItems, addToWishlist, removeFromWishlist, isInWishlist } =
    useWishlist();
  const isLiked = isInWishlist(product.id);
  const t = translations[language];
  const bestRetailer = getBestDealRetailer(product);
  const savings = getPriceSavings(product);
  const hasEMI = bestRetailer.price >= 10000;

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: `Check out this deal: ${
            product.name
          } starting from ${formatPrice(bestRetailer.price)}`,
          url: window.location.href,
        });
      } catch (err) {
        console.log("Share failed:", err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(
        `${product.name} - ${formatPrice(bestRetailer.price)} at ${
          bestRetailer.name
        }`
      );
    }
  };

  return (
    <div
      onClick={() => onProductClick(product)}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 dark:border-gray-700 overflow-hidden group hover:scale-[1.02]"
    >
      {/* Product Image */}
      <div className="relative overflow-hidden">
        <div className="aspect-square bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
          <Image
            src={product.image}
            alt={product.name}
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col space-y-1">
          {savings.percentage > 0 && (
            <span className="bg-gray-900 text-white text-xs px-2 py-1 rounded-full font-semibold">
              {t.save} {savings.percentage}%
            </span>
          )}
          {bestRetailer.price ===
            Math.min(...product.retailers.map((r) => r.price)) && (
            <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full font-semibold">
              {t.bestDeal}
            </span>
          )}
          {product.madeInIndia && (
            <span className="bg-gray-700 text-white text-xs px-2 py-1 rounded-full font-semibold flex items-center">
              🇮🇳 {t.madeInIndia}
            </span>
          )}
        </div>

        {/* Top right actions */}
        <div className="absolute top-2 right-2 flex space-x-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (isLiked) {
                removeFromWishlist(product.id);
              } else {
                addToWishlist(product);
              }
            }}
            className={`p-2 rounded-full ${
              isLiked ? "bg-red-500 text-white" : "bg-white/80 text-gray-600"
            } hover:scale-110 transition-all`}
          >
            <Heart
              className="w-4 h-4"
              fill={isLiked ? "currentColor" : "none"}
            />
          </button>
          <button
            onClick={handleShare}
            className="p-2 rounded-full bg-white/80 text-gray-600 hover:bg-white hover:scale-110 transition-all"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        {/* Product Name */}
        <h3 className="font-semibold text-gray-800 dark:text-white text-sm line-clamp-2 mb-2 min-h-10">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center space-x-1 mb-2">
          <div className="flex items-center bg-green-500 text-white px-2 py-1 rounded text-xs">
            <span className="font-semibold">{product.rating}</span>
            <Star className="w-3 h-3 ml-1 fill-current" />
          </div>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            ({product.reviewCount.toLocaleString("en-IN")} {t.reviews})
          </span>
        </div>

        {/* Price */}
        <div className="mb-3">
          <div className="flex items-baseline space-x-2">
            <span className="text-lg font-bold text-gray-900 dark:text-white">
              {formatPrice(bestRetailer.price)}
            </span>
            {bestRetailer.originalPrice &&
              bestRetailer.originalPrice > bestRetailer.price && (
                <span className="text-sm text-gray-500 line-through">
                  {formatPrice(bestRetailer.originalPrice)}
                </span>
              )}
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            {t.compareFrom} {product.retailers.length} {t.retailers}
          </p>
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-1 mb-3">
          {hasEMI && (
            <span className="inline-flex items-center text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2 py-1 rounded">
              <CreditCard className="w-3 h-3 mr-1" />
              {t.emiAvailable}
            </span>
          )}
          {bestRetailer.deliveryInfo.includes("Free") && (
            <span className="inline-flex items-center text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2 py-1 rounded">
              <Truck className="w-3 h-3 mr-1" />
              {t.freeDelivery}
            </span>
          )}
          {bestRetailer.cashback && (
            <span className="inline-flex items-center text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2 py-1 rounded">
              <IndianRupee className="w-3 h-3 mr-1" />
              {t.cashback}
            </span>
          )}
          {bestRetailer.festiveOffer && (
            <span className="inline-flex items-center text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2 py-1 rounded">
              <Gift className="w-3 h-3 mr-1" />
              {t.festiveOffer}
            </span>
          )}
        </div>

        {/* Best Retailer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <span className="text-xs text-gray-600 dark:text-gray-400">
              {t.lowestPrice} at
            </span>
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              {bestRetailer.name}
            </span>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="w-3 h-3 text-yellow-400 fill-current" />
            <span className="text-xs text-gray-600 dark:text-gray-400">
              {bestRetailer.rating}
            </span>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            window.open(bestRetailer.url, "_blank");
          }}
          className="w-full mt-3 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-all flex items-center justify-center space-x-1 font-medium"
        >
          <span>View Deal</span>
          <ExternalLink className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
