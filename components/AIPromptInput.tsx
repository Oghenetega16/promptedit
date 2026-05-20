"use client";

import React, { useState } from 'react';

export default function AIPromptInput() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt) return;
    
    setIsGenerating(true);
    // Simulate an API call delay for the prototype
    setTimeout(() => {
      setIsGenerating(false);
      setPrompt('');
    }, 2000);
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-10 relative group">
      {/* Animated glow effect behind the input */}
      <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
      
      <form 
        onSubmit={handleGenerate}
        className="relative flex items-center glass-panel bg-zinc-900/80 rounded-2xl p-2 pl-6"
      >
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe your scene (e.g., 'Cinematic drone shot of a neon city')..."
          className="w-full bg-transparent text-zinc-100 placeholder-zinc-500 focus:outline-none font-sans text-lg"
          disabled={isGenerating}
        />
        
        <div className="flex items-center gap-3 pl-4 border-l border-white/10">
          <select aria-label='Select model' className="bg-transparent text-sm text-zinc-400 focus:outline-none cursor-pointer">
            <option value="veo">Veo Model</option>
            <option value="kling">KlingAI</option>
            <option value="nano">Nano Banana</option>
          </select>
          
          <button
            type="submit"
            disabled={isGenerating}
            className="bg-zinc-100 text-zinc-950 px-6 py-3 rounded-xl font-bold hover:bg-cyan-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isGenerating ? (
              <>
                <svg className="animate-spin h-5 w-5 text-zinc-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating...
              </>
            ) : (
              'Generate'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}