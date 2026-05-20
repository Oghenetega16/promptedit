"use client";

import React from 'react';

export default function Pricing() {
  return (
    <section className="w-full py-24 lg:py-32 bg-gray-50 border-t border-gray-200 relative overflow-hidden z-10">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-[#C5B4E3]/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-96 h-96 rounded-full bg-[#90E0EF]/20 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
            Simple, transparent pricing.
          </h2>
          <p className="text-xl text-gray-600">
            Choose the plan that fits your workflow. Start creating with industry-leading AI models instantly.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          
          {/* Plan 1: Pay As You Go (Light Card) */}
          <div className="bg-white rounded-[2rem] p-8 md:p-10 border border-gray-200 shadow-sm flex flex-col relative transition-transform duration-300 hover:-translate-y-1">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Save on Credits</h3>
              <p className="text-gray-500 text-sm">Perfect for occasional creators and testing.</p>
            </div>
            
            <div className="mb-6 flex items-baseline gap-2">
              <span className="text-5xl font-heading font-bold text-gray-900">$98</span>
              <span className="text-gray-500 font-medium">/ one-time</span>
            </div>

            <div className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-blue-50 text-blue-700 font-semibold text-sm mb-8 border border-blue-100">
              Get $110 Worth of AI Credits Today
            </div>

            <ul className="flex flex-col gap-4 mb-10 flex-1">
              {[
                "Save 10% when you claim this offer.",
                "Use your credits on ANY AI tool across the entire site.",
                "Includes: Nano Banana Pro, Grok, Seedance, Kling, Veo, Heygen, ElevenLabs, Suno, Ideogram & more.",
                "If you run out of credits, simply purchase more.",
                "No subscriptions required."
              ].map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                  <span className="text-gray-600 text-sm leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>

            <button className="w-full py-4 cursor-pointer rounded-xl font-bold text-gray-900 bg-white border-2 border-gray-200 hover:border-gray-900 hover:bg-gray-50 transition-all duration-200">
              Get Started Now
            </button>
          </div>

          {/* Plan 2: Subscription (Dark/Premium Card) */}
          <div className="bg-[#0B0C10] rounded-[2rem] p-8 md:p-10 shadow-2xl flex flex-col relative transition-transform duration-300 hover:-translate-y-1 border border-white/10 overflow-hidden">
            
            {/* Best Value Badge */}
            <div className="absolute top-0 right-8 bg-[#7C3AED] text-white text-xs font-bold px-3 py-1.5 rounded-b-lg uppercase tracking-wider">
              Best Value
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-bold text-white mb-2">Save on Everything</h3>
              <p className="text-zinc-400 text-sm">For professionals scaling their content output.</p>
            </div>
            
            <div className="mb-6 flex items-baseline gap-2">
              <span className="text-5xl font-heading font-bold text-white">$39</span>
              <span className="text-zinc-400 font-medium">/ month</span>
            </div>

            <div className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-white/10 text-white font-semibold text-sm mb-8 border border-white/10">
              Get $49 Worth of AI Credits Every Month
            </div>

            <ul className="flex flex-col gap-4 mb-10 flex-1">
              {[
                "Easily cancel at any time.",
                "Lifetime 20% boost on monthly credits.",
                "Save 10% anytime you purchase additional credits.",
                "Access our exclusive Content Creator Templates Library.",
                "Faster generation speeds.",
                "Run multiple generations at once."
              ].map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-[#D4FF39] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                  <span className="text-zinc-300 text-sm leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>

            <button className="w-full py-4 rounded-xl font-bold text-white bg-[#7C3AED] hover:bg-[#6d28d9] transition-all duration-200 cursor-pointer">
              Subscribe & Save
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}