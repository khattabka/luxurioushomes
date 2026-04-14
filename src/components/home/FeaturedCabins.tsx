import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { featuredCabins } from '@/data/cabins';
import CabinCard from '@/components/cabins/CabinCard';
import SectionHeading from '@/components/ui/SectionHeading';

export default function FeaturedCabins() {
  return (
    <section className="py-24 bg-stone-50 dark:bg-stone-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-14">
          <SectionHeading
            eyebrow="Handpicked for You"
            title="Featured Escapes"
            subtitle="Our most celebrated retreats, curated for discerning travellers who demand the extraordinary."
            align="left"
          />
          <Link
            href="/cabins"
            className="shrink-0 flex items-center gap-2 text-amber-400 hover:text-amber-300 text-sm tracking-widest uppercase font-semibold transition-colors group"
          >
            View All 20 Cabins
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCabins.slice(0, 6).map((cabin) => (
            <CabinCard key={cabin.id} cabin={cabin} />
          ))}
        </div>
      </div>
    </section>
  );
}
