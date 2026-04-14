'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';


const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Cabins', href: '/cabins' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        scrolled
          ? 'bg-white/95 dark:bg-stone-950/95 backdrop-blur-md shadow-lg shadow-black/10 dark:shadow-black/30 py-3'
          : 'bg-linear-to-b from-stone-950/40 dark:from-stone-950/60 to-transparent py-6'
      )}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-none group">
          <span className="text-amber-500 dark:text-amber-300 font-semibold tracking-[0.25em] text-xs uppercase">
            055
          </span>
          <span className="text-stone-900 dark:text-white font-serif text-xl tracking-wide group-hover:text-amber-500 dark:group-hover:text-amber-300 transition-colors duration-300">
            Luxurious Homes
          </span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-stone-800 dark:text-stone-300 hover:text-amber-500 dark:hover:text-amber-300 text-sm tracking-widest uppercase transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-amber-300 transition-all duration-300 group-hover:w-full" />
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            href="/cabins"
            className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 text-sm font-semibold tracking-widest uppercase rounded-sm transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/20 hover:-translate-y-0.5"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Menu Toggle & Theme */}
        <div className="md:hidden flex items-center gap-4">
          <button
            className="text-stone-900 dark:text-white"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          'md:hidden absolute top-full left-0 right-0 bg-white/98 dark:bg-stone-950/98 backdrop-blur-md transition-all duration-300 overflow-hidden shadow-2xl',
          menuOpen ? 'max-h-screen py-6' : 'max-h-0'
        )}
      >
        <ul className="flex flex-col gap-1 px-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block py-3 text-stone-800 dark:text-stone-300 hover:text-amber-500 dark:hover:text-amber-300 text-sm tracking-widest uppercase transition-colors border-b border-stone-200 dark:border-stone-800 last:border-0"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="pt-4">
            <Link
              href="/cabins"
              onClick={() => setMenuOpen(false)}
              className="block text-center px-5 py-3 bg-amber-500 hover:bg-amber-400 text-stone-950 text-sm font-bold tracking-widest uppercase rounded-sm transition-colors"
            >
              Book Now
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
