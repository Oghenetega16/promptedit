"use client";

import React from 'react';
import Image from 'next/image';

const tools = [
  { name: "Sora", logoUrl: "/logos/openai.svg" },
  { name: "Veo 2.0", logoUrl: "/logos/vidu.svg" },
  { name: "Nano Banana", logoUrl: "/logos/nanobanana.svg" },
  { name: "KlingAI", logoUrl: "/logos/kling.svg" },
  { name: "Seedance", logoUrl: "/logos/bytedance.svg" },
  { name: "GPT Image", logoUrl: "/logos/openai.svg" },
  { name: "Lyria", logoUrl: "/logos/infinigence.svg" },
  { name: "ElevenLabs", logoUrl: "/logos/elevenlabs.svg" },
];

export default function ToolMarquee() {
  return (
    <section className="relative w-full py-6 border-y border-gray-100 bg-white overflow-hidden flex items-center z-20">
      
      {/* Smooth fade gradients at the edges of the page */}
      <div className="absolute left-0 top-0 w-24 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 w-24 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

      {/* Scrolling row (Pauses on mouse hover for great desktop usability) */}
      <div className="flex w-fit animate-marquee hover:[animation-play-state:paused] gap-6 px-3">
        {/* Triplicating the list to guarantee a seamless, infinite loop jump point */}
        {[...tools, ...tools, ...tools].map((tool, i) => (
          <div 
            key={i} 
            className="flex items-center gap-3 px-6 py-3 backdrop-blur-md whitespace-nowrap cursor-pointer"
          >
            {/* Logo Container */}
            <div className="relative w-5 h-5 flex items-center justify-center flex-shrink-0">
              <Image 
                src={tool.logoUrl} 
                alt={`${tool.name} official logo`}
                fill
                className="object-contain"
                sizes="20px"
              />
            </div>
            
            <span className="font-semibold text-gray-700 text-sm tracking-wide">
              {tool.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}