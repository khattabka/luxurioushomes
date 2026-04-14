import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { cabins } from '@/data/cabins';
import CabinGallery from '@/components/cabins/CabinGallery';
import BookingRequestForm from '@/components/cabins/BookingRequestForm';
import Badge from '@/components/ui/Badge';
import {
  MapPin,
  Star,
  Users,
  Bed,
  Bath,
  Flame,
  Waves,
  Zap,
  Wifi,
  Car,
  UtensilsCrossed,
  Eye,
  AirVent,
  Mountain,
  Droplets,
  Fish,
  Thermometer,
  Wind,
  Bird,
  TreePine,
  Snowflake,
  Sun,
  Bath as BathIcon,
  Telescope,
  Tv,
  Star as StarIcon,
  Footprints,
  Book,
  Moon,
  ArrowLeft,
} from 'lucide-react';
import Link from 'next/link';
import { formatZAR, buildWhatsAppURL } from '@/lib/utils';
import { MessageCircle } from 'lucide-react';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return cabins.map((cabin) => ({ slug: cabin.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const cabin = cabins.find((c) => c.slug === slug);
  if (!cabin) return { title: 'Cabin Not Found' };
  return {
    title: `${cabin.name} — ${cabin.location}`,
    description: cabin.shortDescription,
    openGraph: {
      images: [{ url: cabin.images[0], alt: cabin.name }],
    },
  };
}

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Flame,
  Waves,
  Zap,
  Wifi,
  Car,
  UtensilsCrossed,
  Eye,
  AirVent,
  Mountain,
  Droplets,
  Fish,
  Thermometer,
  Wind,
  Bird,
  TreePine,
  Snowflake,
  Sun,
  Bath: BathIcon,
  Telescope,
  Tv,
  Star: StarIcon,
  Footprints,
  Book,
  Moon,
};

export default async function CabinDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const cabin = cabins.find((c) => c.slug === slug);

  if (!cabin) notFound();

  const whatsAppURL = buildWhatsAppURL(cabin.name, '', '', 2);

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Back Link */}
        <Link
          href="/cabins"
          className="inline-flex items-center gap-2 text-stone-500 dark:text-stone-400 hover:text-amber-300 text-sm transition-colors mb-8 group"
        >
          <ArrowLeft size={16} className="transition-transform duration-200 group-hover:-translate-x-1" />
          Back to All Cabins
        </Link>

        {/* Gallery */}
        <div className="mb-12">
          <CabinGallery images={cabin.images} cabinName={cabin.name} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Header */}
            <div className="mb-8">
              {/* Province & Location */}
              <div className="flex items-center gap-2 text-stone-500 text-sm mb-3">
                <MapPin size={14} />
                <span>{cabin.location}</span>
                <span className="text-stone-700">·</span>
                <span>{cabin.province}</span>
              </div>

              {/* Name */}
              <h1 className="font-serif text-4xl md:text-5xl text-stone-900 dark:text-white mb-4 leading-tight">
                {cabin.name}
              </h1>

              {/* Rating & Reviews */}
              <div className="flex items-center gap-4 flex-wrap mb-6">
                <div className="flex items-center gap-1.5">
                  <Star size={16} fill="#f59e0b" stroke="none" />
                  <span className="text-amber-400 font-bold">{cabin.rating}</span>
                  <span className="text-stone-500 text-sm">({cabin.reviewCount} reviews)</span>
                </div>
                {cabin.featured && <Badge label="Featured Property" variant="amber" />}
              </div>

              {/* Quick Stats */}
              <div className="flex gap-6 flex-wrap pb-6 border-b border-stone-200 dark:border-stone-800">
                {[
                  { icon: Bed, label: `${cabin.bedrooms} Bedrooms` },
                  { icon: BathIcon, label: `${cabin.bathrooms} Bathrooms` },
                  { icon: Users, label: `Up to ${cabin.maxGuests} Guests` },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 text-stone-600 dark:text-stone-300 text-sm">
                    <Icon size={16} className="text-amber-400" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {cabin.tags.map((tag) => (
                <Badge key={tag} label={tag} variant="stone" />
              ))}
            </div>

            {/* Description */}
            <div className="mb-10">
              <h2 className="font-serif text-2xl text-stone-900 dark:text-white mb-4">About This Property</h2>
              <p className="text-stone-600 dark:text-stone-300 text-base leading-relaxed">
                {cabin.description}
              </p>
            </div>

            {/* Amenities */}
            <div className="mb-10">
              <h2 className="font-serif text-2xl text-stone-900 dark:text-white mb-6">Amenities & Features</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {cabin.amenities.map(({ icon, label }) => {
                  const Icon = iconMap[icon] ?? Flame;
                  return (
                    <div
                      key={label}
                      className="flex items-center gap-3 p-4 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-lg"
                    >
                      <div className="w-9 h-9 rounded-lg bg-amber-100 dark:bg-amber-500/10 flex items-center justify-center shrink-0">
                        <Icon size={17} className="text-amber-400" />
                      </div>
                      <span className="text-stone-600 dark:text-stone-300 text-sm">{label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Location */}
            <div className="mb-10">
              <h2 className="font-serif text-2xl text-stone-900 dark:text-white mb-4">Location</h2>
              <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl p-6">
                <div className="flex items-start gap-3">
                  <MapPin size={20} className="text-amber-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-stone-900 dark:text-white font-semibold mb-1">{cabin.location}</p>
                    <p className="text-stone-500 dark:text-stone-400 text-sm">{cabin.province}, South Africa</p>
                    <p className="text-stone-500 text-xs mt-2">
                      Exact location details shared upon booking confirmation.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="bg-linear-to-r from-stone-900 via-stone-900 to-amber-950/30 border border-amber-500/20 rounded-xl p-6">
              <h3 className="text-stone-900 dark:text-white font-serif text-xl mb-2">Ready to Book?</h3>
              <p className="text-stone-500 dark:text-stone-400 text-sm mb-5">
                Skip the form and speak directly with our team on WhatsApp. We typically respond within the hour.
              </p>
              <a
                href={whatsAppURL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#1ebe5b] text-stone-900 dark:text-white text-sm font-bold tracking-widest uppercase rounded-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#25D366]/20"
              >
                <MessageCircle size={16} />
                Book {cabin.name} via WhatsApp
              </a>
            </div>
          </div>

          {/* Sidebar: Booking Form */}
          <div className="lg:col-span-1">
            {/* Price Display */}
            <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl p-6 mb-6 text-center">
              <p className="text-stone-500 text-xs tracking-widest uppercase mb-1">Starting from</p>
              <p className="text-amber-400 font-bold text-3xl font-serif">{formatZAR(cabin.pricePerNight)}</p>
              <p className="text-stone-600 text-xs mt-1">All taxes included</p>
            </div>

            <div className="sticky top-28">
              <BookingRequestForm cabinName={cabin.name} maxGuests={cabin.maxGuests} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
