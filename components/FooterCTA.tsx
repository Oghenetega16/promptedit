"use client";

import React from 'react';
import Image from 'next/image';

export default function FooterCTA() {
  return (
    <section className="w-full relative overflow-hidden py-32 bg-white z-10 border-t border-gray-200">
      
      {/* Immersive Background Glows (Updated to purple theme on white) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#7C3AED]/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[300px] bg-[#7C3AED]/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center relative z-10">
        
        <h2 className="font-heading text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-gray-900 leading-[1.05]">
          Ready to scale <br /> your output?
        </h2>
        
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-12 leading-relaxed">
          Join hundreds of thousands of passionate creators building the next generation of video content. Start creating with PromptEdit today.
        </p>

        {/* Action Area */}
        <div className="flex flex-col sm:flex-row items-center gap-6 mb-8 w-full justify-center">
          <button className="w-full sm:w-auto bg-[#7C3AED] cursor-pointer text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-[#6d28d9] transition-all transform hover:-translate-y-1 shadow-[0_10px_40px_-10px_rgba(124,58,237,0.4)] hover:shadow-[0_20px_40px_-10px_rgba(124,58,237,0.6)]">
            Create Your Free Account
          </button>
          
          {/* Mini Trust Indicators */}
          <div className="flex items-center gap-4 text-left">
            <div className="flex -space-x-3">
              <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden relative shadow-sm">
                <Image src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" alt="User" fill className="object-cover" />
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden relative shadow-sm">
                <Image src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop" alt="User" fill className="object-cover" />
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-white bg-[#7C3AED] flex items-center justify-center text-xs text-white font-bold shadow-sm">
                +50k
              </div>
            </div>
            <div className="text-sm text-gray-600 font-medium leading-snug">
              Joined <br /> this month
            </div>
          </div>
        </div>
        
        <p className="text-sm text-gray-500 font-medium">
          No credit card required. Includes 50 free AI generation credits.
        </p>

      </div>
    </section>
  );
}