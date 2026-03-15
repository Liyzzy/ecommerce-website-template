'use client'

import { useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import ProductCard from '@/components/ui/ProductCard'
import { demoProducts, demoCategories } from '@/lib/demo-data'

export default function ProductCatalog() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get('category') || ''
  const initialSearch = searchParams.get('search') || ''

  const [searchQuery, setSearchQuery] = useState(initialSearch)
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [sortBy, setSortBy] = useState('featured')
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const filteredProducts = useMemo(() => {
    let products = [...demoProducts]
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      products = products.filter(p =>
        p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.tags.some(t => t.toLowerCase().includes(q))
      )
    }
    if (selectedCategory) {
      products = products.filter(p => p.category.slug.current === selectedCategory)
    }
    switch (sortBy) {
      case 'price-low': products.sort((a, b) => a.price - b.price); break
      case 'price-high': products.sort((a, b) => b.price - a.price); break
      case 'name': products.sort((a, b) => a.name.localeCompare(b.name)); break
      default: products.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }
    return products
  }, [searchQuery, selectedCategory, sortBy])

  return (
    <>
      <div className="pt-24 pb-10 sabah-gradient relative overflow-hidden">
        <div className="absolute inset-0 sabah-pattern opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-heading font-bold text-white">
            {selectedCategory ? demoCategories.find(c => c.slug.current === selectedCategory)?.name || 'Products' : 'All Products'}
          </h1>
          <p className="mt-2 text-white/60 text-sm">{filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray" />
            <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search products..." className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-sand-dark/20 text-charcoal placeholder-warm-gray focus:outline-none focus:ring-2 focus:ring-ocean/20 text-sm" id="catalog-search" />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-sand-light text-warm-gray">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="relative">
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="appearance-none px-4 py-3 pr-10 rounded-xl bg-white border border-sand-dark/20 text-charcoal text-sm focus:outline-none focus:ring-2 focus:ring-ocean/20 cursor-pointer" id="catalog-sort">
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name: A-Z</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray pointer-events-none" />
          </div>
          <button onClick={() => setIsFilterOpen(!isFilterOpen)} className="sm:hidden flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white border border-sand-dark/20 text-charcoal text-sm" id="filter-toggle">
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>
        </div>

        <div className="flex gap-8">
          <aside className={`${isFilterOpen ? 'block' : 'hidden'} sm:block w-full sm:w-56 flex-shrink-0`}>
            <div className="bg-white rounded-2xl p-5 shadow-soft sticky top-24">
              <h3 className="font-heading font-semibold text-charcoal text-sm mb-4">Categories</h3>
              <div className="space-y-2">
                <button onClick={() => setSelectedCategory('')} className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${!selectedCategory ? 'bg-jungle text-white font-medium' : 'text-charcoal hover:bg-sand-light'}`}>All Products</button>
                {demoCategories.map(cat => (
                  <button key={cat._id} onClick={() => setSelectedCategory(cat.slug.current)} className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${selectedCategory === cat.slug.current ? 'bg-jungle text-white font-medium' : 'text-charcoal hover:bg-sand-light'}`}>{cat.name}</button>
                ))}
              </div>
              {(selectedCategory || searchQuery) && (
                <button onClick={() => { setSelectedCategory(''); setSearchQuery('') }} className="w-full mt-4 px-3 py-2 rounded-lg text-sm text-terracotta hover:bg-terracotta/5 font-medium" id="clear-filters">Clear All Filters</button>
              )}
            </div>
          </aside>

          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {filteredProducts.map(product => <ProductCard key={product._id} product={product} />)}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-lg font-heading font-semibold text-charcoal">No products found</h3>
                <p className="text-warm-gray text-sm mt-2">Try adjusting your search or filters</p>
                <button onClick={() => { setSelectedCategory(''); setSearchQuery('') }} className="mt-4 px-5 py-2 rounded-xl bg-jungle text-white text-sm font-medium hover:bg-jungle-light transition-colors">Reset Filters</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
