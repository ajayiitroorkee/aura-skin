export const dynamic = 'force-dynamic'

import { supabase } from '@/lib/supabase'
import ProductCard from '@/components/store/ProductCard'
import { Product } from '@/types'

const CATEGORIES = ['All', 'Serum', 'Moisturizer', 'Cleanser', 'Toner', 'SPF']
const CONCERNS = ['Brightening', 'Hydration', 'Anti-aging', 'Acne', 'Pigmentation']

interface Props {
  searchParams: Promise<{ category?: string; concern?: string }>
}

async function getProducts(category?: string, concern?: string): Promise<Product[]> {
  try {
    let query = supabase.from('products').select('*').eq('is_active', true)
    if (category && category !== 'All') query = query.eq('category', category)
    if (concern) query = query.contains('concern', [concern])
    const { data } = await query.order('created_at', { ascending: false })
    return data ?? []
  } catch {
    return []
  }
}

export default async function ProductsPage({ searchParams }: Props) {
  const params = await searchParams
  const category = params.category
  const concern = params.concern
  const products = await getProducts(category, concern)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-800 mb-2">All Products</h1>
        <p className="text-stone-500 text-sm">{products.length} products</p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-4">
        {CATEGORIES.map((cat) => {
          const active = (!category && cat === 'All') || category === cat
          return (
            <a
              key={cat}
              href={cat === 'All' ? '/products' : `/products?category=${cat}`}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                active
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white text-stone-600 border-stone-200 hover:border-emerald-400'
              }`}
            >
              {cat}
            </a>
          )
        })}
      </div>

      {/* Concern Filter */}
      <div className="flex flex-wrap gap-2 mb-10">
        {CONCERNS.map((c) => {
          const active = concern === c
          return (
            <a
              key={c}
              href={active ? '/products' : `/products?concern=${c}`}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                active
                  ? 'bg-amber-500 text-white border-amber-500'
                  : 'bg-white text-stone-500 border-stone-200 hover:border-amber-400'
              }`}
            >
              {c}
            </a>
          )
        })}
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 text-stone-400">
          <p className="text-lg font-medium">No products found</p>
          <p className="text-sm mt-2">Try a different filter or add products via the admin panel.</p>
        </div>
      )}
    </div>
  )
}
