import { Cabin } from '@/types';
import CabinCard from './CabinCard';

interface CabinGridProps {
  cabins: Cabin[];
}

export default function CabinGrid({ cabins }: CabinGridProps) {
  if (cabins.length === 0) {
    return (
      <div className="text-center py-24">
        <p className="text-stone-500 text-lg">No cabins found matching your criteria.</p>
        <p className="text-stone-600 text-sm mt-2">Try adjusting your filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {cabins.map((cabin) => (
        <CabinCard key={cabin.id} cabin={cabin} />
      ))}
    </div>
  );
}
