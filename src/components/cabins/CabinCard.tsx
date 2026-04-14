import Image from 'next/image';
import Link from 'next/link';
import { Star, MapPin, Users, Bed } from 'lucide-react';
import { Cabin } from '@/types';
import { formatZAR } from '@/lib/utils';
import Badge from '@/components/ui/Badge';

interface CabinCardProps {
  cabin: Cabin;
}

export default function CabinCard({ cabin }: CabinCardProps) {
  return (
    <Link
      href={`/cabins/${cabin.slug}`}
      className="group block bg-white dark:bg-stone-900 rounded-lg overflow-hidden border border-stone-200 dark:border-stone-800 hover:border-amber-500/40 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40"
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <Image
          src={cabin.images[0]}
          alt={`${cabin.name} — luxury cabin in ${cabin.location}`}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-linear-to-t from-stone-950/60 via-transparent to-transparent" />

        {/* Rating Badge */}
        <div className="absolute top-3 right-3 flex items-center gap-1 bg-stone-50 dark:bg-stone-950/80 backdrop-blur-sm px-2.5 py-1 rounded-full">
          <Star size={11} fill="#f59e0b" stroke="none" />
          <span className="text-amber-400 text-xs font-semibold">{cabin.rating}</span>
        </div>

        {/* Featured badge */}
        {cabin.featured && (
          <div className="absolute top-3 left-3">
            <Badge label="Featured" variant="amber" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Location */}
        <div className="flex items-center gap-1.5 text-stone-500 text-xs mb-2">
          <MapPin size={11} />
          <span>{cabin.location}</span>
        </div>

        {/* Name */}
        <h3 className="font-serif text-lg text-stone-900 dark:text-white mb-2 group-hover:text-amber-300 transition-colors duration-300 leading-snug">
          {cabin.name}
        </h3>

        {/* Short Desc */}
        <p className="text-stone-500 dark:text-stone-400 text-xs leading-relaxed mb-4 line-clamp-2">
          {cabin.shortDescription}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {cabin.tags.slice(0, 2).map((tag) => (
            <Badge key={tag} label={tag} variant="stone" />
          ))}
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 text-stone-500 text-xs mb-4">
          <div className="flex items-center gap-1">
            <Bed size={11} />
            <span>{cabin.bedrooms} bed</span>
          </div>
          <div className="flex items-center gap-1">
            <Users size={11} />
            <span>Up to {cabin.maxGuests} guests</span>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between border-t border-stone-200 dark:border-stone-800 pt-4">
          <div>
            <span className="text-amber-400 font-bold text-base">
              {formatZAR(cabin.pricePerNight)}
            </span>
          </div>
          <span className="text-xs text-stone-500">
            {cabin.reviewCount} reviews
          </span>
        </div>
      </div>
    </Link>
  );
}
