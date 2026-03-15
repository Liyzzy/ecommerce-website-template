'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, CreditCard, Lock, Check } from 'lucide-react'
import { useCartStore } from '@/store/cart'

export default function CheckoutPage() {
  const { items, cartTotal, clearCart } = useCartStore()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  const shipping = cartTotal() >= 200 ? 0 : 15
  const total = cartTotal() + shipping

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      setIsComplete(true)
      clearCart()
      setIsSubmitting(false)
    }, 2000)
  }

  if (isComplete) {
    return (
      <div className="pt-28 pb-20 text-center">
        <div className="max-w-md mx-auto animate-fade-in-up">
          <div className="w-20 h-20 rounded-full bg-jungle/10 flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-jungle" />
          </div>
          <h1 className="text-2xl font-heading font-bold text-charcoal">Order Confirmed!</h1>
          <p className="text-warm-gray mt-3">
            Thank you for your purchase. You&apos;ll receive an order confirmation email shortly.
          </p>
          <p className="text-sm text-ocean mt-2">Order #SBH-{Date.now().toString().slice(-6)}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
            <Link
              href="/account/orders"
              className="px-6 py-3 rounded-xl bg-jungle text-white font-medium text-sm hover:bg-jungle-light transition-colors"
            >
              View Order History
            </Link>
            <Link
              href="/products"
              className="px-6 py-3 rounded-xl border border-sand-dark/20 text-charcoal font-medium text-sm hover:bg-sand-light transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (items.length === 0 && !isComplete) {
    return (
      <div className="pt-28 pb-20 text-center">
        <h1 className="text-2xl font-heading font-bold text-charcoal">Your cart is empty</h1>
        <Link href="/products" className="inline-flex items-center gap-2 mt-4 text-jungle hover:text-ocean transition-colors text-sm font-medium">
          <ArrowLeft className="w-4 h-4" /> Back to Shop
        </Link>
      </div>
    )
  }

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/cart"
          className="inline-flex items-center gap-2 text-sm text-warm-gray hover:text-jungle transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Cart
        </Link>

        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-charcoal mb-8">
          Checkout
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact */}
              <div className="bg-white rounded-2xl p-6 shadow-soft">
                <h2 className="font-heading font-bold text-charcoal mb-4">Contact Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-charcoal-light mb-1.5">First Name</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 focus:border-ocean/40 text-sm transition-all"
                      placeholder="John"
                      id="checkout-first-name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-charcoal-light mb-1.5">Last Name</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 focus:border-ocean/40 text-sm transition-all"
                      placeholder="Doe"
                      id="checkout-last-name"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-charcoal-light mb-1.5">Email</label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 focus:border-ocean/40 text-sm transition-all"
                      placeholder="john@example.com"
                      id="checkout-email"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-charcoal-light mb-1.5">Phone</label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 focus:border-ocean/40 text-sm transition-all"
                      placeholder="+60 12-345-6789"
                      id="checkout-phone"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping */}
              <div className="bg-white rounded-2xl p-6 shadow-soft">
                <h2 className="font-heading font-bold text-charcoal mb-4">Shipping Address</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-charcoal-light mb-1.5">Address</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 focus:border-ocean/40 text-sm transition-all"
                      placeholder="123 Jalan Gaya"
                      id="checkout-address"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-charcoal-light mb-1.5">City</label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 focus:border-ocean/40 text-sm transition-all"
                        placeholder="Kota Kinabalu"
                        id="checkout-city"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-charcoal-light mb-1.5">Postcode</label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 focus:border-ocean/40 text-sm transition-all"
                        placeholder="88000"
                        id="checkout-postcode"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-charcoal-light mb-1.5">State</label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 focus:border-ocean/40 text-sm transition-all"
                        placeholder="Sabah"
                        id="checkout-state"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-charcoal-light mb-1.5">Country</label>
                      <input
                        type="text"
                        required
                        defaultValue="Malaysia"
                        className="w-full px-4 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 focus:border-ocean/40 text-sm transition-all"
                        id="checkout-country"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="bg-white rounded-2xl p-6 shadow-soft">
                <div className="flex items-center gap-2 mb-4">
                  <CreditCard className="w-5 h-5 text-jungle" />
                  <h2 className="font-heading font-bold text-charcoal">Payment</h2>
                </div>
                <div className="bg-sand-light/50 rounded-xl p-5 border border-sand-dark/10">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-charcoal-light mb-1.5">Card Number</label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 focus:border-ocean/40 text-sm transition-all bg-white"
                        placeholder="4242 4242 4242 4242"
                        id="checkout-card"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-charcoal-light mb-1.5">Expiry</label>
                        <input
                          type="text"
                          required
                          className="w-full px-4 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 focus:border-ocean/40 text-sm transition-all bg-white"
                          placeholder="MM/YY"
                          id="checkout-expiry"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-charcoal-light mb-1.5">CVC</label>
                        <input
                          type="text"
                          required
                          className="w-full px-4 py-3 rounded-xl border border-sand-dark/20 text-charcoal focus:outline-none focus:ring-2 focus:ring-ocean/20 focus:border-ocean/40 text-sm transition-all bg-white"
                          placeholder="123"
                          id="checkout-cvc"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-4 text-xs text-warm-gray">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Secured by Stripe. Your card information is encrypted.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 shadow-soft sticky top-24">
                <h2 className="font-heading font-bold text-charcoal text-lg mb-5">
                  Order Summary
                </h2>

                <div className="space-y-3 mb-5">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <div className="w-14 h-14 rounded-lg bg-sand-light flex-shrink-0 flex items-center justify-center">
                        <span className="text-lg opacity-30">🏝️</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-charcoal truncate">{item.name}</p>
                        <p className="text-xs text-warm-gray">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-sm font-medium text-charcoal whitespace-nowrap">
                        RM {(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-sand-dark/10 pt-4 space-y-2 text-sm">
                  <div className="flex justify-between text-warm-gray">
                    <span>Subtotal</span>
                    <span className="text-charcoal">RM {cartTotal().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-warm-gray">
                    <span>Shipping</span>
                    <span className="text-charcoal">{shipping === 0 ? 'Free' : `RM ${shipping.toFixed(2)}`}</span>
                  </div>
                </div>

                <div className="border-t border-sand-dark/10 mt-4 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="font-heading font-bold text-charcoal">Total</span>
                    <span className="text-xl font-bold text-jungle">RM {total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  onClick={handleSubmit}
                  className="w-full mt-6 px-6 py-4 rounded-xl bg-jungle text-white font-semibold text-sm hover:bg-jungle-light transition-colors btn-hover-lift disabled:opacity-70 flex items-center justify-center gap-2"
                  id="place-order-btn"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      Place Order — RM {total.toFixed(2)}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
