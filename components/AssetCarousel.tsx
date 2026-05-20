"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

// --- Sub-component for individual cards to manage their own image transitions ---
const CarouselCard = ({ 
  category, 
  images 
}: { 
  category: string, 
  images: string[] 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Change image every 5 seconds (5000ms)
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative min-w-[280px] md:flex-1 h-64 md:h-80 rounded-3xl overflow-hidden snap-start cursor-pointer group shadow-lg border border-gray-200">
      
      {/* Background Images with Crossfade */}
      {images.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt={`${category} preview ${index + 1}`}
          fill
          className={`object-cover transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          } group-hover:scale-105`}
          sizes="(max-width: 768px) 280px, 25vw"
        />
      ))}

      {/* Gradient Overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent z-10" />

      {/* Card Content */}
      <div className="absolute inset-0 z-20 p-6 flex flex-col justify-between">
        <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </div>
        <div>
          <h3 className="font-heading text-xl font-bold text-white group-hover:text-[#C5B4E3] transition-colors">
            {category}
          </h3>
          {/* Animated pagination dots */}
          <div className="flex gap-1.5 mt-3">
            {images.map((_, i) => (
              <div 
                key={i} 
                className={`h-1 rounded-full transition-all duration-500 ${
                  i === currentIndex ? 'w-4 bg-[#C5B4E3]' : 'w-1.5 bg-white/40'
                }`} 
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main Section Component ---
export default function AssetCarousel() {
  const assetData = [
    {
      category: 'Cinematic LUTs',
      images: [
        'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1620121478247-ec786ce26eb5?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800&auto=format&fit=crop'
      ]
    },
    {
      category: 'Motion Graphics',
      images: [
        'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=800&auto=format&fit=crop'
      ]
    },
    {
      category: 'SFX Library',
      images: [
        'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1516280440502-6138676d1600?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=800&auto=format&fit=crop'
      ]
    },
    {
      category: 'Premiere Templates',
      images: [
        'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1535016120720-40c7469d4cb7?q=80&w=800&auto=format&fit=crop'
      ]
    },
    {
      category: 'Overlays',
      images: [
        'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1535016120720-40c7469d4cb7?q=80&w=800&auto=format&fit=crop'
      ]
    },
    {
      category: 'Backgrounds',
      images: [
        'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1535016120720-40c7469d4cb7?q=80&w=800&auto=format&fit=crop'
      ]
    }
  ];

  return (
    <section className="w-full py-24 z-10 bg-gray-50 border-y border-gray-200">
      <div className="max-w-6xl mx-auto px-6 mb-12 flex flex-col md:flex-row md:justify-between md:items-end gap-4">
        <div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-3 text-gray-900">
            Millions of Assets
          </h2>
          <p className="text-gray-600 text-lg">
            Everything you need to finish the cut, completely royalty-free.
          </p>
        </div>
        <button className="text-[#8a6ebd] cursor-pointer font-semibold hover:text-[#C5B4E3] transition-colors hidden md:flex items-center gap-2">
          Browse Library <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
      
      {/* Hide scrollbar class is usually needed here: add '[&::-webkit-scrollbar]:hidden' if you don't have a global hide-scrollbar class */}
      <div className="flex overflow-x-auto pb-8 px-6 md:px-0 max-w-6xl mx-auto gap-6 snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {assetData.map((data) => (
          <CarouselCard 
            key={data.category} 
            category={data.category} 
            images={data.images} 
          />
        ))}
      </div>
    </section>
  );
}