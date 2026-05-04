export const dynamic = 'force-dynamic'

import { ArrowRight, Leaf, Shield, Truck } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { ButtonLink } from '@/components/ui/button-link'
import ProductCard from '@/components/store/ProductCard'
import { supabase } from '@/lib/supabase'
import { Product } from '@/types'

async function getFeaturedProducts(): Promise<Product[]> {
  try {
    const { data } = await supabase
      .from('products')
      .select('*')
      .eq('is_featured', true)
      .eq('is_active', true)
      .limit(4)
    return data ?? []
  } catch {
    return []
  }
}

export default async function HomePage() {
  const featured = await getFeaturedProducts()

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-emerald-50 via-stone-50 to-amber-50 py-24 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 mb-6 text-xs px-3 py-1">
            100% Organic · Cruelty Free · Made in India
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold text-stone-800 leading-tight mb-6">
            Skin that glows,
            <br />
            <span className="text-emerald-600">naturally.</span>
          </h1>
          <p className="text-lg text-stone-500 max-w-xl mx-auto mb-10 leading-relaxed">
            Clean formulations with ingredients you can actually pronounce.
            No nasties, just results your skin will thank you for.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ButtonLink href="/products" size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-8">
              Shop All Products <ArrowRight className="ml-2 h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/products?category=Serum" size="lg" variant="outline" className="rounded-full px-8 border-stone-300">
              Explore Serums
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white border-y border-stone-100 py-8">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          {[
            { icon: Leaf, title: 'Clean Ingredients', desc: 'No parabens, no sulfates, no toxins' },
            { icon: Shield, title: 'Dermatologist Tested', desc: 'Safe for all skin types' },
            { icon: Truck, title: 'Free Shipping', desc: 'On orders above ₹999' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex flex-col items-center gap-2">
              <div className="bg-emerald-50 rounded-full p-3">
                <Icon className="h-5 w-5 text-emerald-600" />
              </div>
              <p className="font-semibold text-stone-800 text-sm">{title}</p>
              <p className="text-xs text-stone-500">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-emerald-600 text-sm font-medium mb-1">Bestsellers</p>
            <h2 className="text-3xl font-bold text-stone-800">Customer Favourites</h2>
          </div>
          <ButtonLink href="/products" variant="outline" className="rounded-full border-stone-300 hidden sm:flex">
            View all <ArrowRight className="ml-2 h-4 w-4" />
          </ButtonLink>
        </div>

        {featured.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-stone-400">
            <p className="text-sm">Products coming soon. Connect your Supabase DB to get started.</p>
          </div>
        )}
      </section>

      {/* Brand Story */}
      <section className="bg-emerald-900 text-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <Leaf className="h-8 w-8 text-emerald-400 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Why Aura Skin?</h2>
          <p className="text-emerald-100 leading-relaxed text-lg">
            We believe your skin deserves the best of nature — not a cocktail of chemicals.
            Every product is formulated with organic, sustainably sourced ingredients,
            tested on real skin, and made with zero compromise.
          </p>
        </div>
      </section>
    </div>
  )
}
