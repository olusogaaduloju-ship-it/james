'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/blog', label: 'Journal' },
    { href: '/admin', label: 'Admin' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'pt-4 px-4' : 'pt-6 px-6'}`}>
      <div className={`mx-auto max-w-7xl flex items-center justify-between transition-all duration-500 ${scrolled ? 'bg-surface backdrop-blur-2xl border border-border rounded-full px-6 md:px-8 py-4 shadow-lg' : 'px-2 py-4'}`}>
        <Link href="/" className="font-display text-xl font-medium tracking-tight text-primary">
          visionary.
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center glass-panel !rounded-full px-8 py-2.5 !shadow-none">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-secondary hover:text-primary transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden md:block">
          <Link href="/contact" className="text-sm font-medium bg-primary text-canvas px-6 py-2.5 rounded-full hover:bg-opacity-90 hover:scale-105 transition-all">
            Get Started
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-primary z-50 p-2 rounded-full bg-surface border border-border backdrop-blur-xl" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              className="absolute top-full left-4 right-4 mt-4 glass-panel flex flex-col p-6 shadow-2xl md:hidden overflow-hidden"
            >
              {links.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="py-4 text-center font-display text-2xl text-secondary hover:text-primary transition-colors border-b border-border last:border-0"
                >
                  {link.label}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
