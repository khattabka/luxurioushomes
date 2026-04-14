'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MessageCircle, Mail, Phone, MapPin, Loader2, CheckCircle2 } from 'lucide-react';
import { InstagramIcon } from '@/components/ui/InstagramIcon';

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
  subject: z.string().min(3, 'Please enter a subject'),
  message: z.string().min(10, 'Please enter at least 10 characters'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const inputClass =
  'w-full bg-white dark:bg-stone-900 border border-stone-700 text-stone-900 dark:text-white rounded-sm px-4 py-3 text-sm placeholder:text-stone-600 focus:outline-none focus:border-amber-500 transition-colors duration-200';
const labelClass = 'block text-stone-500 dark:text-stone-400 text-xs tracking-widest uppercase mb-2';
const errorClass = 'mt-1 text-red-400 text-xs';

export default function ContactClient() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    console.log('Contact form:', data);
    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 pt-24 pb-24">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-6 pt-12 pb-16 text-center">
        <p className="text-amber-400 text-xs tracking-[0.4em] uppercase font-semibold mb-4">We&apos;re Here to Help</p>
        <h1 className="font-serif text-5xl md:text-6xl text-stone-900 dark:text-white mb-4">Get in Touch</h1>
        <p className="text-stone-500 dark:text-stone-400 text-lg max-w-xl mx-auto">
          Questions about a cabin? Enquiring about availability? Or just want to say hello? We love hearing from you.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="font-serif text-3xl text-stone-900 dark:text-white mb-8">Contact Details</h2>

            {/* WhatsApp — Primary */}
            <a
              href="https://wa.me/27000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-5 p-6 bg-[#25D366]/10 border border-[#25D366]/30 rounded-xl mb-4 hover:bg-[#25D366]/15 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center shrink-0">
                <MessageCircle size={22} fill="white" stroke="white" />
              </div>
              <div>
                <p className="text-[#25D366] font-bold mb-1">WhatsApp — Fastest Response</p>
                <p className="text-stone-600 dark:text-stone-300 text-sm">+27 000 000 0000</p>
                <p className="text-stone-500 text-xs mt-1">
                  Available 08:00–20:00 SAST · Typically responds within 1 hour
                </p>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:hello@055luxurioushomes.co.za"
              className="flex items-start gap-5 p-6 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl mb-4 hover:border-amber-500/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
                <Mail size={20} className="text-amber-400" />
              </div>
              <div>
                <p className="text-stone-900 dark:text-white font-semibold mb-1">Email</p>
                <p className="text-stone-500 dark:text-stone-400 text-sm">hello@055luxurioushomes.co.za</p>
                <p className="text-stone-600 text-xs mt-1">Response within 24 hours</p>
              </div>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/0.5.5_luxurioushomes"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-5 p-6 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl mb-4 hover:border-amber-500/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-linear-to-br from-purple-600 to-pink-500 flex items-center justify-center shrink-0">
                <InstagramIcon size={20} className="text-stone-900 dark:text-white" />
              </div>
              <div>
                <p className="text-stone-900 dark:text-white font-semibold mb-1">Instagram</p>
                <p className="text-stone-500 dark:text-stone-400 text-sm">@0.5.5_luxurioushomes</p>
                <p className="text-stone-600 text-xs mt-1">DMs open · Beautiful South African content daily</p>
              </div>
            </a>

            {/* Location */}
            <div className="flex items-start gap-5 p-6 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl">
              <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
                <MapPin size={20} className="text-amber-400" />
              </div>
              <div>
                <p className="text-stone-900 dark:text-white font-semibold mb-1">Properties Located Across</p>
                <p className="text-stone-500 dark:text-stone-400 text-sm">Limpopo · Mpumalanga · KwaZulu-Natal</p>
                <p className="text-stone-500 dark:text-stone-400 text-sm">Western Cape · Northern Cape · Free State</p>
              </div>
            </div>

            {/* FAQ Quick Links */}
            <div className="mt-10 p-6 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl">
              <h3 className="text-stone-900 dark:text-white font-semibold mb-4">Common Questions</h3>
              <ul className="space-y-3">
                {[
                  'How do I place a booking request?',
                  'What is the cancellation policy?',
                  'Are pets allowed at the cabins?',
                  'Do all properties have backup power?',
                  'Can I request an early check-in?',
                ].map((q) => (
                  <li key={q} className="text-stone-500 dark:text-stone-400 text-sm flex items-start gap-2">
                    <span className="text-amber-500 mt-0.5">→</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
              <p className="text-stone-600 text-xs mt-4">
                Message us on WhatsApp for answers to any of these questions.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            {submitted ? (
              <div className="bg-white dark:bg-stone-900 border border-emerald-700/40 rounded-xl p-10 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-900/40 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={32} className="text-emerald-400" />
                </div>
                <h3 className="text-stone-900 dark:text-white font-serif text-2xl mb-3">Message Sent!</h3>
                <p className="text-stone-500 dark:text-stone-400 text-sm">
                  Thank you for reaching out. We&apos;ll get back to you as soon as possible — usually same day!
                </p>
              </div>
            ) : (
              <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl p-8">
                <h2 className="font-serif text-2xl text-stone-900 dark:text-white mb-2">Send a Message</h2>
                <p className="text-stone-500 text-sm mb-8">
                  Fill in the form and we&apos;ll get back to you promptly.
                </p>

                <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                  <div>
                    <label className={labelClass}>Your Name</label>
                    <input type="text" placeholder="Full name" className={inputClass} {...register('name')} />
                    {errors.name && <p className={errorClass}>{errors.name.message}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Email</label>
                      <input type="email" placeholder="you@example.com" className={inputClass} {...register('email')} />
                      {errors.email && <p className={errorClass}>{errors.email.message}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>Phone <span className="text-stone-600 normal-case">(optional)</span></label>
                      <input type="tel" placeholder="+27 82 000 0000" className={inputClass} {...register('phone')} />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Subject</label>
                    <input type="text" placeholder="e.g. Booking enquiry for The Baobab Suite" className={inputClass} {...register('subject')} />
                    {errors.subject && <p className={errorClass}>{errors.subject.message}</p>}
                  </div>

                  <div>
                    <label className={labelClass}>Message</label>
                    <textarea
                      rows={5}
                      placeholder="Tell us how we can help..."
                      className={`${inputClass} resize-none`}
                      {...register('message')}
                    />
                    {errors.message && <p className={errorClass}>{errors.message.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-amber-500 hover:bg-amber-400 disabled:bg-stone-700 text-stone-950 disabled:text-stone-500 text-sm font-bold tracking-widest uppercase rounded-sm transition-all duration-300 hover:-translate-y-0.5"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </button>

                  <a
                    href="https://wa.me/27000000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 border border-[#25D366]/40 hover:bg-[#25D366]/10 text-[#25D366] text-sm font-semibold tracking-widest uppercase rounded-sm transition-all duration-300"
                  >
                    <MessageCircle size={16} />
                    Contact via WhatsApp Instead
                  </a>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
