import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Award, MapPin, MessageCircle } from 'lucide-react';
import { InstagramIcon } from '@/components/ui/InstagramIcon';
import SectionHeading from '@/components/ui/SectionHeading';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    '055 Luxurious Homes is South Africa\'s premier boutique cabin rental company, offering 20 extraordinary retreats handpicked across six provinces.',
};

const team = [
  {
    name: 'The 055 Team',
    role: 'Curators of Extraordinary Escapes',
    bio: 'Founded by a group of passionate South Africans with a shared obsession: finding the most extraordinary, beautifully appointed properties across our magnificent country and making them accessible to guests who demand the very best.',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&q=80',
  },
];

const values = [
  {
    icon: Heart,
    title: 'Passion for SA',
    text: 'We are proudly South African. Every cabin we select celebrates the natural splendour, cultural richness, and warm spirit of our country.',
  },
  {
    icon: Award,
    title: 'Uncompromising Quality',
    text: 'We personally inspect every property. If it doesn\'t meet our luxury standard, it doesn\'t make the cut. Full stop.',
  },
  {
    icon: MapPin,
    title: 'Insider Knowledge',
    text: 'We know these locations intimately — the best braai spots, hidden hiking trails, and sunrise vantage points guests never find on their own.',
  },
  {
    icon: MessageCircle,
    title: 'Local Warmth',
    text: 'We operate the South African way — via WhatsApp, with warmth and immediacy. No call centres, no bots. Just real people who care.',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 pt-24">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1920&q=80')" }}
        />
        <div className="absolute inset-0 bg-stone-50 dark:bg-stone-950/80" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <p className="text-amber-400 text-xs tracking-[0.4em] uppercase font-semibold mb-4">Our Story</p>
          <h1 className="font-serif text-5xl md:text-6xl text-stone-900 dark:text-white mb-6">
            Born from a Love<br />
            <span className="text-amber-300">of South Africa</span>
          </h1>
          <p className="text-stone-600 dark:text-stone-300 text-lg leading-relaxed">
            We started 055 Luxurious Homes with one belief: that the most beautiful country in the world deserves the most beautiful places to stay in it.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-stone-50 dark:bg-stone-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-amber-400 text-xs tracking-[0.3em] uppercase font-semibold mb-4">What Drives Us</p>
              <h2 className="font-serif text-4xl text-stone-900 dark:text-white mb-6 leading-tight">
                We Don&apos;t Just List Properties — We Curate Experiences
              </h2>
              <p className="text-stone-500 dark:text-stone-400 text-base leading-relaxed mb-6">
                South Africa has millions of hectares of extraordinary wilderness, coastline, mountains, and bushveld. But finding the right luxury cabin — one where the setting is breathtaking, the amenities are impeccable, and the service is warm — takes insider knowledge and relentless curation.
              </p>
              <p className="text-stone-500 dark:text-stone-400 text-base leading-relaxed mb-6">
                That&apos;s what we do. Our team personally visits, stays in, and evaluates every property in our portfolio. If we wouldn&apos;t invite our closest friends to stay there, it doesn&apos;t make the cut.
              </p>
              <p className="text-stone-500 dark:text-stone-400 text-base leading-relaxed">
                From the moment you first message us on WhatsApp to the morning you wake up to a Mpumalanga sunrise — we&apos;re with you every step.
              </p>
            </div>
            <div className="relative h-96 rounded-xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80"
                alt="Luxury cabin at sunset in South Africa"
                fill
                className="object-cover"
                sizes="(max-width: 1200px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-stone-950/40 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-white dark:bg-stone-900">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="What We Stand For"
            title="Our Values"
            subtitle="Everything we do is guided by a simple set of principles that reflect who we are as South Africans."
            className="mb-16"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="flex gap-6 p-8 bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-xl hover:border-amber-500/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-amber-100 dark:bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
                  <Icon size={22} className="text-amber-400" />
                </div>
                <div>
                  <h3 className="text-stone-900 dark:text-white font-semibold text-lg mb-2">{title}</h3>
                  <p className="text-stone-500 dark:text-stone-400 text-sm leading-relaxed">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="py-24 bg-stone-50 dark:bg-stone-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '20', label: 'Luxury Properties' },
              { value: '6', label: 'SA Provinces' },
              { value: '800+', label: 'Happy Guests' },
              { value: '4.94★', label: 'Average Rating' },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="font-serif text-5xl text-amber-300 font-bold mb-2">{value}</div>
                <div className="text-stone-500 text-sm tracking-widest uppercase">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram */}
      <section className="py-16 bg-white dark:bg-stone-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-stone-500 dark:text-stone-400 text-base mb-6">
            Follow our journey as we explore South Africa&apos;s most spectacular corners.
          </p>
          <a
            href="https://www.instagram.com/0.5.5_luxurioushomes"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-linear-to-r from-purple-600 via-pink-500 to-orange-400 hover:from-purple-500 hover:via-pink-400 hover:to-orange-300 text-stone-900 dark:text-white text-sm font-bold tracking-widest uppercase rounded-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-pink-500/20"
          >
            <InstagramIcon size={18} />
            Follow Us — @0.5.5_luxurioushomes
          </a>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-stone-50 dark:bg-stone-950 border-t border-stone-200 dark:border-stone-800">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-serif text-4xl text-stone-900 dark:text-white mb-4">Ready to Experience It?</h2>
          <p className="text-stone-500 dark:text-stone-400 mb-8">Browse our 20 handpicked luxury escapes across South Africa.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/cabins"
              className="px-8 py-4 bg-amber-500 hover:bg-amber-400 text-stone-950 text-sm font-bold tracking-widest uppercase rounded-sm transition-all duration-300 hover:-translate-y-0.5"
            >
              Explore All Cabins
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 border border-stone-600 hover:border-amber-400 text-stone-600 dark:text-stone-300 hover:text-amber-300 text-sm font-semibold tracking-widest uppercase rounded-sm transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
