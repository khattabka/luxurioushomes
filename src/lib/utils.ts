import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function formatZAR(amount: number): string {
  return `R ${amount.toLocaleString('en-ZA')} / night`;
}

export function formatDateForWhatsApp(dateStr: string): string {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-ZA', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

export function buildWhatsAppURL(
  cabinName: string,
  checkIn: string,
  checkOut: string,
  guests: number
): string {
  const phone = '+27000000000'; // Replace with real number
  const message = encodeURIComponent(
    `Hello 055 Luxurious Homes! 👋\n\nI'd like to book the *${cabinName}*.\n\n📅 Check-in: ${formatDateForWhatsApp(checkIn)}\n📅 Check-out: ${formatDateForWhatsApp(checkOut)}\n👥 Guests: ${guests}\n\nPlease confirm availability and pricing. Thank you!`
  );
  return `https://wa.me/${phone.replace('+', '')}?text=${message}`;
}

export function buildWhatsAppDefaultURL(): string {
  const phone = '27000000000'; // Replace with real number
  const message = encodeURIComponent(
    'Hello 055 Luxurious Homes! 👋 I\'d like to enquire about booking a luxury cabin. Could you please assist me?'
  );
  return `https://wa.me/${phone}?text=${message}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diff = end.getTime() - start.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}
