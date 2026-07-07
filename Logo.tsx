/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export default function Logo({ className = '', showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Precision Apple-Inspired Brandmark */}
      <div className="relative w-10 h-10 flex items-center justify-center">
        {/* Outer Tech Ring */}
        <div className="absolute inset-0 rounded-full border-2 border-neutral-800" />
        
        {/* Animated Inner Sync Ring */}
        <div className="absolute inset-1.5 rounded-full border border-blue-500/30 animate-[spin_8s_linear_infinite]" />
        
        {/* Tennis Kinetic Arc / Speed Sweep representing Athletic Performance */}
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-blue-500 border-r-blue-400 rotate-45 transform" />
        
        {/* The Central Node representing Core AI */}
        <div className="relative z-10 w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.8)] flex items-center justify-center">
          <div className="w-1 h-1 rounded-full bg-white" />
        </div>

        {/* Pulse beacon glow */}
        <div className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-blue-400 border border-black shadow-[0_0_6px_rgba(96,165,250,0.8)] animate-pulse" />
      </div>

      {showText && (
        <div className="flex flex-col text-left">
          <span className="font-display font-bold tracking-tight text-white text-base leading-none">
            Poly<span className="text-blue-500 font-extrabold">Active</span>
          </span>
          <span className="font-mono text-[9px] text-neutral-400 font-semibold tracking-[0.12em] uppercase mt-0.5">
            AI SCHEDULE PLANNER
          </span>
        </div>
      )}
    </div>
  );
}
