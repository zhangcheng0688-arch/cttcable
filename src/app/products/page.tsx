import Link from 'next/link';
import { products, categories } from '@/lib/products';
import { ChevronRight, Search } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Cable Products",
  description: "Explore our comprehensive range of cables: flame retardant, LSZH, XLPE power, copper building wire, solar, LAN, control, fiber optic, and more.",
};

export default function ProductsPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Our Products</h1>
          <p className="text-lg text-gray-300 max-w-2xl">
            Comprehensive cable solutions for power transmission, building wiring, renewable energy, data communication, and industrial control.
          </p>
        </div>
      </section>

      {/* Category Filter Bar */}
      <section className="bg-white border-b border-gray-200 sticky top-16 md:top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 overflow-x-auto">
          <div className="flex space-x-3 min-w-max">
            <Link
              href="/products"
              className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg"
            >
              All Products
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-lg transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {products.map((product, index) => (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl hover:border-red-200 transition-all duration-300"
              >
                <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading={index < 3 ? undefined : "lazy"}
                  />
                </div>
                <div className="p-5">
                  <span className="text-xs font-medium text-red-600 bg-red-50 px-2.5 py-1 rounded-full">
                    {product.category}
                  </span>
                  <h3 className="text-lg font-semibold text-gray-900 mt-3 group-hover:text-red-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                    {product.description.slice(0, 120)}...
                  </p>
                  <div className="flex items-center text-red-600 text-sm font-medium mt-4">
                    Learn More <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
