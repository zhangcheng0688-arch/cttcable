import Link from 'next/link';
import { company, navLinks } from '@/lib/company';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">CTT</span>
              </div>
              <span className="font-bold text-white text-lg">CTT CABLE</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              {company.slogan}
            </p>
            <div className="flex space-x-3">
              <a href={company.social.facebook} target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-gray-800 hover:bg-red-600 rounded-lg flex items-center justify-center transition-colors" aria-label="Facebook">
                <ExternalLink size={16} />
              </a>
              <a href={company.social.linkedin} target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-gray-800 hover:bg-red-600 rounded-lg flex items-center justify-center transition-colors" aria-label="LinkedIn">
                <ExternalLink size={16} />
              </a>
              <a href={company.social.youtube} target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-gray-800 hover:bg-red-600 rounded-lg flex items-center justify-center transition-colors" aria-label="YouTube">
                <ExternalLink size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-red-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-white font-semibold mb-4">Products</h3>
            <ul className="space-y-3">
              {['Power Cables', 'Building Wires', 'Solar Cables', 'LAN Cables', 'Control Cables'].map((item) => (
                <li key={item}>
                  <Link href="/products" className="text-sm text-gray-400 hover:text-red-400 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin size={16} className="mt-0.5 text-red-400 shrink-0" />
                <span className="text-sm text-gray-400">{company.address.split(',')[0]}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={16} className="text-red-400 shrink-0" />
                <a href={`mailto:${company.email}`} className="text-sm text-gray-400 hover:text-red-400 transition-colors">{company.email}</a>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={16} className="text-red-400 shrink-0" />
                <a href={`tel:${company.phone}`} className="text-sm text-gray-400 hover:text-red-400 transition-colors">{company.phone}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">
              © 2017 - {new Date().getFullYear()} {company.name}. All Rights Reserved.
            </p>
            <div className="flex space-x-6">
              <Link href="/privacy" className="text-sm text-gray-500 hover:text-red-400 transition-colors">Privacy Policy</Link>
              <Link href="/sitemap" className="text-sm text-gray-500 hover:text-red-400 transition-colors">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
