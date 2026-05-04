'use client'

import { useState } from 'react'
import { ShoppingBag, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/store/cart'
import { Product } from '@/types'
import { toast } from 'sonner'

export default function AddToCartButton({ product }: { product: Product }) {
  const addItem = useCart((s) => s.addItem)
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addItem(product)
    toast.success(`${product.name} added to cart`)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (product.stock === 0) {
    return (
      <Button disabled size="lg" className="w-full rounded-full">
        Out of Stock
      </Button>
    )
  }

  return (
    <Button
      size="lg"
      className="w-full rounded-full bg-emerald-600 hover:bg-emerald-700 text-white transition-all"
      onClick={handleAdd}
    >
      {added ? (
        <><Check className="mr-2 h-4 w-4" /> Added to Cart</>
      ) : (
        <><ShoppingBag className="mr-2 h-4 w-4" /> Add to Cart</>
      )}
    </Button>
  )
}
