'use client'

import Link from 'next/link'
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/store/cart'
import { useState, useEffect } from 'react'

export default function CartPage() {
  const { items, removeItem, updateQuantity, cartTotal, clearCart } = useCartStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="pt-28 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="skeleton h-8 w-48 mb-8" />
          <div className="skeleton h-64 w-full rounded-2xl" />
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="pt-28 pb-20 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-20 h-20 rounded-2xl bg-sand-light flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-10 h-10 text-warm-gray" />
          </div>
          <h1 className="text-2xl font-heading font-bold text-charcoal">Your Cart is Empty</h1>
          <p className="text-warm-gray mt-3">
            Looks like you haven&apos;t added any treasures yet.
            Start exploring our collection!
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-xl bg-jungle text-white font-medium text-sm hover:bg-jungle-light transition-colors btn-hover-lift"
            id="cart-continue-shopping"
          >
            Continue Shopping
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-charcoal">
            Shopping Cart
          </h1>
          <button
            onClick={clearCart}
            className="text-sm text-terracotta hover:text-terracotta-dark transition-colors font-medium"
            id="clear-cart"
          >
            Clear All
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-4 sm:p-5 shadow-soft flex gap-4 animate-fade-in"
              >
                {/* Item Image */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-sand-light flex-shrink-0">
                  <div className="w-full h-full bg-gradient-to-br from-jungle/5 to-ocean/5 flex items-center justify-center">
                    <span className="text-3xl opacity-30">🏝️</span>
                  </div>
                </div>

                {/* Item Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/products/${item.slug}`}
                      className="font-heading font-semibold text-charcoal hover:text-jungle transition-colors text-sm sm:text-base line-clamp-2"
                    >
                      {item.name}
                    </Link>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-1.5 rounded-lg hover:bg-terracotta/10 text-warm-gray hover:text-terracotta transition-all flex-shrink-0"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-lg font-bold text-jungle mt-1">
                    RM {item.price}
                  </p>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-3 mt-3">
                    <div className="flex items-center rounded-lg border border-sand-dark/20 overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 hover:bg-sand-light transition-colors text-charcoal"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-4 py-1.5 text-sm font-medium text-charcoal bg-white min-w-[40px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:bg-sand-light transition-colors text-charcoal"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-sm text-warm-gray">
                      Subtotal: <span className="font-semibold text-charcoal">RM {(item.price * item.quantity).toFixed(2)}</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-soft sticky top-24">
              <h2 className="font-heading font-bold text-charcoal text-lg mb-5">
                Order Summary
              </h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-warm-gray">
                  <span>Subtotal ({items.reduce((sum, i) => sum + i.quantity, 0)} items)</span>
                  <span className="font-medium text-charcoal">RM {cartTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-warm-gray">
                  <span>Shipping</span>
                  <span className="font-medium text-jungle">
                    {cartTotal() >= 200 ? 'Free' : 'RM 15.00'}
                  </span>
                </div>
                {cartTotal() < 200 && (
                  <p className="text-xs text-ocean bg-ocean/5 rounded-lg px-3 py-2">
                    Add RM {(200 - cartTotal()).toFixed(2)} more for free shipping!
                  </p>
                )}
              </div>

              <div className="border-t border-sand-dark/10 mt-5 pt-5">
                <div className="flex justify-between items-center">
                  <span className="font-heading font-bold text-charcoal">Total</span>
                  <span className="text-2xl font-bold text-jungle">
                    RM {(cartTotal() + (cartTotal() >= 200 ? 0 : 15)).toFixed(2)}
                  </span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="block w-full mt-6 px-6 py-4 rounded-xl bg-jungle text-white text-center font-semibold hover:bg-jungle-light transition-colors btn-hover-lift text-sm"
                id="proceed-checkout"
              >
                Proceed to Checkout
              </Link>

              <Link
                href="/products"
                className="block w-full mt-3 px-6 py-3 rounded-xl border border-sand-dark/20 text-charcoal text-center text-sm font-medium hover:bg-sand-light transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
