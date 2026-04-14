'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MessageCircle, Loader2, CheckCircle2 } from 'lucide-react';
import { buildWhatsAppURL } from '@/lib/utils';

const bookingSchema = z
  .object({
    fullName: z.string().min(2, 'Please enter your full name'),
    email: z.string().email('Please enter a valid email address'),
    whatsappNumber: z
      .string()
      .min(10, 'Please enter a valid WhatsApp number')
      .regex(/^[+\d\s()-]+$/, 'Please enter a valid phone number'),
    checkIn: z.string().min(1, 'Please select a check-in date'),
    checkOut: z.string().min(1, 'Please select a check-out date'),
    guests: z
      .number()
      .min(1, 'Minimum 1 guest')
      .max(20, 'Maximum 20 guests'),
    specialRequests: z.string().optional(),
  })
  .refine(
    (data) => {
      if (!data.checkIn || !data.checkOut) return true;
      return new Date(data.checkOut) > new Date(data.checkIn);
    },
    { message: 'Check-out must be after check-in', path: ['checkOut'] }
  );

type BookingFormValues = z.infer<typeof bookingSchema>;

interface BookingRequestFormProps {
  cabinName: string;
  maxGuests: number;
}

export default function BookingRequestForm({ cabinName, maxGuests }: BookingRequestFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: { guests: 2 },
  });

  const checkIn = watch('checkIn');
  const checkOut = watch('checkOut');
  const guests = watch('guests');

  const onSubmit = async (data: BookingFormValues) => {
    setIsSubmitting(true);
    // Simulate async submission
    await new Promise((resolve) => setTimeout(resolve, 1200));
    console.log('Booking Request:', data);
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const whatsAppLink = buildWhatsAppURL(cabinName, checkIn ?? '', checkOut ?? '', guests ?? 2);

  // Get today's date for min check-in
  const today = new Date().toISOString().split('T')[0];
  const minCheckOut = checkIn
    ? new Date(new Date(checkIn).getTime() + 86400000).toISOString().split('T')[0]
    : today;

  const inputClass =
    'w-full bg-white dark:bg-stone-900 border border-stone-700 text-stone-900 dark:text-white rounded-sm px-4 py-3 text-sm placeholder:text-stone-600 focus:outline-none focus:border-amber-500 transition-colors duration-200';
  const labelClass = 'block text-stone-500 dark:text-stone-400 text-xs tracking-widest uppercase mb-2';
  const errorClass = 'mt-1 text-red-400 text-xs';

  if (submitted) {
    return (
      <div className="bg-white dark:bg-stone-900 border border-emerald-700/40 rounded-xl p-10 text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-900/40 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={32} className="text-emerald-400" />
        </div>
        <h3 className="text-stone-900 dark:text-white font-serif text-2xl mb-3">Request Received!</h3>
        <p className="text-stone-500 dark:text-stone-400 text-sm leading-relaxed mb-8">
          Your booking request has been sent! We&apos;ll contact you on WhatsApp shortly to confirm availability and finalise your booking for <strong className="text-amber-300">{cabinName}</strong>.
        </p>
        <a
          href={whatsAppLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#1ebe5b] text-stone-900 dark:text-white text-sm font-semibold tracking-widest uppercase rounded-sm transition-all duration-300 hover:-translate-y-0.5"
        >
          <MessageCircle size={16} />
          Chat on WhatsApp Now
        </a>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl p-6 md:p-8">
      <h2 className="font-serif text-2xl text-stone-900 dark:text-white mb-2">Request a Booking</h2>
      <p className="text-stone-500 text-sm mb-8">
        Fill in your details below and we&apos;ll contact you on WhatsApp to confirm.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
        {/* Full Name */}
        <div>
          <label className={labelClass}>Full Name</label>
          <input
            type="text"
            placeholder="Your full name"
            className={inputClass}
            {...register('fullName')}
          />
          {errors.fullName && <p className={errorClass}>{errors.fullName.message}</p>}
        </div>

        {/* Email */}
        <div>
          <label className={labelClass}>Email Address</label>
          <input
            type="email"
            placeholder="you@example.com"
            className={inputClass}
            {...register('email')}
          />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
        </div>

        {/* WhatsApp Number */}
        <div>
          <label className={labelClass}>WhatsApp Number</label>
          <input
            type="tel"
            placeholder="+27 82 000 0000"
            className={inputClass}
            {...register('whatsappNumber')}
          />
          {errors.whatsappNumber && (
            <p className={errorClass}>{errors.whatsappNumber.message}</p>
          )}
        </div>

        {/* Dates */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Check-in Date</label>
            <input
              type="date"
              min={today}
              className={inputClass}
              style={{ colorScheme: 'dark' }}
              {...register('checkIn')}
            />
            {errors.checkIn && <p className={errorClass}>{errors.checkIn.message}</p>}
          </div>
          <div>
            <label className={labelClass}>Check-out Date</label>
            <input
              type="date"
              min={minCheckOut}
              className={inputClass}
              style={{ colorScheme: 'dark' }}
              {...register('checkOut')}
            />
            {errors.checkOut && <p className={errorClass}>{errors.checkOut.message}</p>}
          </div>
        </div>

        {/* Guests */}
        <div>
          <label className={labelClass}>Number of Guests</label>
          <input
            type="number"
            min={1}
            max={maxGuests}
            className={inputClass}
            {...register('guests', { valueAsNumber: true })}
          />
          <p className="mt-1 text-stone-600 text-xs">Max {maxGuests} guests for this cabin</p>
          {errors.guests && <p className={errorClass}>{errors.guests.message}</p>}
        </div>

        {/* Special Requests */}
        <div>
          <label className={labelClass}>Special Requests <span className="text-stone-600 normal-case">(optional)</span></label>
          <textarea
            rows={4}
            placeholder="Dietary requirements, celebrations, arrival time, accessibility needs..."
            className={`${inputClass} resize-none`}
            {...register('specialRequests')}
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-amber-500 hover:bg-amber-400 disabled:bg-stone-700 text-stone-950 disabled:text-stone-500 text-sm font-bold tracking-widest uppercase rounded-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-amber-500/20"
        >
          {isSubmitting ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Sending Request...
            </>
          ) : (
            'Send Booking Request'
          )}
        </button>

        {/* WhatsApp Direct Button */}
        <a
          href={checkIn && checkOut ? whatsAppLink : 'https://wa.me/27000000000'}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 px-6 py-3 border border-[#25D366]/40 hover:bg-[#25D366]/10 text-[#25D366] text-sm font-semibold tracking-widest uppercase rounded-sm transition-all duration-300"
        >
          <MessageCircle size={16} />
          Book Directly via WhatsApp
        </a>

        <p className="text-center text-stone-600 text-xs">
          We typically respond within 1 hour during business hours (08:00–20:00 SAST)
        </p>
      </form>
    </div>
  );
}
