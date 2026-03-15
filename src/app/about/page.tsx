import Link from 'next/link'
import { ArrowRight, Heart, Users, Globe, Award } from 'lucide-react'

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-24 pb-16 sabah-gradient relative overflow-hidden">
        <div className="absolute inset-0 sabah-pattern opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-gold text-sm font-medium mb-6">Our Story</span>
          <h1 className="text-3xl sm:text-5xl font-heading font-bold text-white max-w-2xl mx-auto">
            Celebrating the Heritage of <span className="text-gold">Sabah</span>
          </h1>
          <p className="mt-5 text-white/60 max-w-xl mx-auto">
            Bridging the artisans of Malaysian Borneo with the world, one handcrafted treasure at a time
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="aspect-[4/3] bg-sand-light rounded-2xl flex items-center justify-center">
              <span className="text-8xl opacity-40">🏔️</span>
            </div>
            <div>
              <h2 className="text-3xl font-heading font-bold text-charcoal">
                The Land <span className="sabah-gradient-text">Below the Wind</span>
              </h2>
              <p className="mt-5 text-warm-gray leading-relaxed">
                Sabah, the northernmost state of Malaysian Borneo, is a land of majestic mountains, ancient rainforests, and vibrant indigenous cultures. Home to over 30 ethnic groups, Sabah boasts one of the richest cultural tapestries in Southeast Asia.
              </p>
              <p className="mt-4 text-warm-gray leading-relaxed">
                At Sabah Treasures, we partner directly with local artisans from communities across the state — from the Kadazan-Dusun weavers to the Bajau pearl craftspeople — to bring their extraordinary creations to a global audience while ensuring fair compensation and cultural preservation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-sand-light/50 sabah-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-heading font-bold text-charcoal text-center mb-12">
            Our <span className="sabah-gradient-text">Values</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Heart, title: 'Authenticity', desc: 'Every product is genuinely handcrafted by local artisans using traditional techniques.' },
              { icon: Users, title: 'Community', desc: 'We invest directly in artisan communities, supporting their livelihoods and preserving traditions.' },
              { icon: Globe, title: 'Sustainability', desc: 'We use eco-friendly packaging and support sustainably sourced materials from Borneo.' },
              { icon: Award, title: 'Quality', desc: 'Each piece is carefully curated and quality-checked before reaching our customers.' },
            ].map((val) => (
              <div key={val.title} className="bg-white rounded-2xl p-6 shadow-soft text-center hover:shadow-elevated transition-all">
                <div className="w-14 h-14 rounded-2xl sabah-gradient flex items-center justify-center text-white mx-auto mb-4">
                  <val.icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-semibold text-charcoal mb-2">{val.title}</h3>
                <p className="text-sm text-warm-gray">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-heading font-bold text-charcoal mb-4">
            Meet Our <span className="sabah-gradient-text">Team</span>
          </h2>
          <p className="text-warm-gray max-w-md mx-auto mb-12">
            A passionate group dedicated to sharing Sabah&apos;s treasures with the world
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
            {[
              { name: 'Aishah R.', role: 'Founder' },
              { name: 'David W.', role: 'Artisan Relations' },
              { name: 'Priya M.', role: 'Creative Director' },
            ].map((member) => (
              <div key={member.name}>
                <div className="w-24 h-24 rounded-2xl bg-sand-light mx-auto mb-3 flex items-center justify-center">
                  <span className="text-3xl opacity-40">👤</span>
                </div>
                <h3 className="font-heading font-semibold text-charcoal text-sm">{member.name}</h3>
                <p className="text-xs text-warm-gray">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / CTA */}
      <section id="contact" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sabah-gradient rounded-3xl p-10 sm:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 sabah-pattern opacity-20" />
            <div className="relative z-10">
              <h2 className="text-3xl font-heading font-bold text-white mb-4">Get in Touch</h2>
              <p className="text-white/70 max-w-md mx-auto mb-8">
                Have questions about our products or interested in partnering with us? We&apos;d love to hear from you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="mailto:hello@sabahtreasures.com" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gold text-jungle-dark font-semibold text-sm hover:bg-gold-light transition-colors btn-hover-lift">
                  Email Us <ArrowRight className="w-4 h-4" />
                </a>
                <Link href="/products" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition-colors">
                  Browse Products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
