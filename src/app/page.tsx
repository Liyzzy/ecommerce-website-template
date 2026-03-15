'use client'

import Link from 'next/link'
import { ArrowRight, Star, Truck, Shield, Heart } from 'lucide-react'
import ProductCard from '@/components/ui/ProductCard'
import { demoProducts, demoCategories } from '@/lib/demo-data'

export default function HomePage() {
  const featuredProducts = demoProducts.filter((p) => p.featured)

  return (
    <>
      {/* ===== Hero Section ===== */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 sabah-gradient" />
        <div className="absolute inset-0 sabah-pattern opacity-30" />

        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-gold/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-ocean/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-gold text-sm font-medium mb-6 animate-fade-in-up">
              <Star className="w-4 h-4" fill="currentColor" />
              Authentic Borneo Heritage
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight animate-fade-in-up stagger-1">
              Discover the
              <br />
              <span className="text-gold">Beauty of Sabah</span>
            </h1>
            <p className="mt-6 text-lg text-white/70 leading-relaxed max-w-lg animate-fade-in-up stagger-2">
              Explore our curated collection of handcrafted treasures from the heart of Malaysian Borneo.
              Each piece tells a story of tradition, nature, and artistry.
            </p>
            <div className="flex flex-wrap gap-4 mt-8 animate-fade-in-up stagger-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gold text-jungle-dark font-semibold hover:bg-gold-light transition-all btn-hover-lift"
                id="hero-shop-now"
              >
                Shop Now
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition-all"
                id="hero-our-story"
              >
                Our Story
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            <path d="M0 120L48 110C96 100 192 80 288 70C384 60 480 60 576 65C672 70 768 80 864 85C960 90 1056 90 1152 82.5C1248 75 1344 60 1392 52.5L1440 45V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z" fill="#FEFCF9" />
          </svg>
        </div>
      </section>

      {/* ===== Features Strip ===== */}
      <section className="py-8 border-b border-sand-dark/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: Truck, title: 'Free Shipping', desc: 'On orders above RM 200' },
              { icon: Shield, title: 'Authentic Products', desc: 'Verified local artisans' },
              { icon: Heart, title: 'Support Communities', desc: 'Every purchase helps' },
            ].map((feature) => (
              <div key={feature.title} className="flex items-center gap-3 justify-center sm:justify-start">
                <div className="w-10 h-10 rounded-lg bg-jungle/5 flex items-center justify-center text-jungle flex-shrink-0">
                  <feature.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-charcoal text-sm">{feature.title}</p>
                  <p className="text-xs text-warm-gray">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Categories ===== */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-charcoal">
              Explore Our <span className="sabah-gradient-text">Collections</span>
            </h2>
            <p className="mt-3 text-warm-gray max-w-md mx-auto">
              Browse through our carefully curated categories inspired by Sabah&apos;s rich heritage
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {demoCategories.map((cat) => (
              <Link
                key={cat._id}
                href={`/products?category=${cat.slug.current}`}
                className="group relative overflow-hidden rounded-2xl aspect-[4/5] bg-sand-light"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-jungle/80 via-jungle/20 to-transparent z-10" />
                <div className="absolute inset-0 bg-gradient-to-br from-jungle/10 to-ocean/10 flex items-center justify-center">
                  <span className="text-4xl opacity-40">
                    {cat.name === 'Handicrafts' && '🎨'}
                    {cat.name === 'Textiles' && '🧵'}
                    {cat.name === 'Local Delicacies' && '🍯'}
                    {cat.name === 'Jewelry' && '💎'}
                    {cat.name === 'Home & Living' && '🏠'}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                  <h3 className="font-heading font-semibold text-white text-sm group-hover:text-gold transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-white/60 mt-1 line-clamp-2">{cat.description}</p>
                </div>
                <div className="absolute inset-0 group-hover:scale-105 transition-transform duration-500 z-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Featured Products ===== */}
      <section className="py-16 lg:py-20 bg-sand-light/50 sabah-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-charcoal">
                Featured <span className="sabah-gradient-text">Treasures</span>
              </h2>
              <p className="mt-3 text-warm-gray">
                Our most loved handcrafted pieces from Sabah artisans
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-medium text-jungle hover:text-ocean transition-colors group"
            >
              View All Products
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== Story Section ===== */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-sand-light">
                <div className="w-full h-full bg-gradient-to-br from-jungle/10 to-ocean/10 flex items-center justify-center">
                  <span className="text-8xl opacity-40">🏔️</span>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-40 h-40 rounded-2xl overflow-hidden bg-sand shadow-elevated hidden sm:block">
                <div className="w-full h-full bg-gradient-to-br from-gold/20 to-terracotta/10 flex items-center justify-center">
                  <span className="text-4xl opacity-50">🌺</span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-gold/10 text-gold-dark text-xs font-semibold uppercase tracking-wider mb-4">
                Our Heritage
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-charcoal">
                The Spirit of
                <br />
                <span className="sabah-gradient-text">North Borneo</span>
              </h2>
              <p className="mt-5 text-warm-gray leading-relaxed">
                Sabah, known as &quot;The Land Below the Wind,&quot; is home to one of the world&apos;s most diverse
                ecosystems and a tapestry of indigenous cultures. Our mission is to bring the beauty of
                Sabahan craftsmanship to the world, while supporting the communities that have preserved
                these traditions for generations.
              </p>
              <p className="mt-4 text-warm-gray leading-relaxed">
                Every product in our collection is thoughtfully sourced from local artisans across Sabah —
                from the weavers of Kudat to the pearl farmers of the Sulu Sea, from the coffee growers
                of Tenom to the woodcarvers of the interior highlands.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-xl bg-jungle text-white font-medium text-sm hover:bg-jungle-light transition-colors btn-hover-lift"
                id="story-learn-more"
              >
                Learn Our Story
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA Section ===== */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl sabah-gradient p-10 sm:p-16 text-center">
            <div className="absolute inset-0 sabah-pattern opacity-20" />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-4">
                Start Your Sabah Journey
              </h2>
              <p className="text-white/70 max-w-md mx-auto mb-8">
                Join thousands of customers who have discovered the magic of authentic Borneo craftsmanship
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gold text-jungle-dark font-semibold text-sm hover:bg-gold-light transition-colors btn-hover-lift"
                id="cta-explore"
              >
                Explore Collection
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
