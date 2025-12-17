"use client";

import { Language } from "@/lib/types";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Heart,
} from "lucide-react";

interface FooterProps {
  language: Language;
}

const translations = {
  en: {
    tagline: "Find Best Deals Across India's Top Shopping Sites",
    quickLinks: "Quick Links",
    categories: "Categories",
    support: "Customer Support",
    company: "Company",
    followUs: "Follow Us",
    contact: "Contact Us",
    links: {
      howItWorks: "How It Works",
      bestDeals: "Best Deals",
      trending: "Trending Products",
      priceAlerts: "Price Alerts",
      mobileApp: "Mobile App",
    },
    categoryLinks: {
      electronics: "Electronics",
      fashion: "Fashion",
      homeKitchen: "Home & Kitchen",
      beauty: "Beauty & Personal Care",
      books: "Books",
      sports: "Sports & Fitness",
    },
    supportLinks: {
      helpCenter: "Help Center",
      contactUs: "Contact Us",
      faq: "FAQ",
      returnPolicy: "Return Policy",
      shipping: "Shipping Info",
    },
    companyLinks: {
      aboutUs: "About Us",
      careers: "Careers",
      press: "Press",
      blog: "Blog",
      partnerships: "Partnerships",
    },
    legalLinks: {
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      cookies: "Cookie Policy",
      disclaimer: "Disclaimer",
    },
    contactInfo: {
      email: "support@pricewala.com",
      phone: "+91 98765 43210",
      address: "Mumbai, Maharashtra, India",
    },
    gstInfo: "GST No: 27AABCU9603R1ZX",
    copyright: "© 2024 PriceWala. All rights reserved.",
    madeWith: "Made with",
    madeIn: "in India",
  },
  hi: {
    tagline: "भारत की शीर्ष शॉपिंग साइटों में सर्वोत्तम सौदे खोजें",
    quickLinks: "त्वरित लिंक",
    categories: "श्रेणियां",
    support: "ग्राहक सहायता",
    company: "कंपनी",
    followUs: "हमें फॉलो करें",
    contact: "संपर्क करें",
    links: {
      howItWorks: "यह कैसे काम करता है",
      bestDeals: "बेस्ट डील्स",
      trending: "ट्रेंडिंग प्रोडक्ट्स",
      priceAlerts: "प्राइस अलर्ट",
      mobileApp: "मोबाइल ऐप",
    },
    categoryLinks: {
      electronics: "इलेक्ट्रॉनिक्स",
      fashion: "फैशन",
      homeKitchen: "घर और रसोई",
      beauty: "सौंदर्य और व्यक्तिगत देखभाल",
      books: "किताबें",
      sports: "खेल और फिटनेस",
    },
    supportLinks: {
      helpCenter: "हेल्प सेंटर",
      contactUs: "संपर्क करें",
      faq: "FAQ",
      returnPolicy: "रिटर्न पॉलिसी",
      shipping: "शिपिंग जानकारी",
    },
    companyLinks: {
      aboutUs: "हमारे बारे में",
      careers: "करियर",
      press: "प्रेस",
      blog: "ब्लॉग",
      partnerships: "पार्टनरशिप",
    },
    legalLinks: {
      privacy: "गोपनीयता नीति",
      terms: "सेवा की शर्तें",
      cookies: "कुकी नीति",
      disclaimer: "अस्वीकरण",
    },
    contactInfo: {
      email: "support@pricewala.com",
      phone: "+91 98765 43210",
      address: "मुंबई, महाराष्ट्र, भारत",
    },
    gstInfo: "GST नं: 27AABCU9603R1ZX",
    copyright: "© 2024 PriceWala. सभी अधिकार सुरक्षित।",
    madeWith: "बनाया गया",
    madeIn: "भारत में",
  },
};

export default function Footer({ language }: FooterProps) {
  const t = translations[language];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-blue-600 text-white p-2 rounded-lg font-bold text-xl">
                  PW
                </div>
                <div>
                  <h3 className="text-xl font-bold">PriceWala</h3>
                </div>
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed">{t.tagline}</p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-blue-400" />
                  <span className="text-gray-400">{t.contactInfo.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-green-400" />
                  <span className="text-gray-400">{t.contactInfo.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-red-400" />
                  <span className="text-gray-400">{t.contactInfo.address}</span>
                </div>
              </div>

              {/* Social Media */}
              <div className="mt-6">
                <h4 className="font-semibold mb-3">{t.followUs}</h4>
                <div className="flex space-x-4">
                  <a
                    href="#"
                    className="text-gray-400 hover:text-blue-400 transition-colors"
                  >
                    <Facebook className="w-6 h-6" />
                  </a>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-blue-400 transition-colors"
                  >
                    <Twitter className="w-6 h-6" />
                  </a>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-pink-400 transition-colors"
                  >
                    <Instagram className="w-6 h-6" />
                  </a>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-red-400 transition-colors"
                  >
                    <Youtube className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">{t.quickLinks}</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {t.links.howItWorks}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {t.links.bestDeals}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {t.links.trending}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {t.links.priceAlerts}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {t.links.mobileApp}
                  </a>
                </li>
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h4 className="font-semibold mb-4">{t.categories}</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {t.categoryLinks.electronics}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {t.categoryLinks.fashion}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {t.categoryLinks.homeKitchen}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {t.categoryLinks.beauty}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {t.categoryLinks.books}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {t.categoryLinks.sports}
                  </a>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-semibold mb-4">{t.support}</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {t.supportLinks.helpCenter}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {t.supportLinks.contactUs}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {t.supportLinks.faq}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {t.supportLinks.returnPolicy}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {t.supportLinks.shipping}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <p className="text-gray-400 mb-1">{t.copyright}</p>
              <p className="text-sm text-gray-500">{t.gstInfo}</p>
            </div>

            <div className="flex items-center space-x-1 text-gray-400">
              <span>{t.madeWith}</span>
              <Heart className="w-4 h-4 text-red-400 fill-current" />
              <span>{t.madeIn}</span>
              <span className="ml-1">🇮🇳</span>
            </div>
          </div>

          {/* Legal Links */}
          <div className="mt-4 pt-4 border-t border-gray-800 text-center">
            <div className="flex flex-wrap justify-center space-x-6 text-sm">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                {t.legalLinks.privacy}
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                {t.legalLinks.terms}
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                {t.legalLinks.cookies}
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                {t.legalLinks.disclaimer}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
