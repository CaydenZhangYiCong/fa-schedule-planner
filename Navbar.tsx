/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Why PolyActive', href: '#why-we-built' },
    { name: 'Detailed Walkthrough', href: '#how-it-works' },
    { name: 'Interactive Simulator', href: '#interactive-demo' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
      isScrolled 
        ? 'bg-black/85 backdrop-blur-xl border-neutral-900 py-3 shadow-[0_8px_30px_rgb(0,0,0,0.8)]' 
        : 'bg-black/30 backdrop-blur-sm border-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-between">
          {/* Custom Brand Logo */}
          <a href="#hero" className="hover:opacity-90 transition-opacity">
            <Logo />
          </a>

          {/* Desktop Navigation Links (Apple Style: spacing, thin font, small text, subtle grays) */}
          <div className="hidden md:flex items-center gap-10">
            <div className="flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-sans text-xs font-normal text-neutral-400 hover:text-white transition-colors py-1 relative group tracking-normal"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-blue-500 transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            <a
              href="https://t.me/czyc_schedule_bot"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-blue-600 hover:bg-blue-500 text-xs font-sans font-semibold text-white transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] shadow-lg shadow-blue-600/10"
            >
              <span>Launch Bot</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white transition-colors"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (Apple Style: Full screen overlay behavior or premium tray) */}
      {isOpen && (
        <div className="md:hidden bg-black border-b border-neutral-900 py-6 px-6 space-y-5 animate-[fadeIn_0.2s_ease-out]">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="font-sans text-sm font-medium text-neutral-300 hover:text-white py-2 block border-b border-neutral-900/60"
              >
                {link.name}
              </a>
            ))}
          </div>
          <a
            href="https://t.me/czyc_schedule_bot"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-sm font-sans font-bold text-white transition-all"
          >
            <span>Launch Telegram Bot</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </nav>
  );
}
