'use client';

import { MessageCircle } from 'lucide-react';
import { buildWhatsAppDefaultURL } from '@/lib/utils';

export default function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppDefaultURL()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] shadow-lg shadow-black/30 hover:scale-110 hover:shadow-xl hover:shadow-[#25D366]/30 transition-all duration-300 group"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-40" />
      <MessageCircle size={26} fill="white" stroke="white" className="relative z-10" />
    </a>
  );
}
