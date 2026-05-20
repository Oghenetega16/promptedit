"use client";

import React from 'react';
import Image from 'next/image';
import AnimatedNumber from './AnimatedNumber'; // <-- 1. Import it here

export default function SocialProof() {
  const creators = [
    { id: 1, src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop", zIndex: 10, delay: "0ms" },
    { id: 2, src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop", zIndex: 20, delay: "200ms" },
    { id: 3, src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop", zIndex: 30, delay: "400ms", isCenter: true },
    { id: 4, src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop", zIndex: 20, delay: "600ms" },
    { id: 5, src: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&auto=format&fit=crop", zIndex: 10, delay: "800ms" },
  ];

  return (
    <section className="w-full py-24 bg-white relative overflow-hidden flex flex-col items-center text-center z-10">
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#C5B4E3]/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C5B4E3]/10 text-sm font-semibold text-[#8a6ebd] mb-8 border border-[#C5B4E3]/20 shadow-sm">
          Introducing
        </div>
        
        <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight mb-6">
          Prompt Edit
        </h2>
        
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-16 leading-relaxed">
          The most affordable AI marketplace featuring the best models. Each one accessible <span className="font-semibold text-gray-900">WITHOUT the need for a subscription.</span> Just pay as you go.
        </p>

        <div className="relative flex items-center justify-center mb-10 h-32 w-full max-w-md mx-auto">
          {creators.map((creator, index) => (
            <div 
              key={creator.id}
              className={`absolute rounded-full border-4 border-white shadow-xl overflow-hidden transition-transform duration-700 hover:scale-110 hover:z-50 animate-[float_4s_ease-in-out_infinite]`}
              style={{
                left: `calc(50% + ${(index - 2) * 50}px)`,
                transform: `translateX(-50%) translateY(${Math.abs(index - 2) * 15}px)`,
                zIndex: creator.zIndex,
                width: creator.isCenter ? '96px' : '80px',
                height: creator.isCenter ? '96px' : '80px',
                animationDelay: creator.delay,
              }}
            >
              <Image 
                src={creator.src}
                alt="Creator Avatar"
                fill
                className="object-cover"
                sizes="100px"
              />
              {creator.isCenter && (
                <div className="absolute inset-0 bg-[#C5B4E3]/20 mix-blend-overlay" />
              )}
            </div>
          ))}
        </div>

        {/* Trust Numbers */}
        <div className="flex flex-col items-center mb-12">
          <div className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-2">
            Trusted By
          </div>
          <div className="flex items-end gap-3">
            <span className="font-heading text-5xl md:text-6xl font-bold text-gray-900 tracking-tighter">
              {/* 2. Swap the hardcoded number for the animated component */}
              <AnimatedNumber value={43943} duration={2500} />+
            </span>
            <span className="font-serif italic text-2xl md:text-3xl text-gray-400 pb-1">
              Content Creators
            </span>
          </div>
        </div>

        <button className="group relative inline-flex cursor-pointer items-center justify-center px-10 py-5 font-bold text-gray-900 transition-all duration-300 bg-white/5 backdrop-blur-xl border font-heading text-lg rounded-full hover:bg-white/10 border-[#7C3AED]/30 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#7C3AED] overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.05),inset_0_0_10px_rgba(255,255,255,0.5)] hover:-translate-y-1 hover:text-[#7C3AED] hover:shadow-[0_8px_32px_rgba(124,58,237,0.15),inset_0_0_10px_rgba(255,255,255,0.8)]">
          <div className="absolute inset-0 w-full h-full -ml-20 border-[#7C3AED]/20 border-t-2 border-b-2 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left opacity-30" />
          <span className="relative z-10 flex items-center gap-2">
            Click To Get Started Today!
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </span>
        </button>
      </div>
    </section>
  );
}