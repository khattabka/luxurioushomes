'use client';

import { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ChevronDown } from 'lucide-react';

/* ─── Floating particle dots ─── */
interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

function Particles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 12 + 8,
        delay: Math.random() * 5,
        opacity: Math.random() * 0.5 + 0.1,
      }))
    );
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-amber-300"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [p.opacity, p.opacity * 2, p.opacity],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

/* ─── Main Hero ─── */
export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  /* Scroll-driven parallax */
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY      = useTransform(scrollYProgress, [0, 1], ['0%',   '35%']);
  const midY     = useTransform(scrollYProgress, [0, 1], ['0%',   '18%']);
  const textY    = useTransform(scrollYProgress, [0, 1], ['0%',   '12%']);
  const overlayO = useTransform(scrollYProgress, [0, 0.6], [0.55, 0.92]);
  const scale    = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  /* Text entrance variants */
  const fadeUp = {
    hidden: { opacity: 0, y: 32 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, delay: i * 0.18, ease: 'easeOut' as const },
    }),
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen overflow-hidden"
    >
      {/* ── Layer 0 · Deep background image (slowest parallax) ── */}
      <motion.div
        className="absolute inset-[-6%] bg-cover bg-center bg-no-repeat will-change-transform"
        style={{
          backgroundImage: "url('/hero-image.jpg')",
          y: bgY,
          scale,
        }}
      />

      {/* ── Layer 1 · Colour-grade gradient overlay ── */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: overlayO }}
      >
        <div className="absolute inset-0 bg-linear-to-b from-stone-950/80 via-stone-950/30 to-stone-950/90" />
        <div className="absolute inset-0 bg-linear-to-r from-stone-950/60 via-transparent to-stone-950/20" />
        {/* cinematic amber bottom glow */}
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-linear-to-t from-amber-950/40 to-transparent" />
      </motion.div>

      {/* ── Layer 2 · Particles (medium depth) ── */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
      >
        <Particles />
      </motion.div>

      {/* ── Layer 3 · Decorative geometric accent ring (mid layer) ── */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ y: midY }}
      >
        <motion.div
          className="w-[700px] h-[700px] rounded-full border border-amber-400/8"
          animate={{ rotate: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute w-[520px] h-[520px] rounded-full border border-amber-300/6"
          animate={{ rotate: -360 }}
          transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
        />
        {/* Glowing corner dots on the rings */}
        {[0, 90, 180, 270].map((deg) => (
          <motion.div
            key={deg}
            className="absolute w-2 h-2 rounded-full bg-amber-400/50"
            style={{
              top: `calc(50% + ${Math.sin((deg * Math.PI) / 180) * 260}px)`,
              left: `calc(50% + ${Math.cos((deg * Math.PI) / 180) * 260}px)`,
              boxShadow: '0 0 10px 3px rgba(251,191,36,0.4)',
            }}
            animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.5, 1] }}
            transition={{ duration: 3, delay: deg / 120, repeat: Infinity }}
          />
        ))}
      </motion.div>

      {/* ── Layer 4 · Main content (foreground) ── */}
      <motion.div
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center pt-32 lg:pt-0"
        style={{
          y: textY,
        }}
      >
        {/* Eyebrow */}
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mb-5 text-[10px] tracking-[0.55em] uppercase text-amber-400 font-semibold"
        >
          South Africa&apos;s Premier Luxury Escapes
        </motion.p>

        {/* Headline */}
        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
        >
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.5rem] text-white leading-[1.04] mb-3 [text-shadow:0_4px_32px_rgba(0,0,0,0.6)]">
            Wake Up to the
          </h1>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.5rem] leading-[1.04] mb-6 [text-shadow:0_4px_40px_rgba(251,191,36,0.35)]">
            <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-300 via-amber-400 to-amber-200">
              Heart of Africa
            </span>
          </h1>
        </motion.div>

        {/* Divider */}
        <motion.div
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex items-center gap-4 mb-7"
        >
          <div className="h-px w-16 bg-linear-to-r from-transparent to-amber-400/60" />
          <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          <div className="h-px w-16 bg-linear-to-l from-transparent to-amber-400/60" />
        </motion.div>

        {/* Sub-headline */}
        <motion.p
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="max-w-xl text-base md:text-lg text-white/85 leading-relaxed mb-10 [text-shadow:0_2px_12px_rgba(0,0,0,0.8)]"
        >
          Handpicked luxury cabin retreats across Limpopo, Mpumalanga,
          KwaZulu-Natal, and the Western Cape — each one a world unto itself.
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row gap-4 mb-16"
        >
          <Link
            href="/cabins"
            className="group relative px-9 py-4 bg-amber-500 text-stone-950 text-sm font-bold tracking-widest uppercase rounded-sm overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(245,158,11,0.5)] hover:-translate-y-0.5"
          >
            {/* shimmer sweep on hover */}
            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-linear-to-r from-transparent via-white/20 to-transparent skew-x-12" />
            <span className="relative">Explore All Cabins</span>
          </Link>
          <a
            href="https://wa.me/27000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="px-9 py-4 border border-white/25 backdrop-blur-sm hover:border-amber-400/60 hover:bg-white/5 text-white hover:text-amber-300 text-sm font-semibold tracking-widest uppercase rounded-sm transition-all duration-300 hover:-translate-y-0.5"
          >
            WhatsApp Us
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-3 gap-10 max-w-sm border-t border-white/10 pt-8"
        >
          {[
            { value: '20',  label: 'Luxury Cabins' },
            { value: '6',   label: 'Provinces'     },
            { value: '4.9★', label: 'Avg Rating'   },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="font-serif text-2xl md:text-3xl text-amber-300 font-bold mb-0.5">{value}</div>
              <div className="text-stone-300 text-[10px] tracking-[0.25em] uppercase">{label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-stone-400 text-[9px] tracking-[0.4em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={16} className="text-amber-400/60" />
        </motion.div>
      </motion.div>

      {/* ── Bottom vignette ── */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-linear-to-t from-stone-50 dark:from-stone-950 to-transparent pointer-events-none z-10" />
    </section>
  );
}
