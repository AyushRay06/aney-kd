"use client";

import { Search, BarChart3, ShoppingCart } from "lucide-react";
import { Language } from "@/lib/types";

interface HowItWorksSectionProps {
  language: Language;
}

const translations = {
  en: {
    title: "How It Works",
    subtitle: "Get the best deals in just 3 simple steps",
    step1Title: "Search Products",
    step1Desc:
      "Enter the product name, brand, or category you're looking for in our search bar.",
    step2Title: "Compare Prices",
    step2Desc:
      "View prices from all major retailers like Amazon, Flipkart, Myntra in one place.",
    step3Title: "Buy & Save",
    step3Desc:
      "Click on the best deal and get redirected to buy from your preferred retailer.",
    step1TitleHi: "उत्पाद खोजें",
    step1DescHi:
      "हमारे सर्च बार में प्रोडक्ट का नाम, ब्रांड या कैटगरी टाइप करें।",
    step2TitleHi: "कीमतों की तुलना करें",
    step2DescHi:
      "Amazon, Flipkart, Myntra जैसे सभी प्रमुख रिटेलर्स की कीमतें एक ही जगह देखें।",
    step3TitleHi: "खरीदें और बचाएं",
    step3DescHi:
      "सबसे अच्छे ऑफर पर क्लिक करें और अपने पसंदीदा रिटेलर से खरीदारी करें।",
  },
  hi: {
    title: "यह कैसे काम करता है",
    subtitle: "सिर्फ 3 आसान स्टेप्स में सबसे अच्छे डील्स पाएं",
    step1Title: "उत्पाद खोजें",
    step1Desc:
      "हमारे सर्च बार में प्रोडक्ट का नाम, ब्रांड या कैटगरी टाइप करें।",
    step2Title: "कीमतों की तुलना करें",
    step2Desc:
      "Amazon, Flipkart, Myntra जैसे सभी प्रमुख रिटेलर्स की कीमतें एक ही जगह देखें।",
    step3Title: "खरीदें और बचाएं",
    step3Desc:
      "सबसे अच्छे ऑफर पर क्लिक करें और अपने पसंदीदा रिटेलर से खरीदारी करें।",
    step1TitleHi: "उत्पाद खोजें",
    step1DescHi:
      "हमारे सर्च बार में प्रोडक्ट का नाम, ब्रांड या कैटगरी टाइप करें।",
    step2TitleHi: "कीमतों की तुलना करें",
    step2DescHi:
      "Amazon, Flipkart, Myntra जैसे सभी प्रमुख रिटेलर्स की कीमतें एक ही जगह देखें।",
    step3TitleHi: "खरीदें और बचाएं",
    step3DescHi:
      "सबसे अच्छे ऑफर पर क्लिक करें और अपने पसंदीदा रिटेलर से खरीदारी करें।",
  },
};

export default function HowItWorksSection({
  language,
}: HowItWorksSectionProps) {
  const t = translations[language];

  const steps = [
    {
      icon: Search,
      title: t.step1Title,
      description: t.step1Desc,
      bgColor: "bg-gray-100 dark:bg-gray-800",
      iconColor: "text-gray-700 dark:text-gray-300",
      number: "01",
    },
    {
      icon: BarChart3,
      title: t.step2Title,
      description: t.step2Desc,
      bgColor: "bg-gray-100 dark:bg-gray-800",
      iconColor: "text-gray-700 dark:text-gray-300",
      number: "02",
    },
    {
      icon: ShoppingCart,
      title: t.step3Title,
      description: t.step3Desc,
      bgColor: "bg-gray-100 dark:bg-gray-800",
      iconColor: "text-gray-700 dark:text-gray-300",
      number: "03",
    },
  ];

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            {t.title}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div key={index} className="relative">
                {/* Connector Line (desktop only) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-1/2 w-full h-0.5 bg-gray-300 dark:bg-gray-600 z-0">
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
                  </div>
                )}

                <div className="text-center relative z-10">
                  {/* Step Number */}
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-white dark:bg-gray-900 rounded-full shadow-lg mb-4 border-4 border-gray-100 dark:border-gray-700">
                    <span className="text-2xl font-bold text-gray-800 dark:text-white">
                      {step.number}
                    </span>
                  </div>

                  {/* Icon */}
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 ${step.bgColor} rounded-full mb-4`}
                  >
                    <IconComponent className={`w-8 h-8 ${step.iconColor}`} />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-sm mx-auto">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
