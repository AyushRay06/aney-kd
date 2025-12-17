# PriceWala - India's Price Comparison Platform

A comprehensive product price comparison website focused on the Indian market, built with Next.js 15, TypeScript, and Tailwind CSS.

## 🌟 Features

### Core Functionality

- **Multi-retailer Price Comparison**: Compare prices from Amazon.in, Flipkart, Myntra, Snapdeal, Ajio, Croma, Reliance Digital, Meesho, Nykaa, and Paytm Mall
- **Indian Market Focused**: All prices in Indian Rupees (₹) with proper formatting
- **Smart Search**: Fuzzy search with typo tolerance and "Did you mean?" suggestions
- **Product Categories**: Electronics, Fashion, Home & Kitchen, Personal Care, Books, Sports & Fitness, Mobile Accessories

### Indian Market Specific Features

- **EMI Information**: Display EMI availability for products above ₹10,000
- **Bank Offers**: Show offers from HDFC, SBI, ICICI and other Indian banks
- **Cashback Offers**: Highlight cashback opportunities from different retailers
- **Made in India Badge**: Special highlighting for Indian-made products
- **Delivery Information**: Metro vs tier-2 city delivery estimates
- **GST Information**: Tax details and compliance information
- **Festive Sale Badges**: Special offers during Indian festivals

### User Experience

- **Bilingual Support**: English and Hindi language toggle
- **Dark Mode**: Complete dark/light theme support
- **Price History**: 30-day price tracking with interactive charts
- **Product Details**: Comprehensive specification comparison
- **Social Sharing**: WhatsApp, Facebook, Twitter integration
- **Recently Viewed**: Track user browsing history
- **Wishlist**: Save favorite products
- **Mobile Responsive**: Optimized for all device sizes

## 🛒 Product Database

The application includes a comprehensive database of 100+ real Indian market products across categories like Electronics (iPhones, Samsung Galaxy, OnePlus, laptops), Fashion (Zara, H&M, Allen Solly, Nike), Home & Kitchen (Prestige appliances), Personal Care (Lakmé, Maybelline), Books, Sports & Fitness, and Mobile Accessories.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd anena
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🏗️ Project Structure

```
anena/
├── app/                         # Next.js app directory
│   ├── api/placeholder/         # SVG placeholder image API
│   ├── globals.css             # Global styles and utilities
│   ├── layout.tsx              # Root layout with metadata
│   └── page.tsx                # Main application page
├── components/                 # React components
│   ├── ui/                     # Utility components
│   ├── Header.tsx              # Navigation and search
│   ├── HeroSection.tsx         # Landing page hero
│   ├── CategoriesSection.tsx   # Product categories
│   ├── ProductCard.tsx         # Product display card
│   ├── ProductDetailModal.tsx  # Detailed product view
│   └── Footer.tsx              # Site footer
├── lib/                        # Utilities and data
│   ├── types.ts               # TypeScript interfaces
│   ├── products.ts            # Product database and utilities
│   └── utils.ts               # Helper functions
└── public/                    # Static assets
```

## 🎨 Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS v4 with custom utilities
- **Icons**: Lucide React for consistent iconography
- **Charts**: Recharts for price history visualization
- **State Management**: React hooks for local state

## 📱 Key Features

### Search & Discovery

- Fuzzy search with typo tolerance
- Category-based browsing
- Trending products carousel
- Best deals highlighting
- Price history charts

### Indian Market Focus

- Prices in Indian Rupees (₹)
- EMI availability for products >₹10,000
- Bank offers (HDFC, SBI, ICICI)
- "Made in India" product badges
- Festive sale indicators
- GST information display

### User Interface

- Bilingual support (English/Hindi)
- Dark mode toggle
- Responsive design
- Product comparison modal
- Social sharing integration
- Wishlist functionality

## 🚀 Deployment

The application is optimized for deployment on Vercel, Netlify, or Railway.

### Build Commands

```bash
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Code linting
```

## 🔧 Configuration

The `next.config.ts` file includes:

- Image optimization settings
- Local pattern matching for placeholder images
- SVG support configuration
- Remote pattern allowlisting

## 📊 Performance Features

- Automatic image optimization
- Code splitting and lazy loading
- Responsive image serving
- Optimized bundle sizes
- Core Web Vitals optimization

---

**Made with ❤️ in India for Indian shoppers** 🇮🇳
