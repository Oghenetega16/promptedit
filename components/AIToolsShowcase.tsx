"use client";

import React, { useEffect, useRef, useState } from 'react';

// --- Sub-component for performant video rendering & entry animation ---
const VideoCard = ({ title, videoUrl, delay = 0 }: { title: string, videoUrl: string, delay?: number }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Safely play video when in view
          if (videoRef.current) videoRef.current.play().catch(() => {});
        } else {
          // Pause when out of view to save performance
          if (videoRef.current) videoRef.current.pause();
        }
      },
      { threshold: 0.1 } // Triggers when 10% of the card is visible
    );

    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={containerRef} 
      style={{ transitionDelay: `${delay}ms` }}
      className={`relative w-full aspect-[2/3] rounded-xl overflow-hidden group shadow-2xl border border-white/5 cursor-pointer bg-zinc-900 transition-all duration-1000 ease-out transform ${
        // The Top-to-Bottom Entry Animation Logic
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-16'
      }`}
    >
      {/* Loading Skeleton */}
      <div className="absolute inset-0 bg-zinc-800 animate-pulse" />
      
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="metadata" // Loads the first frame safely without downloading the whole video immediately
        src={videoUrl}
        className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-110 group-hover:opacity-100 transition-all duration-700"
      />
      
      {/* Sleek bottom gradient for text contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10] via-[#0B0C10]/40 to-transparent z-10" />
      
      <div className="absolute bottom-0 left-0 w-full p-4 z-20">
        <h3 className="text-sm md:text-base font-bold text-white font-heading tracking-wide uppercase">
          {title}
        </h3>
      </div>
    </div>
  );
};

export default function AIToolsShowcase() {
  // Swapped to highly stable, permanent test videos
  const defaultVideo = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4";
  const defaultVideo2 = "https://www.w3schools.com/html/mov_bbb.mp4";

  const categories = [
    {
      id: "video-tools",
      title: "Unlimited video tools, effects and more.",
      eyebrow: "AI VIDEO",
      description: "Turn text into cinematic footage, automate your post-production workflow, and generate hyper-realistic b-roll in seconds.",
      tools: [
        { title: "Clone videos", videoUrl: defaultVideo2 },
        { title: "Visual effects", videoUrl: defaultVideo },
        { title: "Cinematic films", videoUrl: defaultVideo2 },
        { title: "Video ads", videoUrl: defaultVideo },
        { title: "Reels & Tiktoks", videoUrl: defaultVideo2 },
        { title: "YouTube videos", videoUrl: defaultVideo },
      ]
    },
    {
      id: "image-tools",
      title: "Pixel-perfect image generation.",
      eyebrow: "AI IMAGE",
      description: "Generate, edit, and scale stunning visuals in seconds without ever opening Photoshop. Completely royalty-free.",
      tools: [
        { title: "AI clones", videoUrl: defaultVideo },
        { title: "Social posts", videoUrl: defaultVideo2 },
        { title: "Graphic design", videoUrl: defaultVideo },
        { title: "Image editing", videoUrl: defaultVideo2 },
        { title: "Thumbnails", videoUrl: defaultVideo },
        { title: "Online ads", videoUrl: defaultVideo2 },
      ]
    },
    {
      id: "audio-tools",
      title: "Studio-grade audio and music.",
      eyebrow: "AI AUDIO",
      description: "Generate emotional voiceovers, clone voices, and create custom royalty-free music tracks designed for your specific scene.",
      tools: [
        { title: "Voice overs", videoUrl: defaultVideo },
        { title: "Voice clones", videoUrl: defaultVideo2 },
        { title: "Voice swaps", videoUrl: defaultVideo },
        { title: "Sound effects", videoUrl: defaultVideo2 },
        { title: "Music tracks", videoUrl: defaultVideo },
        { title: "Audio cleanup", videoUrl: defaultVideo2 },
      ]
    },
    {
      id: "plugins",
      title: "Native plugins for your timeline.",
      eyebrow: "WORKFLOW",
      description: "Bring the power of the PromptEdit marketplace directly into your native timeline. Never context-switch again.",
      tools: [
        { title: "Premiere Pro", videoUrl: defaultVideo2 },
        { title: "DaVinci Resolve", videoUrl: defaultVideo },
        { title: "After Effects", videoUrl: defaultVideo2 },
        { title: "Final Cut Pro", videoUrl: defaultVideo },
        { title: "CapCut Integration", videoUrl: defaultVideo2 },
        { title: "Web Exporter", videoUrl: defaultVideo },
      ]
    }
  ];

  return (
    <div className="w-full bg-[#0B0C10] text-white py-10 relative z-20">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      
      {categories.map((category, index) => {
        const isGridLeft = index % 2 === 0;

        return (
          <section key={category.id} className="w-full py-24 lg:py-32 overflow-hidden border-b border-white/5 last:border-b-0">
            <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              
              {/* Text Column */}
              <div className={`flex flex-col items-start ${isGridLeft ? 'lg:order-2' : 'lg:order-1'}`}>
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-[11px] font-bold tracking-[0.2em] text-zinc-500 uppercase">
                    {category.eyebrow}
                  </span>
                  <div className="w-12 h-px bg-zinc-700" />
                </div>
                
                <h2 className="font-heading text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-[1.1]">
                  {category.title}
                </h2>
                
                <p className="text-lg text-zinc-400 leading-relaxed mb-10 max-w-lg">
                  {category.description}
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <button className="bg-[#7C3AED] text-white cursor-pointer px-8 py-3.5 rounded-full font-bold text-sm hover:bg-[#6d28d9] transition-colors flex items-center gap-2">
                    Start Creating
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </button>
                  <button className="bg-transparent border border-zinc-700 text-white px-8 py-3.5 rounded-full font-semibold cursor-pointer text-sm hover:border-white hover:bg-white/5 transition-all">
                    Explore {category.eyebrow.split(' ')[1] || 'Features'}
                  </button>
                </div>
              </div>

              {/* Grid Column */}
              <div className={`relative h-[600px] sm:h-[700px] w-full ${isGridLeft ? 'lg:order-1' : 'lg:order-2'}`}>
                <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0B0C10] to-transparent z-20 pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B0C10] to-transparent z-20 pointer-events-none" />
                
                <div className="grid grid-cols-3 gap-4 md:gap-6 h-full overflow-hidden relative z-10 px-2 pt-16">
                  
                  {/* Column 1 */}
                  <div className="flex flex-col gap-4 md:gap-6 translate-y-12 md:translate-y-24">
                    {category.tools.slice(0, 2).map((tool, i) => (
                      <VideoCard key={i} title={tool.title} videoUrl={tool.videoUrl} delay={i * 100} />
                    ))}
                  </div>

                  {/* Column 2 */}
                  <div className="flex flex-col gap-4 md:gap-6 -translate-y-8 md:-translate-y-12">
                    {category.tools.slice(2, 4).map((tool, i) => (
                      <VideoCard key={i} title={tool.title} videoUrl={tool.videoUrl} delay={i * 150 + 100} />
                    ))}
                  </div>

                  {/* Column 3 */}
                  <div className="flex flex-col gap-4 md:gap-6 translate-y-20 md:translate-y-40">
                    {category.tools.slice(4, 6).map((tool, i) => (
                      <VideoCard key={i} title={tool.title} videoUrl={tool.videoUrl} delay={i * 100 + 200} />
                    ))}
                  </div>

                </div>
              </div>
              
            </div>
          </section>
        );
      })}
    </div>
  );
}