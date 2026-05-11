import { company } from '@/lib/company';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact CTT CABLE for inquiries, quotes, and technical support. Email: annie@cttcable.com, Phone: +86 13670012325.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg text-gray-300 max-w-2xl">
            Get in touch with our sales team for product inquiries, custom requirements, or technical support.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Get In Touch</h2>
              <p className="text-gray-600 mb-8">
                We&apos;re here to help with your cable requirements. Whether you need a quote, technical specifications, or custom solutions, our team is ready to assist.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center shrink-0">
                    <Mail size={22} className="text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Email</h3>
                    <a href={`mailto:${company.email}`} className="text-gray-600 hover:text-red-600 transition-colors">
                      {company.email}
                    </a>
                    <p className="text-sm text-gray-400">We respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center shrink-0">
                    <Phone size={22} className="text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Phone</h3>
                    <a href={`tel:${company.phone}`} className="text-gray-600 hover:text-red-600 transition-colors">
                      {company.phone}
                    </a>
                    <p className="text-sm text-gray-400">Monday - Friday, 9:00 - 18:00 CST</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin size={22} className="text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Address</h3>
                    <p className="text-gray-600 text-sm leading-relaxed max-w-sm">
                      {company.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center shrink-0">
                    <Clock size={22} className="text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Working Hours</h3>
                    <p className="text-gray-600">Monday - Friday: 9:00 - 18:00 (CST)</p>
                    <p className="text-sm text-gray-400">24/7 online inquiry support available</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send Us an Inquiry</h2>
              <form
                action={`mailto:${company.email}`}
                method="GET"
                encType="text/plain"
                className="space-y-5"
              >
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1.5">Subject *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all"
                    placeholder="e.g., Quotation for XLPE Power Cable"
                  />
                </div>
                <div>
                  <label htmlFor="body" className="block text-sm font-medium text-gray-700 mb-1.5">Message *</label>
                  <textarea
                    id="body"
                    name="body"
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all resize-y"
                    placeholder="Please include product name, quantity, specifications, and delivery destination..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors shadow-lg shadow-red-600/25"
                >
                  Send Inquiry via Email
                </button>
                <p className="text-xs text-gray-400 text-center">
                  Your inquiry will be sent directly to {company.email}. We&apos;ll get back to you within 24 hours.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
