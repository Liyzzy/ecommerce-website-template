'use client'

import Link from 'next/link'
import { ShoppingBag, Star } from 'lucide-react'
import { useCartStore } from '@/store/cart'
import type { DemoProduct } from '@/lib/demo-data'

interface ProductCardProps {
  product: DemoProduct
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem)
  const isOnSale = product.compareAtPrice && product.compareAtPrice > product.price
  const discount = isOnSale
    ? Math.round(((product.compareAtPrice! - product.price) / product.compareAtPrice!) * 100)
    : 0

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem({
      id: product._id,
      name: product.name,
      price: product.price,
      image: product.images[0] || '/placeholder.jpg',
      slug: product.slug.current,
    })
  }

  return (
    <Link
      href={`/products/${product.slug.current}`}
      className="group block"
    >
      <div className="relative overflow-hidden rounded-2xl bg-white shadow-soft hover:shadow-elevated transition-all duration-500 group-hover:-translate-y-1">
        {/* Image Container */}
        <div className="relative aspect-square bg-sand-light overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-jungle/5 to-ocean/5 flex items-center justify-center">
            <div className="text-6xl opacity-30">🏝️</div>
          </div>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
            {product.featured && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gold/90 text-jungle-dark text-xs font-semibold backdrop-blur-sm">
                <Star className="w-3 h-3" fill="currentColor" />
                Featured
              </span>
            )}
            {isOnSale && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-terracotta/90 text-white text-xs font-semibold backdrop-blur-sm">
                -{discount}%
              </span>
            )}
          </div>

          {/* Quick Add Button */}
          <button
            onClick={handleAddToCart}
            className="absolute bottom-3 right-3 p-3 rounded-xl bg-jungle text-white opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-jungle-light shadow-lg z-10"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingBag className="w-4 h-4" />
          </button>

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-jungle/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-xs text-ocean font-medium mb-1 uppercase tracking-wider">
            {product.category.name}
          </p>
          <h3 className="font-heading font-semibold text-charcoal text-sm group-hover:text-jungle transition-colors line-clamp-2">
            {product.name}
          </h3>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-lg font-bold text-jungle">
              RM {product.price}
            </span>
            {isOnSale && (
              <span className="text-sm text-warm-gray line-through">
                RM {product.compareAtPrice}
              </span>
            )}
          </div>
          {!product.inStock && (
            <span className="inline-block mt-2 text-xs text-terracotta font-medium">
              Out of Stock
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
