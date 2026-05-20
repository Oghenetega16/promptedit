"use client";

import React, { useState } from 'react';

export default function FAQ() {
  // 0 means the first item is open by default, mimicking the reference image
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What is PromptEdit.com?",
      answer: "PromptEdit is an all-in-one AI content creation platform that brings the world's most powerful AI models (Veo, Kling, ElevenLabs, etc.) into a single, seamless marketplace. You get access to premium generation tools without needing to manage multiple expensive subscriptions."
    },
    {
      question: "Can I use what I create for social media or commercial videos?",
      answer: "Yes, absolutely! All assets generated and downloaded through our platform come with a full commercial license, allowing you to use them safely in client work, advertisements, and monetized social media channels."
    },
    {
      question: "Is there a difference in quality between AI tools on PromptEdit.com and the same tool on the companies main website?",
      answer: "No difference at all. We integrate directly with the official enterprise APIs of these AI models. You get the exact same ultra-high-quality generation and rendering, just unified within our faster, more affordable workflow interface."
    },
    {
      question: "What is Content Creator Templates?",
      answer: "It is our exclusive, constantly updated library of high-retention video hooks, timeline templates, cinematic LUTs, and motion graphics. It is specifically designed to help modern digital creators edit faster and boost audience retention."
    },
    {
      question: "Do any limits apply to downloads?",
      answer: "Our Pay-As-You-Go plan uses a simple credit system for AI generations. However, if you are on our 'Save on Everything' subscription plan, your downloads from the Content Creator Templates Library are completely unlimited."
    },
    {
      question: "Will the templates work in my editing platform?",
      answer: "Yes! We provide native plugins, extensions, and standardized file formats that drop seamlessly into major NLEs including Adobe Premiere Pro, DaVinci Resolve, Final Cut Pro X, and After Effects."
    },
    {
      question: "Can I cancel at anytime?",
      answer: "Yes, there are no long-term contracts or hidden fees. You can easily cancel your subscription at any time directly from your billing dashboard with just two clicks."
    },
    {
      question: "What happens to the templates I've downloaded if I cancel?",
      answer: "Any assets, templates, or AI generations you downloaded while your account or subscription was active are yours to keep forever. The commercial licenses remain fully valid even after cancellation."
    }
  ];

  const toggleFAQ = (index: number) => {
    // If clicking the currently open item, close it. Otherwise, open the new one.
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-[#F8F9FB] py-24 lg:py-32 relative z-10 font-sans">
      <div className="max-w-[1200px] mx-auto px-6 grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
        
        {/* Left Column: Heading and Context */}
        <div className="lg:col-span-5 flex flex-col items-start lg:sticky lg:top-32">
          
          {/* Small Purple Badge */}
          <div className="flex items-center gap-2 text-[#7C3AED] font-semibold text-sm mb-6 bg-[#7C3AED]/10 px-3 py-1.5 rounded-md cursor-default">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 4h4v4H4V4zm6 0h4v4h-4V4zm6 0h4v4h-4V4zM4 10h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4zM4 16h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4z" />
            </svg>
            Frequently asked questions
          </div>
          
          {/* Main Heading with purple accent on "questions" */}
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight leading-[1.1] mb-6">
            Frequently asked <br />
            <span className="text-[#7C3AED]">questions</span>
          </h2>
          
          {/* Subtext */}
          <p className="text-gray-500 text-base md:text-lg leading-relaxed max-w-md">
            Find out everything you need to know about PromptEdit. No hidden rules, no surprises—just straightforward answers to power your creative workflow.
          </p>
        </div>

        {/* Right Column: The Accordion List */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-gray-100 overflow-hidden transition-all duration-300"
              >
                {/* Accordion Button - Added cursor-pointer here */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none group cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <h3 className="text-base md:text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  
                  {/* Circular Chevron Icon */}
                  <div 
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isOpen 
                        ? 'bg-[#7C3AED] text-white rotate-180' 
                        : 'bg-[#7C3AED]/10 text-[#7C3AED] group-hover:bg-[#7C3AED]/20'
                    }`}
                  >
                    <svg 
                      className="w-5 h-5" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>

                {/* Accordion Content (Smooth Expand/Collapse via CSS Grid trick) */}
                <div 
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="p-6 pt-0 text-gray-500 text-sm md:text-base leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
        
      </div>
    </section>
  );
}