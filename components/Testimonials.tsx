"use client";

import React, { useState } from 'react';
import Image from 'next/image';

export default function Testimonials() {
  // Expanded Testimonial Data
  const testimonials = [
    {
      quote: "Thank you so much for the Content Creator Templates Library! My daughter and I got more editing work done today in 3 hours than we normally do in 3 days!",
      name: "Hilda Schlueter",
      role: "Online Course Creator",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop",
      rating: 5
    },
    {
      quote: "My videos wouldn't look HALF as good as they do if it wasn't for the Content Creator Templates Library. I lean into them heavily for every edit I do.",
      name: "Matt Lilley",
      role: "ContentCreator.com Student",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop",
      rating: 5
    },
    {
      quote: "The Content Creator Templates Library is a fantastic resource! I don’t need any other digital asset subscriptions.",
      name: "Brady Hales",
      role: "ContentCreator.com student",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop",
      rating: 5
    },
    {
      quote: "PromptEdit cut my asset-hunting time in half. The AI integration inside Premiere is practically magic.",
      name: "Sarah Jenkins",
      role: "Commercial Editor",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600&auto=format&fit=crop",
      rating: 5
    },
    {
      quote: "I can generate custom b-roll in 10 seconds without switching tabs. The UI is completely frictionless.",
      name: "Marcus Thorne",
      role: "YouTube Creator",
      image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=600&auto=format&fit=crop",
      rating: 5
    },
    {
      quote: "Finally, an asset marketplace that feels like it was designed in this decade. Fast, elegant, and powerful.",
      name: "Elena Rodriguez",
      role: "VFX Artist",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop",
      rating: 5
    }
  ];

  // Pagination Logic
  const itemsPerPage = 3;
  const totalPages = Math.ceil(testimonials.length / itemsPerPage);
  const [currentPage, setCurrentPage] = useState(0);

  const handleNext = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  // Get only the 3 testimonials meant for the current page
  const visibleTestimonials = testimonials.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  // Calculate progress bar width based on current page
  const progressPercentage = ((currentPage + 1) / totalPages) * 100;

  return (
    <section className="w-full bg-[#FAF9F6] py-24 lg:py-32 relative z-10">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Header Section */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-sm font-bold text-gray-900 tracking-wide">Testimonials</h3>
            <div className="flex-1 h-px bg-gray-300" />
          </div>
          
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 tracking-tight flex items-center gap-4">
            <span className="w-12 h-[2px] bg-gray-900 inline-block" />
            Our Happy Clients Say
          </h2>
        </div>

        {/* Grid Section */}
        {/* Added a key tied to the currentPage so React forces a smooth re-render/fade when clicking next */}
        <div 
          key={currentPage} 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 animate-in fade-in duration-500"
        >
          {visibleTestimonials.map((testimonial, i) => (
            <div key={i} className="group flex flex-col cursor-pointer">
              
              {/* Image / Hover Overlay Container */}
              <div className="relative w-full aspect-[3/4] overflow-hidden bg-gray-200 mb-4 rounded-sm">
                
                {/* Default Portrait Image */}
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                
                {/* Interactive Hover Overlay */}
                <div className="absolute inset-0 bg-[#7A9E7E] opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between p-6 md:p-8 z-10">
                  
                  {/* Top: Star Rating */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {[...Array(testimonial.rating)].map((_, idx) => (
                        <svg key={idx} className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-white/80 text-xs font-medium">({testimonial.rating}.0 Rating)</span>
                  </div>

                  {/* Middle: The Quote */}
                  <p className="text-white text-sm md:text-base leading-relaxed font-medium">
                    "{testimonial.quote}"
                  </p>

                  {/* Bottom: Mini Avatar & Details */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden relative border border-white/30 shrink-0 shadow-sm">
                      <Image 
                        src={testimonial.image} 
                        alt={testimonial.name} 
                        fill 
                        className="object-cover" 
                      />
                    </div>
                    <div>
                      <div className="text-white font-bold text-sm tracking-wide">{testimonial.name}</div>
                      <div className="text-white/80 text-xs">{testimonial.role}</div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Default Bottom Text */}
              <div className="flex justify-between items-center px-1">
                <span className="font-bold text-gray-900 text-sm">{testimonial.name}</span>
                <span className="text-gray-500 text-xs">{testimonial.role}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Pagination Controls */}
        <div className="flex items-center justify-center gap-6 mt-16">
          {/* Left Arrow */}
          <button 
            onClick={handlePrev}
            disabled={currentPage === 0}
            className={`transition-colors p-2 ${
              currentPage === 0 
                ? 'text-gray-300 cursor-not-allowed' 
                : 'text-gray-900 hover:text-[#7A9E7E] cursor-pointer'
            }`}
            aria-label="Previous Testimonials"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          
          {/* Dynamic Progress Bar Indicator */}
          <div className="w-32 h-[2px] bg-gray-200 relative overflow-hidden rounded-full">
            <div 
              className="absolute left-0 top-0 h-full bg-gray-900 transition-all duration-500 ease-out" 
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          
          {/* Right Arrow */}
          <button 
            onClick={handleNext}
            disabled={currentPage === totalPages - 1}
            className={`transition-colors p-2 ${
              currentPage === totalPages - 1 
                ? 'text-gray-300 cursor-not-allowed' 
                : 'text-gray-900 hover:text-[#7A9E7E] cursor-pointer'
            }`}
            aria-label="Next Testimonials"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>

      </div>
    </section>
  );
}