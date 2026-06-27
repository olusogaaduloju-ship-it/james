'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Mail, MapPin, Phone } from 'lucide-react';
import { FadeIn } from '@/components/FadeIn';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(5, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log(data);
    toast.success('Message sent successfully. We will be in touch soon.');
    reset();
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-28 w-full min-h-[90vh] flex flex-col lg:flex-row items-center gap-16 relative z-10 pt-40">
      
      {/* Left Side: Info */}
      <div className="w-full lg:w-1/2">
        <FadeIn direction="right" delay={0.1}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-surface backdrop-blur-md mb-8 text-sm font-medium text-secondary">
            Contact Details
          </div>
        </FadeIn>
        <FadeIn direction="right" delay={0.2}>
          <h1 className="text-5xl md:text-7xl font-display font-medium mb-6 text-primary tracking-tight">Let&apos;s Connect</h1>
        </FadeIn>
        <FadeIn direction="right" delay={0.3}>
          <p className="text-secondary font-light text-xl leading-relaxed mb-16 max-w-lg">
            Whether you&apos;re looking for a collaboration, have a question about an essay, or just want to explore spatial interfaces.
          </p>
        </FadeIn>

        <ul className="space-y-8">
          <FadeIn direction="up" delay={0.4}>
            <li className="flex items-center gap-6 glass-panel p-6 !rounded-[2rem] w-fit pr-12">
              <div className="w-12 h-12 rounded-full border border-border bg-surface flex items-center justify-center">
                <Mail className="text-primary" size={20} />
              </div>
              <div>
                <div className="text-xs font-medium text-secondary mb-1 uppercase tracking-widest">Email</div>
                <div className="text-primary text-lg tracking-tight font-medium">olusoga.aduloju@gmail.com</div>
              </div>
            </li>
          </FadeIn>
          <FadeIn direction="up" delay={0.5}>
            <li className="flex items-center gap-6 glass-panel p-6 !rounded-[2rem] w-fit pr-12">
              <div className="w-12 h-12 rounded-full border border-border bg-surface flex items-center justify-center">
                <Phone className="text-primary" size={20} />
              </div>
              <div>
                <div className="text-xs font-medium text-secondary mb-1 uppercase tracking-widest">Phone</div>
                <div className="text-primary text-lg tracking-tight font-medium">07025662620</div>
              </div>
            </li>
          </FadeIn>
        </ul>
      </div>

      {/* Right Side: Form */}
      <div className="w-full lg:w-1/2">
        <FadeIn direction="left" delay={0.2}>
          <div className="glass-panel p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] pointer-events-none"></div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 relative z-10 w-full">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-secondary mb-2 ml-2">Name</label>
                  <input
                    {...register('name')}
                    id="name"
                    className="w-full px-5 py-4 bg-black/30 border border-border rounded-[1.5rem] focus:outline-none focus:border-white/30 focus:bg-black/50 transition-all text-primary placeholder:text-secondary/50 backdrop-blur-md shadow-inner"
                    placeholder="Jane Doe"
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-2 ml-2">{errors.name.message}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-secondary mb-2 ml-2">Email</label>
                  <input
                    {...register('email')}
                    id="email"
                    type="email"
                    className="w-full px-5 py-4 bg-black/30 border border-border rounded-[1.5rem] focus:outline-none focus:border-white/30 focus:bg-black/50 transition-all text-primary placeholder:text-secondary/50 backdrop-blur-md shadow-inner"
                    placeholder="jane@example.com"
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-2 ml-2">{errors.email.message}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-secondary mb-2 ml-2">Subject</label>
                <input
                  {...register('subject')}
                  id="subject"
                  className="w-full px-5 py-4 bg-black/30 border border-border rounded-[1.5rem] focus:outline-none focus:border-white/30 focus:bg-black/50 transition-all text-primary placeholder:text-secondary/50 backdrop-blur-md shadow-inner"
                  placeholder="Collaboration Inquiry"
                />
                {errors.subject && <p className="text-red-400 text-xs mt-2 ml-2">{errors.subject.message}</p>}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-secondary mb-2 ml-2">Message</label>
                <textarea
                  {...register('message')}
                  id="message"
                  rows={5}
                  className="w-full px-5 py-4 bg-black/30 border border-border rounded-[1.5rem] focus:outline-none focus:border-white/30 focus:bg-black/50 transition-all text-primary placeholder:text-secondary/50 backdrop-blur-md shadow-inner resize-none"
                  placeholder="How can we work together?"
                ></textarea>
                {errors.message && <p className="text-red-400 text-xs mt-2 ml-2">{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary text-black py-4 rounded-[1.5rem] hover:scale-[1.02] transition-transform font-medium text-sm disabled:opacity-70 disabled:hover:scale-100 flex justify-center items-center backdrop-blur-md mt-4"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
