import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';
import { InstagramIcon } from '@/components/ui/InstagramIcon';

export default function Footer() {
  return (
    <footer className="bg-stone-50 dark:bg-stone-950 border-t border-stone-200 dark:border-stone-800">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div className="mb-6">
              <span className="block text-amber-300 font-semibold tracking-[0.25em] text-xs uppercase mb-1">
                055
              </span>
              <span className="block text-stone-900 dark:text-white font-serif text-2xl tracking-wide">
                Luxurious Homes
              </span>
            </div>
            <p className="text-stone-500 dark:text-stone-400 text-sm leading-relaxed mb-6">
              South Africa&apos;s premier luxury cabin rental experience. Handpicked hideaways across the finest landscapes in the country — from the Lowveld to the Cape.
            </p>
            <a
              href="https://www.instagram.com/0.5.5_luxurioushomes"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-stone-500 dark:text-stone-400 hover:text-amber-300 transition-colors"
            >
              <InstagramIcon size={18} />
              <span className="text-sm">@0.5.5_luxurioushomes</span>
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-stone-900 dark:text-white font-semibold tracking-widest uppercase text-xs mb-6">
              Navigate
            </h3>
            <ul className="space-y-3">
              {[
                { label: 'Home', href: '/' },
                { label: 'All Cabins', href: '/cabins' },
                { label: 'About Us', href: '/about' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-stone-500 dark:text-stone-400 hover:text-amber-300 text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h3 className="text-stone-900 dark:text-white font-semibold tracking-widest uppercase text-xs mb-6">
              Destinations
            </h3>
            <ul className="space-y-3">
              {['Limpopo', 'Mpumalanga', 'KwaZulu-Natal', 'Western Cape', 'Northern Cape', 'Free State'].map((province) => (
                <li key={province}>
                  <Link
                    href={`/cabins?province=${encodeURIComponent(province)}`}
                    className="text-stone-500 dark:text-stone-400 hover:text-amber-300 text-sm transition-colors"
                  >
                    {province}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-stone-900 dark:text-white font-semibold tracking-widest uppercase text-xs mb-6">
              Get In Touch
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://wa.me/27000000000"
                  className="flex items-start gap-3 text-stone-500 dark:text-stone-400 hover:text-amber-300 transition-colors group"
                >
                  <Phone size={16} className="mt-0.5 shrink-0" />
                  <span className="text-sm">WhatsApp Us<br /><span className="text-xs text-stone-500 group-hover:text-amber-300/60">Quickest response</span></span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@055luxurioushomes.co.za"
                  className="flex items-start gap-3 text-stone-500 dark:text-stone-400 hover:text-amber-300 transition-colors"
                >
                  <Mail size={16} className="mt-0.5 shrink-0" />
                  <span className="text-sm">hello@055luxurioushomes.co.za</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-stone-500 dark:text-stone-400">
                  <MapPin size={16} className="mt-0.5 shrink-0" />
                  <span className="text-sm">South Africa<br /><span className="text-xs text-stone-500">Multiple locations nationwide</span></span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-stone-200 dark:border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-stone-500 text-xs">
            © {new Date().getFullYear()} 055 Luxurious Homes. All rights reserved.
          </p>
          <p className="text-stone-600 text-xs">
            Crafted with ♥ for the love of South Africa.
          </p>
        </div>
      </div>
    </footer>
  );
}
