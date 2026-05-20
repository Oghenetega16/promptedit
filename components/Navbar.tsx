"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMobileDropdown, setActiveMobileDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const centerLinks = [
    { 
      name: 'AI Video', 
      href: '#',
      subItems: [
        { name: 'Text to Video (Veo)', href: '#' },
        { name: 'Video to Video', href: '#' },
        { name: 'Frame Interpolation', href: '#' }
      ]
    },
    { 
      name: 'AI Image', 
      href: '#',
      subItems: [
        { name: 'Image Generation', href: '#' },
        { name: 'Generative Fill', href: '#' },
        { name: 'Upscaling', href: '#' }
      ]
    },
    { 
      name: 'AI Voiceover', 
      href: '#',
      subItems: [
        { name: 'Text to Speech', href: '#' },
        { name: 'Voice Cloning', href: '#' },
        { name: 'Audio Cleanup', href: '#' }
      ]
    },
    { 
      name: 'AI Toolkit', 
      href: '#',
      subItems: [
        { name: 'Script Writer', href: '#' },
        { name: 'Prompt Optimizer', href: '#' },
        { name: 'Auto-Captions', href: '#' }
      ]
    },
    { 
      name: 'Assets', 
      href: '#',
      subItems: [
        { name: 'Video Footage', href: '#' },
        { name: 'Music Library', href: '#' },
        { name: 'VFX Overlays', href: '#' },
        { name: 'Premiere Templates', href: '#' }
      ]
    },
  ];

  const toggleMobileDropdown = (name: string) => {
    setActiveMobileDropdown(activeMobileDropdown === name ? null : name);
  };

  return (
    <nav 
      aria-label="Main Navigation"
      // 1. The outer nav is just a transparent positioning wrapper now.
      className="fixed top-0 left-0 right-0 z-50 pt-6 px-4 md:px-6 pointer-events-none"
    >
      {/* 2. THE UNIFIED GLASSMORPHISM PILL: 
          This wraps the Logo, Links, and CTA together so they all share the light background 
          and stay visible over dark sections. */}
      <div 
        className={`pointer-events-auto max-w-[1200px] mx-auto flex justify-between items-center px-6 py-3 rounded-full transition-all duration-500 ease-out border relative ${
          scrolled 
            ? 'bg-white/85 backdrop-blur-xl border-gray-200 shadow-[0_8px_30px_rgba(0,0,0,0.06)] translate-y-0' 
            : 'bg-white/40 backdrop-blur-md border-white/50 shadow-[0_8px_32px_rgba(0,0,0,0.04),inset_0_0_10px_rgba(255,255,255,0.5)] translate-y-0'
        }`}
      >
        
        {/* Logo (Left Aligned) */}
        <Link 
          href="/" 
          aria-label="PromptEdit Home"
          className="text-xl md:text-2xl font-bold tracking-tighter font-heading z-50 relative cursor-pointer group text-gray-900 flex-shrink-0"
        >
          PromptEdit<span className="text-[#7C3AED] transition-colors">.</span>
        </Link>

        {/* Desktop Nav - Center Links (Perfectly Centered via Absolute Positioning) */}
        <div className="hidden xl:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {centerLinks.map((link) => (
            <div key={link.name} className="relative group py-2">
              <Link 
                href={link.href}
                aria-label={link.name}
                className="relative text-[13px] font-bold text-gray-700 hover:text-[#7C3AED] transition-colors cursor-pointer inline-flex items-center gap-1.5"
              >
                {link.name}
                <svg className="w-3 h-3 text-gray-400 group-hover:text-[#7C3AED] transition-transform duration-300 group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>

              {/* Desktop Dropdown Menu */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-50 w-56">
                <div className="bg-white/95 backdrop-blur-xl border border-gray-200 rounded-2xl p-2 shadow-xl flex flex-col gap-1">
                  {link.subItems.map((subItem) => (
                    <Link 
                      key={subItem.name}
                      href={subItem.href}
                      className="px-4 py-2.5 text-sm font-medium text-gray-600 hover:text-[#7C3AED] hover:bg-[#7C3AED]/5 rounded-xl transition-colors cursor-pointer"
                    >
                      {subItem.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Nav - Right Actions */}
        <div className="hidden xl:flex items-center gap-6 flex-shrink-0">
          <Link 
            href="#" 
            aria-label="Pricing"
            className="text-[13px] font-bold text-gray-700 hover:text-[#7C3AED] transition-colors cursor-pointer"
          >
            Pricing
          </Link>
          <Link 
            href="#" 
            aria-label="Login"
            className="text-[13px] font-bold text-gray-700 hover:text-[#7C3AED] transition-colors cursor-pointer"
          >
            Login
          </Link>
          <Link 
            href="#" 
            aria-label="Start for Free"
            className="bg-[#7C3AED] text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-[#6d28d9] transition-all cursor-pointer shadow-md hover:shadow-lg hover:-translate-y-0.5"
          >
            Start for Free
          </Link>
        </div>

        {/* Mobile Animated Hamburger Button */}
        <button 
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className="xl:hidden z-50 relative w-10 h-10 flex items-center justify-center text-gray-900 transition-colors cursor-pointer focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="relative w-6 h-4 flex flex-col justify-between overflow-visible">
            <span 
              className={`w-full h-[2px] bg-current rounded-full transition-all duration-300 ease-in-out origin-center ${
                isOpen ? 'translate-y-[7px] rotate-45 text-white' : ''
              }`} 
            />
            <span 
              className={`w-full h-[2px] bg-current rounded-full transition-all duration-300 ease-in-out ${
                isOpen ? 'opacity-0 translate-x-4' : ''
              }`} 
            />
            <span 
              className={`w-full h-[2px] bg-current rounded-full transition-all duration-300 ease-in-out origin-center ${
                isOpen ? '-translate-y-[7px] -rotate-45 text-white' : ''
              }`} 
            />
          </div>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-gray-900/95 backdrop-blur-2xl z-40 transition-all duration-500 xl:hidden flex flex-col pt-28 px-6 overflow-y-auto pb-10 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col gap-4">
          <div className="text-xs font-bold text-gray-400 tracking-widest uppercase mb-2">Ecosystem</div>
          
          {centerLinks.map((link, i) => (
            <div 
              key={link.name} 
              className="flex flex-col border-b border-white/10 pb-2"
              style={{ transitionDelay: `${isOpen ? i * 50 : 0}ms` }}
            >
              <button 
                onClick={() => toggleMobileDropdown(link.name)}
                className="flex items-center justify-between py-2 text-2xl font-heading font-semibold text-white hover:text-[#7C3AED] transition-colors w-full text-left"
              >
                {link.name}
                <svg 
                  className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${activeMobileDropdown === link.name ? 'rotate-180 text-[#7C3AED]' : ''}`} 
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              <div 
                className={`flex flex-col gap-3 overflow-hidden transition-all duration-300 ${
                  activeMobileDropdown === link.name ? 'max-h-64 pt-2 pb-4 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                {link.subItems.map(subItem => (
                  <Link
                    key={subItem.name}
                    href={subItem.href}
                    onClick={() => setIsOpen(false)}
                    className="text-lg text-gray-400 hover:text-white transition-colors pl-4 border-l border-white/20"
                  >
                    {subItem.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}

          <div className="w-full h-[1px] bg-white/10 my-4" />

          <div className="flex justify-between items-center px-2">
            <Link href="#" className="text-lg font-medium text-gray-300 hover:text-white cursor-pointer" onClick={() => setIsOpen(false)}>Pricing</Link>
            <Link href="#" className="text-lg font-medium text-gray-300 hover:text-white cursor-pointer" onClick={() => setIsOpen(false)}>Login</Link>
          </div>

          <Link 
            href="#" 
            onClick={() => setIsOpen(false)}
            className="mt-6 w-full bg-[#7C3AED] text-white py-4 rounded-full font-bold text-center text-lg hover:bg-[#6d28d9] transition-colors cursor-pointer"
          >
            Start for Free
          </Link>
        </div>
      </div>
    </nav>
  );
}