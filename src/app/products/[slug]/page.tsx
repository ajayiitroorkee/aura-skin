export const dynamic = 'force-dynamic'

import { notFound } from 'next/navigation'
import Image from 'next/image'
import { supabase } from '@/lib/supabase'
import { Product } from '@/types'
import { Badge } from '@/components/ui/badge'
import AddToCartButton from '@/components/store/AddToCartButton'

interface Props {
  params: Promise<{ slug: string }>
}

async function getProduct(slug: string): Promise<Product | null> {
  const { data } = await supabase.from('products').select('*').eq('slug', slug).single()
  return data
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const product = await getProduct(slug)
  if (!product) notFound()

  const discount = product.compare_at_price
    ? Math.round(((product.compare_at_price - product.price) / product.compare_at_price) * 100)
    : null

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Image */}
        <div className="relative aspect-square bg-stone-100 rounded-2xl overflow-hidden">
          {product.image_url ? (
            <Image src={product.image_url} alt={product.name} fill className="object-cover" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-stone-300">
              No image
            </div>
          )}
          {discount && (
            <Badge className="absolute top-4 left-4 bg-emerald-600 hover:bg-emerald-600 text-sm px-3">
              {discount}% off
            </Badge>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <p className="text-emerald-600 font-medium text-sm mb-2">{product.category}</p>
          <h1 className="text-3xl font-bold text-stone-800 mb-3">{product.name}</h1>
          <p className="text-stone-500 leading-relaxed mb-6">{product.description}</p>

          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl font-bold text-stone-800">₹{product.price}</span>
            {product.compare_at_price && (
              <span className="text-lg text-stone-400 line-through">₹{product.compare_at_price}</span>
            )}
          </div>

          {product.skin_type?.length > 0 && (
            <div className="mb-4">
              <p className="text-xs text-stone-500 font-medium uppercase tracking-wide mb-2">Skin Type</p>
              <div className="flex flex-wrap gap-2">
                {product.skin_type.map((s) => (
                  <Badge key={s} variant="outline" className="text-xs">{s}</Badge>
                ))}
              </div>
            </div>
          )}

          {product.concern?.length > 0 && (
            <div className="mb-6">
              <p className="text-xs text-stone-500 font-medium uppercase tracking-wide mb-2">Targets</p>
              <div className="flex flex-wrap gap-2">
                {product.concern.map((c) => (
                  <Badge key={c} className="text-xs bg-amber-100 text-amber-700 hover:bg-amber-100">{c}</Badge>
                ))}
              </div>
            </div>
          )}

          <AddToCartButton product={product} />

          {product.how_to_use && (
            <div className="mt-8 border-t border-stone-100 pt-6">
              <p className="text-sm font-semibold text-stone-700 mb-2">How to Use</p>
              <p className="text-sm text-stone-500 leading-relaxed">{product.how_to_use}</p>
            </div>
          )}

          {product.ingredients?.length > 0 && (
            <div className="mt-6">
              <p className="text-sm font-semibold text-stone-700 mb-2">Key Ingredients</p>
              <p className="text-sm text-stone-500">{product.ingredients.join(', ')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
