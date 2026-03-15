'use client'

import Link from 'next/link'
import { ArrowLeft, Package, Eye } from 'lucide-react'

const demoOrders = [
  {
    id: 'SBH-240301',
    date: '2026-03-01',
    total: 334,
    status: 'delivered',
    items: [
      { name: 'Kadazan Beaded Necklace', qty: 1, price: 189 },
      { name: 'Rungus Longhouse Basket', qty: 1, price: 145 },
    ],
  },
  {
    id: 'SBH-240215',
    date: '2026-02-15',
    total: 209,
    status: 'shipped',
    items: [
      { name: 'Sabah Batik Sarong', qty: 1, price: 120 },
      { name: 'Tenom Coffee Gift Set', qty: 1, price: 89 },
    ],
  },
  {
    id: 'SBH-240201',
    date: '2026-02-01',
    total: 320,
    status: 'delivered',
    items: [
      { name: 'Bajau Pearl Earrings', qty: 1, price: 320 },
    ],
  },
  {
    id: 'SBH-240120',
    date: '2026-01-20',
    total: 463,
    status: 'delivered',
    items: [
      { name: 'Mount Kinabalu Art Print', qty: 1, price: 250 },
      { name: 'Orangutan Carved Figure', qty: 1, price: 210 },
    ],
  },
  {
    id: 'SBH-240105',
    date: '2026-01-05',
    total: 55,
    status: 'cancelled',
    items: [
      { name: 'Hinava Spice Kit', qty: 1, price: 55 },
    ],
  },
]

const statusColors: Record<string, string> = {
  pending: 'bg-gold/10 text-gold-dark',
  processing: 'bg-ocean/10 text-ocean',
  shipped: 'bg-ocean/10 text-ocean',
  delivered: 'bg-jungle/10 text-jungle',
  cancelled: 'bg-terracotta/10 text-terracotta',
}

export default function OrderHistoryPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/account"
          className="inline-flex items-center gap-2 text-sm text-warm-gray hover:text-jungle transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Account
        </Link>

        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-charcoal mb-8">
          Order History
        </h1>

        <div className="space-y-4">
          {demoOrders.map((order) => (
            <div key={order.id} className="bg-white rounded-2xl shadow-soft overflow-hidden">
              {/* Order Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-sand-dark/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-jungle/5 flex items-center justify-center">
                    <Package className="w-5 h-5 text-jungle" />
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-charcoal text-sm">
                      Order #{order.id}
                    </p>
                    <p className="text-xs text-warm-gray">{order.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize ${statusColors[order.status]}`}>
                    {order.status}
                  </span>
                  <span className="font-bold text-jungle text-sm">
                    RM {order.total.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Order Items */}
              <div className="px-5 py-4">
                <div className="space-y-2">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-sm">
                      <span className="text-charcoal">
                        {item.name} <span className="text-warm-gray">× {item.qty}</span>
                      </span>
                      <span className="text-charcoal font-medium">RM {item.price.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex justify-end">
                  <button className="inline-flex items-center gap-1.5 text-xs text-ocean hover:text-ocean-dark transition-colors font-medium">
                    <Eye className="w-3.5 h-3.5" />
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
