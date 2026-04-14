import { Star, Quote } from 'lucide-react';
import Image from 'next/image';
import SectionHeading from '@/components/ui/SectionHeading';
import { testimonials } from '@/data/cabins';

export default function Testimonials() {
  return (
    <section className="py-24 bg-stone-50 dark:bg-stone-950">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Guest Stories"
          title="What Our Guests Say"
          subtitle="Real experiences from South Africans who've discovered something extraordinary."
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, idx) => (
            <div
              key={testimonial.id}
              className={`bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl p-8 hover:border-amber-500/30 transition-all duration-500 ${
                idx === 0 ? 'lg:col-span-1' : ''
              }`}
            >
              {/* Quote Icon */}
              <Quote size={24} className="text-amber-500/40 mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={13} fill="#f59e0b" stroke="none" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-stone-600 dark:text-stone-300 text-sm leading-relaxed mb-6">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Cabin Badge */}
              <div className="inline-block px-3 py-1 bg-amber-100 dark:bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-400 text-xs mb-6">
                {testimonial.cabin}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-stone-200 dark:border-stone-800 pt-5">
                <div className="w-10 h-10 rounded-full bg-linear-to-br from-amber-700 to-amber-900 flex items-center justify-center text-stone-900 dark:text-white font-semibold text-sm shrink-0">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="text-stone-900 dark:text-white text-sm font-semibold">{testimonial.name}</p>
                  <p className="text-stone-500 text-xs">{testimonial.location} · {testimonial.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 pt-12 border-t border-stone-200 dark:border-stone-800 flex flex-wrap justify-center gap-12">
          {[
            { value: '4.94', label: 'Average Rating' },
            { value: '800+', label: 'Happy Guests' },
            { value: '100%', label: 'Verified Reviews' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-amber-300 font-serif text-4xl font-bold mb-1">{value}</div>
              <div className="text-stone-500 text-xs tracking-widest uppercase">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
