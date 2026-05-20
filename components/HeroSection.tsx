"use client";

import React from 'react';
import Image from 'next/image';

export default function HeroSection() {
  return (
    // Clean, light background adhering strictly to the EduFlex style
    <section className="relative w-full min-h-[800px] bg-white flex items-center pt-32 pb-20 overflow-hidden z-10">
      
      {/* Decorative background elements (subtle green blobs/waves from the image background could go here) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] aspect-square rounded-full bg-green-50/50 blur-3xl" />
        <div className="absolute bottom-[10%] -right-[5%] w-[30%] aspect-square rounded-full bg-green-50/50 blur-3xl" />
      </div>

      <div className="w-full max-w-[1300px] mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center z-20 relative">
        
        {/* Left Column: Typography, Buttons, and Stats */}
        <div className="flex flex-col items-start text-left max-w-xl">
          
          <h1 className="font-heading text-5xl md:text-6xl lg:text-[4rem] font-bold text-gray-900 tracking-tight mb-6 leading-[1.1]">
            Cinematic AI.<br />
            No Render Times.
          </h1>
          
          <p className="text-lg text-gray-600 mb-10 leading-relaxed max-w-md">
            PromptEdit gives you one place to access all the major tools you need to create AI content. No subscription required. You get to try the tools.
          </p>

          {/* Buttons (EduFlex Style: One soft solid, one outline) */}
          <div className="flex flex-wrap items-center gap-4 mb-16">
            <button className="bg-[#7C3AED] hover:bg-[#6d28d9] cursor-pointer text-white px-8 py-3.5 rounded-full font-semibold text-sm transition-colors shadow-sm">
              Start Creating Free
            </button>
            <button className="bg-white border cursor-pointer border-gray-300 text-gray-700 px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-gray-50 transition-colors shadow-sm">
              Learn more
            </button>
          </div>

          {/* Trust Stats (EduFlex Style) */}
          <div className="flex items-center gap-6 md:gap-10">
            <div className="flex flex-col">
              <div className="text-2xl font-bold text-gray-900">100K</div>
              <div className="text-xs text-gray-500 font-medium mt-1">Active Creators</div>
            </div>
            
            <div className="w-px h-10 bg-gray-200" />
            
            <div className="flex flex-col">
              <div className="text-2xl font-bold text-gray-900">500K</div>
              <div className="text-xs text-gray-500 font-medium mt-1">Assets</div>
            </div>
            
            <div className="w-px h-10 bg-gray-200" />
            
            <div className="flex flex-col items-center justify-center">
              {/* Chain/Link Icon representing Plugins/Integration */}
              <svg className="w-6 h-6 text-gray-900 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
              <div className="text-xs text-gray-500 font-medium">Plugins</div>
            </div>
          </div>
        </div>

        {/* Right Column: Masonry Image Grid with Decorative Elements */}
        <div className="relative w-full h-[500px] lg:h-[600px] mt-10 lg:mt-0">
          
          {/* Top Left Image (Woman with notebook equivalent) */}
          <div className="absolute top-[5%] left-[10%] w-[40%] h-[45%] rounded-[2rem] overflow-hidden shadow-lg z-10 bg-sky-100 border-4 border-white">
            <Image 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop" 
              alt="Creator working"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 40vw, 20vw"
            />
          </div>

          {/* Top Right Image (Man with glasses equivalent) */}
          <div className="absolute top-[15%] right-[5%] w-[45%] h-[55%] rounded-[2rem] overflow-hidden shadow-lg z-20 bg-purple-100 border-4 border-white">
            <Image 
              src="https://images.unsplash.com/photo-1557862921-37829c790f19?q=80&w=800&auto=format&fit=crop" 
              alt="Video Editor"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 45vw, 25vw"
            />
          </div>

          {/* Bottom Left Image (Woman with megaphone equivalent) */}
          <div className="absolute bottom-[5%] left-[5%] w-[55%] h-[40%] rounded-[2rem] overflow-hidden shadow-lg z-30 bg-green-100 border-4 border-white">
            <Image 
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=800&auto=format&fit=crop" 
              alt="Content Production"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 55vw, 30vw"
            />
          </div>

          {/* Decorative Floating Elements */}
          
          {/* Top light blue cursor/arrow bubble */}
          <div className="absolute top-[2%] left-[45%] w-12 h-12 bg-[#90E0EF] rounded-full z-40 border-4 border-white flex items-center justify-center shadow-md">
             <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </div>

          {/* Center purple circles bubble */}
          <div className="absolute top-[50%] left-[45%] w-20 h-10 bg-[#C5B4E3] rounded-full z-40 border-4 border-white flex items-center justify-center shadow-md gap-0.5">
            <div className="w-3 h-3 rounded-full border border-white/80" />
            <div className="w-3 h-3 rounded-full border border-white/80 -ml-1.5" />
            <div className="w-3 h-3 rounded-full border border-white/80 -ml-1.5" />
          </div>

          {/* Floating Stars and Dots */}
          <div className="absolute top-[40%] left-[0%] w-6 h-6 text-[#9A9A9A]">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"/></svg>
          </div>
          
          <div className="absolute bottom-[15%] right-[20%] w-5 h-5 text-[#8CB369]">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"/></svg>
          </div>

          <div className="absolute top-[10%] right-[15%] w-4 h-4 rounded-full bg-[#C5B4E3]" />
          <div className="absolute bottom-[20%] right-[5%] w-6 h-6 rounded-full bg-[#90E0EF]" />
          
        </div>
      </div>
    </section>
  );
}