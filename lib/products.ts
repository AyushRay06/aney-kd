import { Product } from "./types";

// Generate price history for the last 30 days
const generatePriceHistory = (basePrice: number) => {
  const history = [];
  const today = new Date();

  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);

    // Add some realistic price variation (±5-15%)
    const variation = (Math.random() - 0.5) * 0.3; // ±15%
    const price = Math.round(basePrice * (1 + variation));

    history.push({
      date: date.toISOString().split("T")[0],
      price,
    });
  }

  return history;
};

export const productsDatabase: Product[] = [
  // Electronics - Smartphones (Premium)
  {
    id: "iphone-15-128gb",
    name: "Apple iPhone 15 128GB",
    category: "Electronics",
    image: "/api/placeholder/300/300?text=iPhone+15",
    rating: 4.5,
    reviewCount: 12543,
    madeInIndia: false,
    specifications: {
      Storage: "128GB",
      RAM: "6GB",
      Display: "6.1-inch Super Retina XDR",
      Camera: "48MP Main + 12MP Ultra Wide",
      Processor: "A16 Bionic",
    },
    priceHistory: generatePriceHistory(69900),
    retailers: [
      {
        name: "Amazon.in",
        price: 69900,
        originalPrice: 79900,
        url: "#",
        rating: 4.2,
        inStock: true,
        deliveryInfo: "Free delivery by tomorrow",
        emiAvailable: true,
        cashback: "₹2000 cashback with Amazon Pay ICICI Card",
        bankOffers: ["10% off with HDFC cards up to ₹1500", "No Cost EMI"],
        festiveOffer: "₹5000 Republic Day discount",
      },
      {
        name: "Flipkart",
        price: 71999,
        originalPrice: 79900,
        url: "#",
        rating: 4.3,
        inStock: true,
        deliveryInfo: "Free delivery in 2-3 days",
        emiAvailable: true,
        cashback: "₹1500 SuperCoin cashback",
        bankOffers: ["₹2000 off with Axis Bank cards", "No Cost EMI available"],
      },
      {
        name: "Croma",
        price: 73500,
        originalPrice: 79900,
        url: "#",
        rating: 4.1,
        inStock: true,
        deliveryInfo: "Same day delivery in select cities",
        emiAvailable: true,
        bankOffers: ["5% off with Croma cards"],
      },
      {
        name: "Reliance Digital",
        price: 74900,
        url: "#",
        rating: 4.0,
        inStock: true,
        deliveryInfo: "Free delivery in 3-4 days",
        emiAvailable: true,
        bankOffers: ["₹1000 off with RD cards"],
      },
    ],
  },
  {
    id: "samsung-galaxy-s24",
    name: "Samsung Galaxy S24 5G 256GB",
    category: "Electronics",
    image: "/api/placeholder/300/300?text=Galaxy+S24",
    rating: 4.4,
    reviewCount: 8932,
    madeInIndia: true,
    specifications: {
      Storage: "256GB",
      RAM: "8GB",
      Display: "6.2-inch Dynamic AMOLED 2X",
      Camera: "50MP Triple Camera",
      Processor: "Exynos 2400",
    },
    priceHistory: generatePriceHistory(74999),
    retailers: [
      {
        name: "Samsung Store",
        price: 74999,
        originalPrice: 84999,
        url: "#",
        rating: 4.5,
        inStock: true,
        deliveryInfo: "Free delivery by tomorrow",
        emiAvailable: true,
        cashback: "₹3000 Samsung Pay cashback",
        bankOffers: ["₹2500 off with Samsung cards"],
        festiveOffer: "Free Galaxy Buds worth ₹12999",
      },
      {
        name: "Amazon.in",
        price: 76499,
        originalPrice: 84999,
        url: "#",
        rating: 4.3,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        emiAvailable: true,
        cashback: "₹2000 Amazon Pay cashback",
      },
      {
        name: "Flipkart",
        price: 77999,
        url: "#",
        rating: 4.2,
        inStock: true,
        deliveryInfo: "Free delivery in 2 days",
        emiAvailable: true,
      },
    ],
  },
  {
    id: "oneplus-12-256gb",
    name: "OnePlus 12 5G 256GB",
    category: "Electronics",
    image: "/api/placeholder/300/300?text=OnePlus+12",
    rating: 4.3,
    reviewCount: 6754,
    madeInIndia: false,
    specifications: {
      Storage: "256GB",
      RAM: "12GB",
      Display: "6.82-inch ProXDR",
      Camera: "50MP Hasselblad Triple Camera",
      Processor: "Snapdragon 8 Gen 3",
    },
    priceHistory: generatePriceHistory(64999),
    retailers: [
      {
        name: "OnePlus Store",
        price: 64999,
        originalPrice: 69999,
        url: "#",
        rating: 4.4,
        inStock: true,
        deliveryInfo: "Free express delivery",
        emiAvailable: true,
        cashback: "₹2000 Red Cable Club points",
      },
      {
        name: "Amazon.in",
        price: 66499,
        url: "#",
        rating: 4.2,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        emiAvailable: true,
      },
    ],
  },

  // Electronics - Laptops
  {
    id: "macbook-air-m3",
    name: "Apple MacBook Air M3 13-inch 256GB",
    category: "Electronics",
    image: "/api/placeholder/300/300?text=MacBook+Air+M3",
    rating: 4.6,
    reviewCount: 4321,
    madeInIndia: false,
    specifications: {
      Storage: "256GB SSD",
      RAM: "8GB Unified Memory",
      Display: "13.6-inch Liquid Retina",
      Processor: "Apple M3 Chip",
      Battery: "Up to 18 hours",
    },
    priceHistory: generatePriceHistory(114900),
    retailers: [
      {
        name: "Apple Store",
        price: 114900,
        url: "#",
        rating: 4.7,
        inStock: true,
        deliveryInfo: "Free delivery in 2-3 days",
        emiAvailable: true,
        bankOffers: ["No Cost EMI with select banks"],
      },
      {
        name: "Amazon.in",
        price: 112900,
        originalPrice: 114900,
        url: "#",
        rating: 4.5,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        emiAvailable: true,
        cashback: "₹3000 Amazon Pay cashback",
      },
      {
        name: "Flipkart",
        price: 113500,
        url: "#",
        rating: 4.4,
        inStock: true,
        deliveryInfo: "Free delivery in 2 days",
        emiAvailable: true,
      },
      {
        name: "Croma",
        price: 115900,
        url: "#",
        rating: 4.2,
        inStock: true,
        deliveryInfo: "Same day delivery available",
        emiAvailable: true,
      },
    ],
  },
  {
    id: "dell-xps-13",
    name: "Dell XPS 13 Intel i7 16GB 512GB",
    category: "Electronics",
    image: "/api/placeholder/300/300?text=Dell+XPS+13",
    rating: 4.4,
    reviewCount: 2876,
    madeInIndia: false,
    specifications: {
      Storage: "512GB SSD",
      RAM: "16GB",
      Display: "13.4-inch FHD+",
      Processor: "Intel Core i7-1360P",
      Graphics: "Intel Iris Xe",
    },
    priceHistory: generatePriceHistory(129999),
    retailers: [
      {
        name: "Dell Store",
        price: 129999,
        originalPrice: 139999,
        url: "#",
        rating: 4.5,
        inStock: true,
        deliveryInfo: "Free delivery in 3-5 days",
        emiAvailable: true,
        cashback: "₹5000 Dell rewards",
      },
      {
        name: "Amazon.in",
        price: 131999,
        url: "#",
        rating: 4.3,
        inStock: true,
        deliveryInfo: "Free delivery in 2 days",
        emiAvailable: true,
      },
    ],
  },

  // Electronics - Earbuds & Audio
  {
    id: "airpods-pro-2nd-gen",
    name: "Apple AirPods Pro (2nd Gen) with MagSafe",
    category: "Electronics",
    image: "/api/placeholder/300/300?text=AirPods+Pro",
    rating: 4.5,
    reviewCount: 9876,
    madeInIndia: false,
    specifications: {
      Type: "True Wireless Earbuds",
      Battery: "Up to 30 hours with case",
      Connectivity: "Bluetooth 5.3",
      Features: "Active Noise Cancellation, Spatial Audio",
    },
    priceHistory: generatePriceHistory(26900),
    retailers: [
      {
        name: "Apple Store",
        price: 26900,
        url: "#",
        rating: 4.6,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        emiAvailable: true,
      },
      {
        name: "Amazon.in",
        price: 25400,
        originalPrice: 26900,
        url: "#",
        rating: 4.4,
        inStock: true,
        deliveryInfo: "Free delivery today",
        emiAvailable: true,
        cashback: "₹1000 Amazon Pay cashback",
      },
      {
        name: "Flipkart",
        price: 25999,
        url: "#",
        rating: 4.3,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        emiAvailable: true,
      },
    ],
  },
  {
    id: "boat-airdopes-141",
    name: "boAt Airdopes 141 Bluetooth TWS Earbuds",
    category: "Electronics",
    image: "/api/placeholder/300/300?text=boAt+Airdopes+141",
    rating: 4.2,
    reviewCount: 45672,
    madeInIndia: true,
    specifications: {
      Type: "True Wireless Earbuds",
      Battery: "42 Hours Playback",
      Connectivity: "Bluetooth v5.0",
      Features: "IPX4 Water Resistance, Instant Voice Assistant",
    },
    priceHistory: generatePriceHistory(1299),
    retailers: [
      {
        name: "boAt Store",
        price: 1299,
        originalPrice: 2990,
        url: "#",
        rating: 4.3,
        inStock: true,
        deliveryInfo: "Free delivery in 3-4 days",
        cashback: "boAt coins worth ₹100",
      },
      {
        name: "Amazon.in",
        price: 1399,
        originalPrice: 2990,
        url: "#",
        rating: 4.2,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        cashback: "₹50 Amazon Pay cashback",
      },
      {
        name: "Flipkart",
        price: 1449,
        originalPrice: 2990,
        url: "#",
        rating: 4.1,
        inStock: true,
        deliveryInfo: "Free delivery in 2 days",
      },
      {
        name: "Myntra",
        price: 1599,
        originalPrice: 2990,
        url: "#",
        rating: 4.0,
        inStock: true,
        deliveryInfo: "Free delivery in 3-5 days",
      },
    ],
  },

  // Fashion - Clothing
  {
    id: "zara-mens-jacket",
    name: "Zara Men's Denim Jacket - Classic Fit",
    category: "Fashion",
    image: "/api/placeholder/300/300?text=Zara+Denim+Jacket",
    rating: 4.3,
    reviewCount: 1234,
    madeInIndia: false,
    specifications: {
      Material: "100% Cotton Denim",
      Fit: "Classic Fit",
      Care: "Machine Washable",
      Sizes: "S, M, L, XL, XXL",
    },
    priceHistory: generatePriceHistory(3990),
    retailers: [
      {
        name: "Zara",
        price: 3990,
        url: "#",
        rating: 4.4,
        inStock: true,
        deliveryInfo: "Free delivery on orders above ₹1990",
      },
      {
        name: "Myntra",
        price: 4190,
        originalPrice: 4990,
        url: "#",
        rating: 4.2,
        inStock: true,
        deliveryInfo: "Free delivery on orders above ₹799",
        festiveOffer: "Extra 20% off on Republic Day",
      },
      {
        name: "Ajio",
        price: 4290,
        originalPrice: 4990,
        url: "#",
        rating: 4.1,
        inStock: true,
        deliveryInfo: "Free delivery on orders above ₹999",
      },
    ],
  },
  {
    id: "allen-solly-shirt",
    name: "Allen Solly Men's Slim Fit Cotton Shirt",
    category: "Fashion",
    image: "/api/placeholder/300/300?text=Allen+Solly+Shirt",
    rating: 4.4,
    reviewCount: 3456,
    madeInIndia: true,
    specifications: {
      Material: "100% Cotton",
      Fit: "Slim Fit",
      Pattern: "Solid",
      Collar: "Spread Collar",
    },
    priceHistory: generatePriceHistory(1499),
    retailers: [
      {
        name: "Allen Solly",
        price: 1499,
        originalPrice: 2499,
        url: "#",
        rating: 4.5,
        inStock: true,
        deliveryInfo: "Free delivery on orders above ₹999",
      },
      {
        name: "Myntra",
        price: 1299,
        originalPrice: 2499,
        url: "#",
        rating: 4.3,
        inStock: true,
        deliveryInfo: "Free delivery on orders above ₹799",
        cashback: "Myntra Insider points worth ₹50",
      },
      {
        name: "Amazon.in",
        price: 1399,
        originalPrice: 2499,
        url: "#",
        rating: 4.2,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
      },
      {
        name: "Flipkart",
        price: 1449,
        originalPrice: 2499,
        url: "#",
        rating: 4.1,
        inStock: true,
        deliveryInfo: "Free delivery in 2 days",
      },
    ],
  },

  // Fashion - Footwear
  {
    id: "nike-air-max-270",
    name: "Nike Air Max 270 Men's Running Shoes",
    category: "Fashion",
    image: "/api/placeholder/300/300?text=Nike+Air+Max+270",
    rating: 4.5,
    reviewCount: 2187,
    madeInIndia: false,
    specifications: {
      Upper: "Mesh and synthetic materials",
      Sole: "Rubber with Air Max cushioning",
      Closure: "Lace-up",
      Sizes: "UK 6-12",
    },
    priceHistory: generatePriceHistory(12995),
    retailers: [
      {
        name: "Nike",
        price: 12995,
        url: "#",
        rating: 4.6,
        inStock: true,
        deliveryInfo: "Free delivery on orders above ₹2500",
        emiAvailable: true,
      },
      {
        name: "Amazon.in",
        price: 11995,
        originalPrice: 12995,
        url: "#",
        rating: 4.4,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        emiAvailable: true,
        cashback: "₹500 Amazon Pay cashback",
      },
      {
        name: "Flipkart",
        price: 12195,
        originalPrice: 12995,
        url: "#",
        rating: 4.3,
        inStock: true,
        deliveryInfo: "Free delivery in 2 days",
        emiAvailable: true,
      },
      {
        name: "Myntra",
        price: 12495,
        originalPrice: 12995,
        url: "#",
        rating: 4.2,
        inStock: true,
        deliveryInfo: "Free delivery on orders above ₹799",
        emiAvailable: true,
      },
    ],
  },

  // Personal Care
  {
    id: "lakme-foundation",
    name: "Lakmé Absolute Perfect Radiance Foundation",
    category: "Personal Care",
    image: "/api/placeholder/300/300?text=Lakme+Foundation",
    rating: 4.2,
    reviewCount: 5643,
    madeInIndia: true,
    specifications: {
      Type: "Liquid Foundation",
      Coverage: "Medium to Full",
      Finish: "Radiant",
      "Shade Range": "Multiple shades available",
    },
    priceHistory: generatePriceHistory(825),
    retailers: [
      {
        name: "Nykaa",
        price: 825,
        originalPrice: 975,
        url: "#",
        rating: 4.3,
        inStock: true,
        deliveryInfo: "Free delivery on orders above ₹499",
        cashback: "Nykaa Reward Points worth ₹25",
      },
      {
        name: "Amazon.in",
        price: 799,
        originalPrice: 975,
        url: "#",
        rating: 4.2,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        cashback: "₹30 Amazon Pay cashback",
      },
      {
        name: "Flipkart",
        price: 849,
        originalPrice: 975,
        url: "#",
        rating: 4.1,
        inStock: true,
        deliveryInfo: "Free delivery in 2 days",
      },
      {
        name: "Myntra",
        price: 869,
        originalPrice: 975,
        url: "#",
        rating: 4.0,
        inStock: true,
        deliveryInfo: "Free delivery on orders above ₹799",
      },
    ],
  },

  // Home & Kitchen
  {
    id: "prestige-pressure-cooker",
    name: "Prestige Deluxe Alpha Pressure Cooker 5L",
    category: "Home & Kitchen",
    image: "/api/placeholder/300/300?text=Prestige+Cooker",
    rating: 4.4,
    reviewCount: 8765,
    madeInIndia: true,
    specifications: {
      Capacity: "5 Litres",
      Material: "Stainless Steel",
      Safety: "Controlled Gasket Release System",
      Warranty: "5 Years",
    },
    priceHistory: generatePriceHistory(2299),
    retailers: [
      {
        name: "Prestige Store",
        price: 2299,
        originalPrice: 3200,
        url: "#",
        rating: 4.5,
        inStock: true,
        deliveryInfo: "Free delivery in 3-5 days",
      },
      {
        name: "Amazon.in",
        price: 2199,
        originalPrice: 3200,
        url: "#",
        rating: 4.4,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        cashback: "₹100 Amazon Pay cashback",
      },
      {
        name: "Flipkart",
        price: 2249,
        originalPrice: 3200,
        url: "#",
        rating: 4.3,
        inStock: true,
        deliveryInfo: "Free delivery in 2 days",
      },
      {
        name: "Croma",
        price: 2399,
        originalPrice: 3200,
        url: "#",
        rating: 4.2,
        inStock: true,
        deliveryInfo: "Same day delivery available",
      },
    ],
  },

  // Books
  {
    id: "atomic-habits-book",
    name: "Atomic Habits by James Clear",
    category: "Books",
    image: "/api/placeholder/300/300?text=Atomic+Habits",
    rating: 4.7,
    reviewCount: 12456,
    madeInIndia: false,
    specifications: {
      Author: "James Clear",
      Publisher: "Penguin Random House",
      Language: "English",
      Pages: "320",
      Format: "Paperback",
    },
    priceHistory: generatePriceHistory(399),
    retailers: [
      {
        name: "Amazon.in",
        price: 399,
        originalPrice: 599,
        url: "#",
        rating: 4.7,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
      },
      {
        name: "Flipkart",
        price: 419,
        originalPrice: 599,
        url: "#",
        rating: 4.6,
        inStock: true,
        deliveryInfo: "Free delivery in 2 days",
      },
      {
        name: "Crossword",
        price: 449,
        originalPrice: 599,
        url: "#",
        rating: 4.5,
        inStock: true,
        deliveryInfo: "Free delivery on orders above ₹299",
      },
    ],
  },

  // Sports & Fitness
  {
    id: "yoga-mat-premium",
    name: "Strauss Yoga Mat 6mm Anti-Skid Exercise Mat",
    category: "Sports & Fitness",
    image: "/api/placeholder/300/300?text=Yoga+Mat",
    rating: 4.3,
    reviewCount: 3456,
    madeInIndia: true,
    specifications: {
      Thickness: "6mm",
      Material: "High Quality NBR Foam",
      Size: "183cm x 61cm",
      Features: "Anti-skid, Water-resistant",
    },
    priceHistory: generatePriceHistory(1199),
    retailers: [
      {
        name: "Amazon.in",
        price: 1199,
        originalPrice: 1999,
        url: "#",
        rating: 4.3,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        cashback: "₹50 Amazon Pay cashback",
      },
      {
        name: "Flipkart",
        price: 1249,
        originalPrice: 1999,
        url: "#",
        rating: 4.2,
        inStock: true,
        deliveryInfo: "Free delivery in 2 days",
      },
      {
        name: "Decathlon",
        price: 1399,
        originalPrice: 1999,
        url: "#",
        rating: 4.4,
        inStock: true,
        deliveryInfo: "Free store pickup available",
      },
    ],
  },

  // Mobile Accessories
  {
    id: "anker-power-bank",
    name: "Anker PowerCore 10000mAh Portable Charger",
    category: "Mobile Accessories",
    image: "/api/placeholder/300/300?text=Anker+PowerBank",
    rating: 4.5,
    reviewCount: 6789,
    madeInIndia: false,
    specifications: {
      Capacity: "10000mAh",
      Output: "12W PowerIQ Technology",
      Input: "Micro USB & USB-C",
      Ports: "2 USB-A ports",
    },
    priceHistory: generatePriceHistory(2299),
    retailers: [
      {
        name: "Amazon.in",
        price: 2299,
        originalPrice: 2999,
        url: "#",
        rating: 4.5,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        cashback: "₹100 Amazon Pay cashback",
      },
      {
        name: "Flipkart",
        price: 2399,
        originalPrice: 2999,
        url: "#",
        rating: 4.4,
        inStock: true,
        deliveryInfo: "Free delivery in 2 days",
      },
      {
        name: "Croma",
        price: 2499,
        originalPrice: 2999,
        url: "#",
        rating: 4.3,
        inStock: true,
        deliveryInfo: "Same day delivery available",
      },
    ],
  },

  // Additional Smartphones (Budget to Mid-range)
  {
    id: "redmi-note-13-pro",
    name: "Redmi Note 13 Pro 5G 8GB+128GB",
    category: "Electronics",
    image: "/api/placeholder/300/300?text=Redmi+Note+13+Pro",
    rating: 4.3,
    reviewCount: 15432,
    madeInIndia: true,
    specifications: {
      Storage: "128GB",
      RAM: "8GB",
      Display: "6.67-inch AMOLED",
      Camera: "200MP Triple Camera",
      Processor: "Snapdragon 7s Gen 2",
    },
    priceHistory: generatePriceHistory(24999),
    retailers: [
      {
        name: "Mi.com",
        price: 24999,
        originalPrice: 27999,
        url: "#",
        rating: 4.4,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        emiAvailable: true,
        cashback: "₹1000 Mi Credit",
      },
      {
        name: "Amazon.in",
        price: 25499,
        originalPrice: 27999,
        url: "#",
        rating: 4.3,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        emiAvailable: true,
        cashback: "₹800 Amazon Pay cashback",
      },
      {
        name: "Flipkart",
        price: 25999,
        url: "#",
        rating: 4.2,
        inStock: true,
        deliveryInfo: "Free delivery in 2 days",
        emiAvailable: true,
      },
    ],
  },
  {
    id: "vivo-v30-pro",
    name: "Vivo V30 Pro 5G 12GB+256GB",
    category: "Electronics",
    image: "/api/placeholder/300/300?text=Vivo+V30+Pro",
    rating: 4.2,
    reviewCount: 8765,
    madeInIndia: true,
    specifications: {
      Storage: "256GB",
      RAM: "12GB",
      Display: "6.78-inch AMOLED",
      Camera: "50MP Portrait Camera",
      Processor: "MediaTek Dimensity 8200",
    },
    priceHistory: generatePriceHistory(41999),
    retailers: [
      {
        name: "Vivo Store",
        price: 41999,
        originalPrice: 46999,
        url: "#",
        rating: 4.3,
        inStock: true,
        deliveryInfo: "Free delivery in 2-3 days",
        emiAvailable: true,
      },
      {
        name: "Amazon.in",
        price: 42999,
        url: "#",
        rating: 4.2,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        emiAvailable: true,
      },
    ],
  },
  {
    id: "oppo-reno-11",
    name: "OPPO Reno 11 5G 8GB+128GB",
    category: "Electronics",
    image: "/api/placeholder/300/300?text=OPPO+Reno+11",
    rating: 4.1,
    reviewCount: 6543,
    madeInIndia: true,
    specifications: {
      Storage: "128GB",
      RAM: "8GB",
      Display: "6.7-inch AMOLED",
      Camera: "50MP AI Portrait Camera",
      Processor: "MediaTek Dimensity 7050",
    },
    priceHistory: generatePriceHistory(32999),
    retailers: [
      {
        name: "OPPO Store",
        price: 32999,
        originalPrice: 35999,
        url: "#",
        rating: 4.2,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        emiAvailable: true,
      },
      {
        name: "Flipkart",
        price: 33499,
        url: "#",
        rating: 4.1,
        inStock: true,
        deliveryInfo: "Free delivery in 2 days",
        emiAvailable: true,
      },
    ],
  },

  // More Laptops & Computers
  {
    id: "hp-pavilion-15",
    name: "HP Pavilion 15 AMD Ryzen 5 8GB 512GB SSD",
    category: "Electronics",
    image: "/api/placeholder/300/300?text=HP+Pavilion+15",
    rating: 4.2,
    reviewCount: 4567,
    madeInIndia: false,
    specifications: {
      Storage: "512GB SSD",
      RAM: "8GB DDR4",
      Display: "15.6-inch FHD",
      Processor: "AMD Ryzen 5 7530U",
      Graphics: "AMD Radeon Graphics",
    },
    priceHistory: generatePriceHistory(54999),
    retailers: [
      {
        name: "HP Store",
        price: 54999,
        originalPrice: 62999,
        url: "#",
        rating: 4.3,
        inStock: true,
        deliveryInfo: "Free delivery in 3-5 days",
        emiAvailable: true,
      },
      {
        name: "Amazon.in",
        price: 52999,
        originalPrice: 62999,
        url: "#",
        rating: 4.2,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        emiAvailable: true,
        cashback: "₹2000 Amazon Pay cashback",
      },
    ],
  },
  {
    id: "lenovo-ideapad-3",
    name: "Lenovo IdeaPad 3 Intel i5 8GB 1TB HDD",
    category: "Electronics",
    image: "/api/placeholder/300/300?text=Lenovo+IdeaPad+3",
    rating: 4.1,
    reviewCount: 3456,
    madeInIndia: false,
    specifications: {
      Storage: "1TB HDD",
      RAM: "8GB DDR4",
      Display: "15.6-inch FHD",
      Processor: "Intel Core i5-1235U",
      Graphics: "Intel UHD Graphics",
    },
    priceHistory: generatePriceHistory(42999),
    retailers: [
      {
        name: "Lenovo Store",
        price: 42999,
        originalPrice: 48999,
        url: "#",
        rating: 4.2,
        inStock: true,
        deliveryInfo: "Free delivery in 3-5 days",
        emiAvailable: true,
      },
      {
        name: "Flipkart",
        price: 41999,
        originalPrice: 48999,
        url: "#",
        rating: 4.1,
        inStock: true,
        deliveryInfo: "Free delivery in 2 days",
        emiAvailable: true,
      },
    ],
  },

  // TVs & Entertainment
  {
    id: "samsung-55-4k-tv",
    name: "Samsung 55-inch Crystal 4K UHD Smart TV",
    category: "Electronics",
    image: "/api/placeholder/300/300?text=Samsung+55+4K+TV",
    rating: 4.4,
    reviewCount: 7890,
    madeInIndia: true,
    specifications: {
      "Screen Size": "55 inches",
      Resolution: "4K UHD (3840x2160)",
      "Smart TV": "Tizen OS",
      HDR: "HDR10+",
    },
    priceHistory: generatePriceHistory(42999),
    retailers: [
      {
        name: "Samsung Store",
        price: 42999,
        originalPrice: 52999,
        url: "#",
        rating: 4.5,
        inStock: true,
        deliveryInfo: "Free installation included",
        emiAvailable: true,
      },
      {
        name: "Amazon.in",
        price: 41999,
        originalPrice: 52999,
        url: "#",
        rating: 4.4,
        inStock: true,
        deliveryInfo: "Free delivery + installation",
        emiAvailable: true,
        cashback: "₹2000 Amazon Pay cashback",
      },
    ],
  },
  {
    id: "lg-43-smart-tv",
    name: "LG 43-inch Full HD Smart LED TV",
    category: "Electronics",
    image: "/api/placeholder/300/300?text=LG+43+Smart+TV",
    rating: 4.3,
    reviewCount: 5643,
    madeInIndia: true,
    specifications: {
      "Screen Size": "43 inches",
      Resolution: "Full HD (1920x1080)",
      "Smart TV": "webOS",
      Features: "Magic Remote, AI ThinQ",
    },
    priceHistory: generatePriceHistory(29999),
    retailers: [
      {
        name: "LG Store",
        price: 29999,
        originalPrice: 35999,
        url: "#",
        rating: 4.4,
        inStock: true,
        deliveryInfo: "Free installation",
        emiAvailable: true,
      },
      {
        name: "Flipkart",
        price: 28999,
        originalPrice: 35999,
        url: "#",
        rating: 4.3,
        inStock: true,
        deliveryInfo: "Free delivery + installation",
        emiAvailable: true,
      },
    ],
  },

  // Home Appliances
  {
    id: "whirlpool-washing-machine",
    name: "Whirlpool 7kg Fully Automatic Top Load Washing Machine",
    category: "Home & Kitchen",
    image: "/api/placeholder/300/300?text=Whirlpool+Washing+Machine",
    rating: 4.2,
    reviewCount: 6789,
    madeInIndia: true,
    specifications: {
      Capacity: "7 kg",
      Type: "Fully Automatic Top Load",
      Programs: "12 Wash Programs",
      Energy: "5 Star Rating",
    },
    priceHistory: generatePriceHistory(18999),
    retailers: [
      {
        name: "Whirlpool Store",
        price: 18999,
        originalPrice: 23999,
        url: "#",
        rating: 4.3,
        inStock: true,
        deliveryInfo: "Free installation included",
        emiAvailable: true,
      },
      {
        name: "Amazon.in",
        price: 17999,
        originalPrice: 23999,
        url: "#",
        rating: 4.2,
        inStock: true,
        deliveryInfo: "Free delivery + installation",
        emiAvailable: true,
        cashback: "₹1000 Amazon Pay cashback",
      },
    ],
  },
  {
    id: "lg-refrigerator-260l",
    name: "LG 260L 3 Star Frost Free Double Door Refrigerator",
    category: "Home & Kitchen",
    image: "/api/placeholder/300/300?text=LG+Refrigerator",
    rating: 4.3,
    reviewCount: 4567,
    madeInIndia: true,
    specifications: {
      Capacity: "260 Litres",
      Type: "Frost Free Double Door",
      "Energy Rating": "3 Star",
      Compressor: "Smart Inverter Compressor",
    },
    priceHistory: generatePriceHistory(24999),
    retailers: [
      {
        name: "LG Store",
        price: 24999,
        originalPrice: 32999,
        url: "#",
        rating: 4.4,
        inStock: true,
        deliveryInfo: "Free installation",
        emiAvailable: true,
      },
      {
        name: "Flipkart",
        price: 23999,
        originalPrice: 32999,
        url: "#",
        rating: 4.3,
        inStock: true,
        deliveryInfo: "Free delivery + installation",
        emiAvailable: true,
      },
    ],
  },

  // Fashion - More Clothing
  {
    id: "levis-mens-jeans",
    name: "Levi's Men's 511 Slim Fit Jeans",
    category: "Fashion",
    image: "/api/placeholder/300/300?text=Levis+511+Jeans",
    rating: 4.4,
    reviewCount: 8765,
    madeInIndia: false,
    specifications: {
      Material: "Cotton Blend",
      Fit: "Slim Fit",
      Wash: "Dark Blue",
      Sizes: "28-42 waist",
    },
    priceHistory: generatePriceHistory(2799),
    retailers: [
      {
        name: "Levi's Store",
        price: 2799,
        originalPrice: 3999,
        url: "#",
        rating: 4.5,
        inStock: true,
        deliveryInfo: "Free delivery on orders above ₹1999",
      },
      {
        name: "Amazon.in",
        price: 2599,
        originalPrice: 3999,
        url: "#",
        rating: 4.4,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        cashback: "₹100 Amazon Pay cashback",
      },
      {
        name: "Myntra",
        price: 2699,
        originalPrice: 3999,
        url: "#",
        rating: 4.3,
        inStock: true,
        deliveryInfo: "Free delivery on orders above ₹799",
      },
    ],
  },
  {
    id: "h&m-womens-dress",
    name: "H&M Women's Floral Print Midi Dress",
    category: "Fashion",
    image: "/api/placeholder/300/300?text=H&M+Midi+Dress",
    rating: 4.2,
    reviewCount: 3456,
    madeInIndia: false,
    specifications: {
      Material: "Polyester",
      Length: "Midi",
      Pattern: "Floral Print",
      Sizes: "XS to XL",
    },
    priceHistory: generatePriceHistory(1999),
    retailers: [
      {
        name: "H&M",
        price: 1999,
        originalPrice: 2999,
        url: "#",
        rating: 4.3,
        inStock: true,
        deliveryInfo: "Free delivery on orders above ₹1500",
      },
      {
        name: "Myntra",
        price: 2099,
        originalPrice: 2999,
        url: "#",
        rating: 4.2,
        inStock: true,
        deliveryInfo: "Free delivery on orders above ₹799",
      },
    ],
  },

  // Beauty & Personal Care
  {
    id: "loreal-shampoo",
    name: "L'Oréal Paris Total Repair 5 Shampoo 650ml",
    category: "Personal Care",
    image: "/api/placeholder/300/300?text=LOreal+Shampoo",
    rating: 4.2,
    reviewCount: 7890,
    madeInIndia: false,
    specifications: {
      Volume: "650ml",
      "Hair Type": "Damaged Hair",
      Benefits: "Repairs 5 signs of damage",
      Formula: "With Ceramide",
    },
    priceHistory: generatePriceHistory(399),
    retailers: [
      {
        name: "Nykaa",
        price: 399,
        originalPrice: 549,
        url: "#",
        rating: 4.3,
        inStock: true,
        deliveryInfo: "Free delivery on orders above ₹499",
        cashback: "Nykaa Reward Points",
      },
      {
        name: "Amazon.in",
        price: 379,
        originalPrice: 549,
        url: "#",
        rating: 4.2,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        cashback: "₹20 Amazon Pay cashback",
      },
    ],
  },
  {
    id: "dove-soap",
    name: "Dove Beauty Bar White 125g Pack of 4",
    category: "Personal Care",
    image: "/api/placeholder/300/300?text=Dove+Beauty+Bar",
    rating: 4.4,
    reviewCount: 12345,
    madeInIndia: true,
    specifications: {
      Weight: "125g x 4 bars",
      Type: "Beauty Bar",
      "Skin Type": "All skin types",
      Formula: "1/4 moisturizing cream",
    },
    priceHistory: generatePriceHistory(299),
    retailers: [
      {
        name: "Amazon.in",
        price: 299,
        originalPrice: 360,
        url: "#",
        rating: 4.4,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        cashback: "₹15 Amazon Pay cashback",
      },
      {
        name: "Flipkart",
        price: 309,
        originalPrice: 360,
        url: "#",
        rating: 4.3,
        inStock: true,
        deliveryInfo: "Free delivery in 2 days",
      },
    ],
  },

  // More Books
  {
    id: "ikigai-book",
    name: "Ikigai: The Japanese Secret to a Long and Happy Life",
    category: "Books",
    image: "/api/placeholder/300/300?text=Ikigai+Book",
    rating: 4.5,
    reviewCount: 8765,
    madeInIndia: false,
    specifications: {
      Author: "Hector Garcia & Francesc Miralles",
      Publisher: "Penguin Random House",
      Language: "English",
      Pages: "208",
      Format: "Paperback",
    },
    priceHistory: generatePriceHistory(299),
    retailers: [
      {
        name: "Amazon.in",
        price: 299,
        originalPrice: 399,
        url: "#",
        rating: 4.5,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
      },
      {
        name: "Flipkart",
        price: 319,
        originalPrice: 399,
        url: "#",
        rating: 4.4,
        inStock: true,
        deliveryInfo: "Free delivery in 2 days",
      },
    ],
  },

  // Kitchen Appliances
  {
    id: "bajaj-mixer-grinder",
    name: "Bajaj Rex DLX 750W Mixer Grinder with 3 Jars",
    category: "Home & Kitchen",
    image: "/api/placeholder/300/300?text=Bajaj+Mixer+Grinder",
    rating: 4.3,
    reviewCount: 9876,
    madeInIndia: true,
    specifications: {
      Power: "750 Watts",
      Jars: "3 Stainless Steel Jars",
      Speed: "3 Speed Control",
      Warranty: "2 Years",
    },
    priceHistory: generatePriceHistory(3299),
    retailers: [
      {
        name: "Bajaj Store",
        price: 3299,
        originalPrice: 4500,
        url: "#",
        rating: 4.4,
        inStock: true,
        deliveryInfo: "Free delivery in 3-5 days",
      },
      {
        name: "Amazon.in",
        price: 3099,
        originalPrice: 4500,
        url: "#",
        rating: 4.3,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        cashback: "₹150 Amazon Pay cashback",
      },
    ],
  },

  // Sports Equipment
  {
    id: "adidas-running-shoes",
    name: "Adidas Ultraboost 22 Men's Running Shoes",
    category: "Sports & Fitness",
    image: "/api/placeholder/300/300?text=Adidas+Ultraboost",
    rating: 4.5,
    reviewCount: 4567,
    madeInIndia: false,
    specifications: {
      Upper: "Primeknit textile",
      Sole: "Boost midsole",
      Closure: "Lace closure",
      Sizes: "UK 6-12",
    },
    priceHistory: generatePriceHistory(16999),
    retailers: [
      {
        name: "Adidas",
        price: 16999,
        originalPrice: 19999,
        url: "#",
        rating: 4.6,
        inStock: true,
        deliveryInfo: "Free delivery on orders above ₹1999",
        emiAvailable: true,
      },
      {
        name: "Amazon.in",
        price: 15999,
        originalPrice: 19999,
        url: "#",
        rating: 4.5,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        emiAvailable: true,
        cashback: "₹800 Amazon Pay cashback",
      },
    ],
  },

  // More Electronics
  {
    id: "sony-headphones-wh1000xm4",
    name: "Sony WH-1000XM4 Wireless Noise Canceling Headphones",
    category: "Electronics",
    image: "/api/placeholder/300/300?text=Sony+WH1000XM4",
    rating: 4.6,
    reviewCount: 6789,
    madeInIndia: false,
    specifications: {
      Type: "Over-ear Wireless",
      Battery: "30 hours",
      "Noise Canceling": "Industry-leading",
      Connectivity: "Bluetooth 5.0",
    },
    priceHistory: generatePriceHistory(24990),
    retailers: [
      {
        name: "Sony Store",
        price: 24990,
        originalPrice: 29990,
        url: "#",
        rating: 4.7,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        emiAvailable: true,
      },
      {
        name: "Amazon.in",
        price: 23990,
        originalPrice: 29990,
        url: "#",
        rating: 4.6,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        emiAvailable: true,
        cashback: "₹1200 Amazon Pay cashback",
      },
    ],
  },

  // Gaming
  {
    id: "ps5-console",
    name: "Sony PlayStation 5 Console",
    category: "Electronics",
    image: "/api/placeholder/300/300?text=PlayStation+5",
    rating: 4.8,
    reviewCount: 3456,
    madeInIndia: false,
    specifications: {
      Storage: "825GB SSD",
      CPU: "AMD Zen 2",
      GPU: "AMD RDNA 2",
      Resolution: "Up to 4K@120Hz",
    },
    priceHistory: generatePriceHistory(54990),
    retailers: [
      {
        name: "Sony Center",
        price: 54990,
        url: "#",
        rating: 4.8,
        inStock: false,
        deliveryInfo: "Currently out of stock",
        emiAvailable: true,
      },
      {
        name: "Amazon.in",
        price: 59990,
        url: "#",
        rating: 4.7,
        inStock: false,
        deliveryInfo: "Notify when available",
        emiAvailable: true,
      },
    ],
  },

  // Tablets
  {
    id: "ipad-air-5th-gen",
    name: "Apple iPad Air (5th Gen) 64GB Wi-Fi",
    category: "Electronics",
    image: "/api/placeholder/300/300?text=iPad+Air+5th+Gen",
    rating: 4.5,
    reviewCount: 2345,
    madeInIndia: false,
    specifications: {
      Storage: "64GB",
      Display: "10.9-inch Liquid Retina",
      Chip: "Apple M1",
      Camera: "12MP Wide camera",
    },
    priceHistory: generatePriceHistory(54900),
    retailers: [
      {
        name: "Apple Store",
        price: 54900,
        url: "#",
        rating: 4.6,
        inStock: true,
        deliveryInfo: "Free delivery in 2-3 days",
        emiAvailable: true,
      },
      {
        name: "Amazon.in",
        price: 52900,
        originalPrice: 54900,
        url: "#",
        rating: 4.5,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        emiAvailable: true,
        cashback: "₹2000 Amazon Pay cashback",
      },
    ],
  },

  // Watches
  {
    id: "apple-watch-series-9",
    name: "Apple Watch Series 9 GPS 45mm",
    category: "Electronics",
    image: "/api/placeholder/300/300?text=Apple+Watch+Series+9",
    rating: 4.4,
    reviewCount: 4567,
    madeInIndia: false,
    specifications: {
      Size: "45mm",
      Display: "Always-On Retina LTPO OLED",
      Chip: "S9 SiP",
      "Water Resistance": "50 metres",
    },
    priceHistory: generatePriceHistory(44900),
    retailers: [
      {
        name: "Apple Store",
        price: 44900,
        url: "#",
        rating: 4.5,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        emiAvailable: true,
      },
      {
        name: "Amazon.in",
        price: 43900,
        originalPrice: 44900,
        url: "#",
        rating: 4.4,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        emiAvailable: true,
        cashback: "₹1500 Amazon Pay cashback",
      },
    ],
  },

  // Air Conditioners
  {
    id: "daikin-1-5-ton-ac",
    name: "Daikin 1.5 Ton 3 Star Split Inverter AC",
    category: "Home & Kitchen",
    image: "/api/placeholder/300/300?text=Daikin+AC",
    rating: 4.3,
    reviewCount: 5432,
    madeInIndia: true,
    specifications: {
      Capacity: "1.5 Ton",
      "Energy Rating": "3 Star",
      Type: "Split Inverter",
      Refrigerant: "R32",
    },
    priceHistory: generatePriceHistory(32999),
    retailers: [
      {
        name: "Daikin Store",
        price: 32999,
        originalPrice: 42999,
        url: "#",
        rating: 4.4,
        inStock: true,
        deliveryInfo: "Free installation included",
        emiAvailable: true,
      },
      {
        name: "Amazon.in",
        price: 31999,
        originalPrice: 42999,
        url: "#",
        rating: 4.3,
        inStock: true,
        deliveryInfo: "Free delivery + installation",
        emiAvailable: true,
        cashback: "₹1500 Amazon Pay cashback",
      },
    ],
  },

  // More Fashion Items
  {
    id: "puma-sports-tshirt",
    name: "Puma Men's Dry Cell Sports T-Shirt",
    category: "Fashion",
    image: "/api/placeholder/300/300?text=Puma+Sports+Tshirt",
    rating: 4.2,
    reviewCount: 6789,
    madeInIndia: true,
    specifications: {
      Material: "Polyester",
      Fit: "Regular Fit",
      Technology: "dryCELL",
      Sizes: "S to XXL",
    },
    priceHistory: generatePriceHistory(1299),
    retailers: [
      {
        name: "Puma Store",
        price: 1299,
        originalPrice: 1999,
        url: "#",
        rating: 4.3,
        inStock: true,
        deliveryInfo: "Free delivery on orders above ₹1999",
      },
      {
        name: "Amazon.in",
        price: 1199,
        originalPrice: 1999,
        url: "#",
        rating: 4.2,
        inStock: true,
        deliveryInfo: "Free delivery tomorrow",
        cashback: "₹50 Amazon Pay cashback",
      },
      {
        name: "Myntra",
        price: 1249,
        originalPrice: 1999,
        url: "#",
        rating: 4.1,
        inStock: true,
        deliveryInfo: "Free delivery on orders above ₹799",
      },
    ],
  },
];

// Helper functions
export const getLowestPrice = (product: Product) => {
  return Math.min(...product.retailers.map((r) => r.price));
};

export const getHighestPrice = (product: Product) => {
  return Math.max(...product.retailers.map((r) => r.price));
};

export const getBestDealRetailer = (product: Product) => {
  return product.retailers.reduce((best, current) =>
    current.price < best.price ? current : best
  );
};

export const getPriceSavings = (product: Product) => {
  const lowest = getLowestPrice(product);
  const highest = getHighestPrice(product);
  return {
    amount: highest - lowest,
    percentage: Math.round(((highest - lowest) / highest) * 100),
  };
};

export const formatPrice = (price: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
};

export const searchProducts = (query: string, filters?: any) => {
  if (!query.trim()) return [];

  const searchTerm = query.toLowerCase();
  return productsDatabase.filter((product) => {
    const matchesName = product.name.toLowerCase().includes(searchTerm);
    const matchesCategory = product.category.toLowerCase().includes(searchTerm);
    const matchesBrand = product.name
      .split(" ")[0]
      .toLowerCase()
      .includes(searchTerm);

    let matchesFilters = true;
    if (filters) {
      if (filters.category && product.category !== filters.category) {
        matchesFilters = false;
      }
      if (filters.priceRange) {
        const lowestPrice = getLowestPrice(product);
        if (
          lowestPrice < filters.priceRange[0] ||
          lowestPrice > filters.priceRange[1]
        ) {
          matchesFilters = false;
        }
      }
      if (filters.rating && product.rating < filters.rating) {
        matchesFilters = false;
      }
    }

    return (matchesName || matchesCategory || matchesBrand) && matchesFilters;
  });
};

export const getProductsByCategory = (category: string) => {
  return productsDatabase.filter((product) => product.category === category);
};

export const getTrendingProducts = () => {
  // Return products sorted by review count (popularity)
  return [...productsDatabase]
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, 8);
};

export const getBestDeals = () => {
  // Return products with highest savings percentage
  return [...productsDatabase]
    .map((product) => ({
      ...product,
      savings: getPriceSavings(product),
    }))
    .filter((product) => product.savings.percentage > 20)
    .sort((a, b) => b.savings.percentage - a.savings.percentage)
    .slice(0, 6);
};
