"use client";

import { X, Heart, ExternalLink, Trash2 } from "lucide-react";
import { useWishlist } from "@/lib/contexts/WishlistContext";
import { Language } from "@/lib/types";
import { formatPrice } from "@/lib/products";

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onProductClick: (product: any) => void;
}

const translations = {
  en: {
    title: "My Wishlist",
    empty: "Your wishlist is empty",
    emptyDesc: "Add products to your wishlist to save them for later",
    removeFromWishlist: "Remove from wishlist",
    viewDetails: "View Details",
    startShopping: "Start Shopping",
    items: (count: number) => `${count} item${count === 1 ? "" : "s"}`,
  },
  hi: {
    title: "मेरी इच्छा सूची",
    empty: "आपकी इच्छा सूची खाली है",
    emptyDesc:
      "बाद के लिए उत्पादों को सहेजने के लिए अपनी इच्छा सूची में जोड़ें",
    removeFromWishlist: "इच्छा सूची से हटाएं",
    viewDetails: "विवरण देखें",
    startShopping: "खरीदारी शुरू करें",
    items: (count: number) => `${count} आइटम`,
  },
};

export default function WishlistModal({
  isOpen,
  onClose,
  language,
  onProductClick,
}: WishlistModalProps) {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const t = translations[language];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden border border-white/20 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10 backdrop-blur-sm">
          <div className="flex items-center space-x-3">
            <Heart className="w-6 h-6 text-red-500" />
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {t.title}
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {t.items(wishlistItems.length)}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-120px)]">
          {wishlistItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 px-6">
              <Heart className="w-16 h-16 text-gray-300 dark:text-gray-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {t.empty}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-center mb-6 max-w-sm">
                {t.emptyDesc}
              </p>
              <button
                onClick={onClose}
                className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-all"
              >
                {t.startShopping}
              </button>
            </div>
          ) : (
            <div className="p-6">
              <div className="grid gap-4">
                {wishlistItems.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center space-x-4 p-4 border border-white/20 dark:border-white/10 rounded-lg hover:shadow-lg hover:bg-white/10 dark:hover:bg-white/5 transition-all backdrop-blur-sm"
                  >
                    {/* Product Image */}
                    <div className="shrink-0">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                        {product.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                        {product.category}
                      </p>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-lg font-bold text-gray-900 dark:text-white">
                          {formatPrice(
                            Math.min(...product.retailers.map((r) => r.price))
                          )}
                        </span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          from {product.retailers.length} store
                          {product.retailers.length > 1 ? "s" : ""}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {
                          onProductClick(product);
                          onClose();
                        }}
                        className="flex items-center space-x-1 bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-all text-sm"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span className="hidden sm:inline">
                          {t.viewDetails}
                        </span>
                      </button>
                      <button
                        onClick={() => removeFromWishlist(product.id)}
                        className="flex items-center justify-center w-8 h-8 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
                        title={t.removeFromWishlist}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
