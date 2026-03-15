'use client'

import { use } from 'react'
import Link from 'next/link'
import { ShoppingBag, Heart, ArrowLeft, Star, Truck, Shield } from 'lucide-react'
import { useCartStore } from '@/store/cart'
import ProductCard from '@/components/ui/ProductCard'
import Reviews from '@/components/products/Reviews'
import { demoProducts } from '@/lib/demo-data'

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const addItem = useCartStore((s) => s.addItem)

  const product = demoProducts.find((p) => p.slug.current === slug)

  if (!product) {
    return (
      <div className="pt-32 pb-20 text-center">
        <div className="text-6xl mb-4">😕</div>
        <h1 className="text-2xl font-heading font-bold text-charcoal">Product Not Found</h1>
        <p className="text-warm-gray mt-2">The product you&apos;re looking for doesn&apos;t exist.</p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-xl bg-jungle text-white font-medium text-sm hover:bg-jungle-light transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Shop
        </Link>
      </div>
    )
  }

  const isOnSale = product.compareAtPrice && product.compareAtPrice > product.price
  const relatedProducts = demoProducts
    .filter((p) => p.category.slug.current === product.category.slug.current && p._id !== product._id)
    .slice(0, 4)

  const handleAddToCart = () => {
    addItem({
      id: product._id,
      name: product.name,
      price: product.price,
      image: product.images[0] || '/placeholder.jpg',
      slug: product.slug.current,
    })
  }

  return (
    <>
      <div className="pt-24 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-warm-gray mb-8">
            <Link href="/" className="hover:text-jungle transition-colors">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-jungle transition-colors">Shop</Link>
            <span>/</span>
            <Link href={`/products?category=${product.category.slug.current}`} className="hover:text-jungle transition-colors">
              {product.category.name}
            </Link>
            <span>/</span>
            <span className="text-charcoal font-medium truncate">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="aspect-square rounded-2xl overflow-hidden bg-sand-light">
                <div className="w-full h-full bg-gradient-to-br from-jungle/5 to-ocean/5 flex items-center justify-center">
                  <span className="text-8xl opacity-30">🏝️</span>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="aspect-square rounded-xl overflow-hidden bg-sand-light cursor-pointer hover:ring-2 ring-ocean/30 transition-all">
                    <div className="w-full h-full bg-gradient-to-br from-jungle/5 to-ocean/5 flex items-center justify-center">
                      <span className="text-2xl opacity-30">🏝️</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-ocean/10 text-ocean text-xs font-semibold uppercase tracking-wider">
                {product.category.name}
              </span>
              <h1 className="mt-3 text-2xl sm:text-3xl font-heading font-bold text-charcoal">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mt-3">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 text-gold" fill={star <= 4 ? 'currentColor' : 'none'} />
                  ))}
                </div>
                <span className="text-sm text-warm-gray">(24 reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3 mt-5">
                <span className="text-3xl font-bold text-jungle">RM {product.price}</span>
                {isOnSale && (
                  <>
                    <span className="text-lg text-warm-gray line-through">RM {product.compareAtPrice}</span>
                    <span className="px-2 py-1 rounded-lg bg-terracotta/10 text-terracotta text-xs font-semibold">
                      Save RM {(product.compareAtPrice! - product.price)}
                    </span>
                  </>
                )}
              </div>

              {/* Description */}
              <p className="mt-6 text-warm-gray leading-relaxed">
                {product.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-5">
                {product.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-sand-light text-charcoal-light text-xs font-medium">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex gap-3 mt-8">
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-jungle text-white font-semibold hover:bg-jungle-light transition-colors btn-hover-lift disabled:opacity-50 disabled:cursor-not-allowed"
                  id="add-to-cart-btn"
                >
                  <ShoppingBag className="w-5 h-5" />
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>
                <button
                  className="p-4 rounded-xl border-2 border-sand-dark/20 text-charcoal hover:border-terracotta hover:text-terracotta transition-all"
                  aria-label="Add to wishlist"
                >
                  <Heart className="w-5 h-5" />
                </button>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-sand-dark/10">
                <div className="flex items-center gap-3">
                  <Truck className="w-5 h-5 text-jungle" />
                  <div>
                    <p className="text-sm font-medium text-charcoal">Free Shipping</p>
                    <p className="text-xs text-warm-gray">On orders over RM 200</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-jungle" />
                  <div>
                    <p className="text-sm font-medium text-charcoal">Authenticity Guarantee</p>
                    <p className="text-xs text-warm-gray">Verified artisan products</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Reviews */}
          <Reviews productId={product._id} />
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-sand-light/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-heading font-bold text-charcoal mb-8">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
