import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us | TripDM',
  description:
    'Get in touch with the TripDM team for traveler support, agency partnerships, verification inquiries, or general feedback at tripdm26@gmail.com.',
  alternates: {
    canonical: 'https://tripdm.com/contact-us',
  },
};

export default function ContactUsPage() {
  return (
    <div className="prose prose-sm md:prose-base max-w-none text-slate-700 font-sans">
      <h1 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight uppercase mb-1">
        CONTACT US
      </h1>
      <p className="text-xs sm:text-sm text-slate-500 font-semibold mb-8">
        We&apos;re here to help travelers and verified travel agencies connect seamlessly.
      </p>

      <div className="space-y-8">
        <section>
          <p className="mb-4">
            Have a question about planning your next trip, need assistance with an existing inquiry, or want to partner with{' '}
            <strong>TripDM</strong> as a verified travel agency? Reach out to our team directly and we will be happy to assist you.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Official Support Email</h2>
          <p className="mb-3">
            For general inquiries, traveler assistance, and agency support, email us at:{' '}
            <a
              href="mailto:tripdm26@gmail.com"
              className="font-semibold text-slate-900 underline underline-offset-4 hover:text-slate-700 transition-colors"
            >
              tripdm26@gmail.com
            </a>
          </p>
          <a
            href="mailto:tripdm26@gmail.com?subject=TripDM%20Support%20Inquiry"
            className="not-prose inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors"
          >
            <Mail className="w-4 h-4" />
            Send Email
          </a>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">1. Traveler Support</h2>
          <p>
            Need help finding a destination expert, managing your messages, or reporting an issue with a travel package? Email us at{' '}
            <a href="mailto:tripdm26@gmail.com" className="font-medium text-slate-900 underline hover:text-slate-700">
              tripdm26@gmail.com
            </a>{' '}
            with your account details.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">2. Agency Partnerships</h2>
          <p>
            Are you a licensed travel agency or local tour operator looking to join TripDM? You can register via our{' '}
            <Link href="/agencytripdm" className="font-medium text-slate-900 underline hover:text-slate-700">
              Agency Portal
            </Link>{' '}
            or write to us for onboarding assistance.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">3. Response Time</h2>
          <p>
            Our support team reviews all emails Monday through Saturday and typically responds within{' '}
            <strong>24–48 business hours</strong>.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">4. Connect on Social Media</h2>
          <p className="mb-2">
            Follow TripDM for travel inspiration, verified destination guides, and platform updates:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <a
                href="https://www.instagram.com/tripdm_official/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-slate-900 underline hover:text-slate-700"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://www.facebook.com/profile.php?id=61594024299870"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-slate-900 underline hover:text-slate-700"
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                href="https://www.youtube.com/@TripDm"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-slate-900 underline hover:text-slate-700"
              >
                YouTube
              </a>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
