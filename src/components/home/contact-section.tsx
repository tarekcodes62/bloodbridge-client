'use client';

import { useState, type FormEvent } from 'react';
import { apiRequest } from '@/lib/api/api-client';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { toast } from 'sonner';
import { Reveal } from '@/components/shared/reveal';

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface ContactApiResponse {
  success: boolean;
  message: string;
}

const CONTACT_PHONE = '+8801789796062';

const initialFormData: ContactFormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    setFormData(previous => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setIsSubmitting(true);

    try {
      const response = await apiRequest<ContactApiResponse>('/contact', {
        method: 'POST',
        authenticated: false,
        body: JSON.stringify(formData),
      });

      toast.success(response.message || 'Your message was sent successfully.');

      setFormData(initialFormData);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Unable to send your message. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-white py-24">
      <div className="container-custom grid gap-12 lg:grid-cols-2">
        {/* Contact Information */}
        <Reveal>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8324A]">
              Get in touch
            </p>

            <h2 className="mt-5 max-w-lg font-heading text-4xl leading-tight text-[#253B3B] md:text-5xl">
              Every good connection starts somewhere.
            </h2>

            <p className="mt-5 max-w-md text-sm leading-8 text-[#737773]">
              Have a question about BloodBridge? Send us a message. We would
              love to hear from you and help you become part of our community.
            </p>

            <div className="mt-10 space-y-6">
              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#F7F3ED] text-[#A8324A]">
                  <Mail className="size-5" />
                </div>

                <div>
                  <h3 className="font-semibold text-[#253B3B]">
                    Send us a message
                  </h3>

                  <p className="mt-2 text-sm text-[#737773]">
                    Use the contact form to reach our team.
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#F7F3ED] text-[#A8324A]">
                  <Phone className="size-5" />
                </div>

                <div>
                  <h3 className="font-semibold text-[#253B3B]">Call us</h3>

                  <a
                    href={`tel:${CONTACT_PHONE}`}
                    className="mt-2 inline-block text-sm text-[#737773] transition-colors hover:text-[#A8324A]"
                  >
                    {CONTACT_PHONE}
                  </a>
                </div>
              </div>

              {/* Purpose */}
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#F7F3ED] text-[#A8324A]">
                  <MapPin className="size-5" />
                </div>

                <div>
                  <h3 className="font-semibold text-[#253B3B]">Our purpose</h3>

                  <p className="mt-2 text-sm text-[#737773]">
                    Connecting blood donors with people in need.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Contact Form */}
        <Reveal delay={0.2}>
          <form
            onSubmit={handleSubmit}
            className="rounded-[28px] border border-[#E5DED5] bg-[#F7F3ED] p-6 md:p-9"
          >
            <h3 className="font-heading text-2xl text-[#253B3B]">
              Send a message
            </h3>

            <p className="mt-2 text-sm text-[#737773]">
              Fill in the details below and we will receive your message.
            </p>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-semibold text-[#253B3B]"
                >
                  Your name
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={100}
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-[#E5DED5] bg-white px-4 py-3 text-sm text-[#253B3B] outline-none transition focus:border-[#A8324A]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-semibold text-[#253B3B]"
                >
                  Email address
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-[#E5DED5] bg-white px-4 py-3 text-sm text-[#253B3B] outline-none transition focus:border-[#A8324A]"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-2 block text-sm font-semibold text-[#253B3B]"
              >
                Subject
              </label>

              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                minLength={3}
                maxLength={150}
                value={formData.subject}
                onChange={handleChange}
                placeholder="What is your message about?"
                className="w-full rounded-xl border border-[#E5DED5] bg-white px-4 py-3 text-sm text-[#253B3B] outline-none transition focus:border-[#A8324A]"
              />
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm font-semibold text-[#253B3B]"
              >
                Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                required
                minLength={10}
                maxLength={2000}
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className="w-full resize-none rounded-xl border border-[#E5DED5] bg-white px-4 py-3 text-sm text-[#253B3B] outline-none transition focus:border-[#A8324A]"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#641C32] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#A8324A] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? 'Sending...' : 'Send message'}

              {!isSubmitting && <ArrowRight className="size-4" />}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
