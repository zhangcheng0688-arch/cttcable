import { company } from '@/lib/company';
import { Check, Building2, ShieldCheck, Users, Trophy } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Shenzhen Chengtiantai Cable - 40+ years of cable manufacturing excellence serving 30+ countries worldwide.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">About CTT CABLE</h1>
          <p className="text-lg text-gray-300 max-w-2xl">
            Founded in 1983 with a commitment to quality and innovation, Shenzhen Chengtiantai Cable has grown into a leading cable manufacturer serving global markets.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Who We Are</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Shenzhen Chengtiantai Cable Industry Development Co., Ltd. is a large-scale modern enterprise integrating R&D, production, and sales of wire and cable products. Certified as a National High-Tech Enterprise, we are recognized among the Top 100 Competitive Cable Enterprises in China and Top 20 in Guangdong Province.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                With 8 specialized workshops, a dedicated quality control center, and a team of 400-500 skilled professionals, we deliver high-quality cable solutions that meet international standards.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Founded", value: "1983" },
                  { label: "Employees", value: "400-500" },
                  { label: "Workshops", value: "8" },
                  { label: "Exports To", value: "30+ Countries" },
                ].map((item) => (
                  <div key={item.label} className="bg-gray-50 rounded-lg p-4">
                    <p className="text-2xl font-bold text-red-600">{item.value}</p>
                    <p className="text-sm text-gray-500">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gray-100 rounded-2xl overflow-hidden border border-gray-200">
              <img
                src="https://img.cttcable.com/photo/cl16374622-shenzhen_chengtiantai_cable_industry_development_co_ltd.jpg"
                alt="CTT CABLE Factory"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Every cable we produce reflects our commitment to excellence.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Trophy, title: "Quality First", desc: "Even the best product quality depends on the people behind it. We maintain strict QC at every stage." },
              { icon: Users, title: "Customer Focus", desc: "We provide 24/7 technical support and customize solutions to meet your specific requirements." },
              { icon: ShieldCheck, title: "Safety & Compliance", desc: "All products comply with IEC, BS, and international standards. Fully certified manufacturing processes." },
              { icon: Building2, title: "Innovation", desc: "Continuously upgrading our facilities and techniques to deliver better, more efficient cable solutions." },
            ].map((value) => (
              <div key={value.title} className="bg-white rounded-xl p-6 border border-gray-200 text-center">
                <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <value.icon size={28} className="text-red-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Control */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Quality Control</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our quality control system operates throughout the entire production process — from raw material inspection to final product testing.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {company.qcEquipment.map((eq) => (
              <div key={eq} className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-center hover:border-red-200 transition-colors">
                <Check size={20} className="text-green-600 mx-auto mb-2" />
                <p className="text-sm text-gray-700 font-medium">{eq}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
