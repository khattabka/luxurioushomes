

import type { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import FeaturedCabins from '@/components/home/FeaturedCabins';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import Testimonials from '@/components/home/Testimonials';
import Link from 'next/link';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { InstagramIcon } from '@/components/ui/InstagramIcon';
import InstagramFeed from '@/components/home/InstagramFeed';

export const metadata: Metadata = {
  title: '055 Luxurious Homes — South Africa\'s Premier Luxury Cabin Rentals',
  description:
    'Discover handpicked luxury cabin retreats across South Africa. From the Limpopo Lowveld to the Western Cape coast — wake up to the heart of Africa.',
};


export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCabins />
      <WhyChooseUs />
      <Testimonials />

      {/* Instagram CTA Section */}
      <section className="py-24 bg-white dark:bg-stone-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl text-stone-900 dark:text-white mb-4">
              Follow Our <span className="text-amber-300">Journey</span>
            </h2>
            <p className="text-stone-500 dark:text-stone-400 text-base max-w-xl mx-auto">
              Get daily doses of bush beauty, cabin inspiration, and
              behind-the-scenes moments from South Africa&apos;s most
              extraordinary retreats.
            </p>
          </div>

          {/* Photo Grid */}

            <InstagramFeed />
        </div>
      </section>

      {/* Final CTA Banner */}
      <section
        className="relative py-32 overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-stone-50 dark:bg-stone-950/75" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <p className="text-amber-400 text-xs tracking-[0.4em] uppercase mb-4">
            Your Next Chapter Awaits
          </p>
          <h2 className="font-serif text-5xl md:text-6xl text-stone-900 dark:text-white mb-6">
            Ready to Escape?
          </h2>
          <p className="text-stone-600 dark:text-stone-300 text-lg mb-10">
            Twenty extraordinary cabins. Six South African provinces. One simple
            WhatsApp message to book your next unforgettable adventure.
          </p>
          <Link
            href="/cabins"
            className="inline-flex items-center gap-2 px-10 py-5 bg-amber-500 hover:bg-amber-400 text-stone-950 text-sm font-bold tracking-widest uppercase rounded-sm transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/30 hover:-translate-y-1"
          >
            Browse All Cabins
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
