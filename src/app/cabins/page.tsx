import type { Metadata } from 'next';
import CabinsClient from './CabinsClient';

export const metadata: Metadata = {
  title: 'All Luxury Cabins | 055 Luxurious Homes',
  description:
    'Browse all 20 luxury cabin retreats across South Africa. Filter by province, group size, and price. Book your escape from Mpumalanga to the Western Cape.',
};

export default function CabinsPage() {
  return <CabinsClient />;
}
