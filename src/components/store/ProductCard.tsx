'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ShoppingBag } from 'lucide-react'
import { Product } from '@/types'
import { useCart } from '@/store/cart'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'

interface Props {
  product: Product
}

export default function ProductCard({ product }: Props) {
  const addItem = useCart((s) => s.addItem)

  const discount = product.compare_at_price
    ? Math.round(((product.compare_at_price - product.price) / product.compare_at_price) * 100)
    : null

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem(product)
    toast.success(`${product.name} added to cart`)
  }

  return (
    <Link href={`/products/${product.slug}`} className="group">
      <div className="bg-white rounded-2xl overflow-hidden border border-stone-100 hover:shadow-md transition-shadow">
        <div className="relative aspect-square bg-stone-50">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-stone-300 text-sm">
              No image
            </div>
          )}
          {discount && (
            <Badge className="absolute top-3 left-3 bg-emerald-600 hover:bg-emerald-600">
              {discount}% off
            </Badge>
          )}
        </div>
        <div className="p-4">
          <p className="text-xs text-emerald-600 font-medium mb-1">{product.category}</p>
          <h3 className="font-semibold text-stone-800 text-sm leading-tight mb-2 group-hover:text-emerald-700 transition-colors">
            {product.name}
          </h3>
          <p className="text-xs text-stone-500 line-clamp-2 mb-3">{product.description}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-bold text-stone-800">₹{product.price}</span>
              {product.compare_at_price && (
                <span className="text-xs text-stone-400 line-through">₹{product.compare_at_price}</span>
              )}
            </div>
            <Button
              size="sm"
              className="bg-emerald-600 hover:bg-emerald-700 text-white h-8 px-3"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              <ShoppingBag className="h-3 w-3 mr-1" />
              {product.stock === 0 ? 'Sold out' : 'Add'}
            </Button>
          </div>
        </div>
      </div>
    </Link>
  )
}
