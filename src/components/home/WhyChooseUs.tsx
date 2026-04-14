import { Flame, Zap, Shield, Star, MapPin, MessageCircle } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const reasons = [
  {
    icon: Star,
    title: 'Curated Luxury',
    description:
      'Every property in our portfolio is personally inspected and meets our strict luxury standard — no compromises, no filler.',
  },
  {
    icon: Flame,
    title: 'Authentic SA Experiences',
    description:
      'From private bomas and braai setups to bush sundowners, we celebrate the true South African spirit at every property.',
  },
  {
    icon: Zap,
    title: 'Load-Shedding Protected',
    description:
      'All 055 Luxurious Homes properties have backup power — whether solar, generator, or inverter — so your escape is never interrupted.',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp-First Booking',
    description:
      'We know how South Africans communicate. Book, enquire, and get support entirely over WhatsApp — fast, personal, and convenient.',
  },
  {
    icon: MapPin,
    title: 'Prime Locations',
    description:
      'Handpicked sites across Mpumalanga, Limpopo, KZN, Western Cape, and beyond — always with the best views and greatest access to wildlife and nature.',
  },
  {
    icon: Shield,
    title: 'Secure & Trusted',
    description:
      'All properties are verified, insured, and reviewed. Your safety and satisfaction is our highest priority — guaranteed.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white dark:bg-stone-900 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-linear-to-l from-amber-950/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <SectionHeading
          eyebrow="Why 055 Luxurious Homes"
          title="The Standard We Set"
          subtitle="We don't list properties — we curate experiences. Here's why South Africa's most discerning travellers choose us."
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group p-8 bg-stone-50 dark:bg-stone-950 rounded-xl border border-stone-200 dark:border-stone-800 hover:border-amber-500/30 transition-all duration-500 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-lg bg-amber-100 dark:bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-6 group-hover:bg-amber-500/20 transition-colors duration-300">
                <Icon size={22} className="text-amber-400" />
              </div>
              <h3 className="text-stone-900 dark:text-white font-semibold text-lg mb-3">{title}</h3>
              <p className="text-stone-500 dark:text-stone-400 text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
