'use client'

import { Suspense } from 'react'
import ProductCatalog from './ProductCatalog'

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="skeleton h-48 w-full rounded-2xl mb-8" />
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map(i => <div key={i} className="skeleton h-72 rounded-2xl" />)}
          </div>
        </div>
      </div>
    }>
      <ProductCatalog />
    </Suspense>
  )
}
