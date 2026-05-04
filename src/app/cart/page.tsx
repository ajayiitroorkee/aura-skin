'use client'

import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { useCart } from '@/store/cart'
import { Button } from '@/components/ui/button'
import { ButtonLink } from '@/components/ui/button-link'

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal } = useCart()
  const sub = subtotal()
  const shipping = sub >= 999 ? 0 : 99
  const total = sub + shipping

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <p className="text-2xl font-bold text-stone-700 mb-3">Your cart is empty</p>
        <p className="text-stone-400 mb-8">Looks like you haven&apos;t added anything yet.</p>
        <ButtonLink href="/products" className="bg-emerald-600 hover:bg-emerald-700 rounded-full px-8">
          Start Shopping
        </ButtonLink>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-stone-800 mb-8">Your Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Items */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {items.map(({ product, quantity }) => (
            <div key={product.id} className="flex gap-4 bg-white rounded-2xl p-4 border border-stone-100">
              <div className="relative w-20 h-20 bg-stone-50 rounded-xl overflow-hidden flex-shrink-0">
                {product.image_url ? (
                  <Image src={product.image_url} alt={product.name} fill className="object-cover" />
                ) : (
                  <div className="absolute inset-0 bg-stone-100" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-emerald-600 font-medium">{product.category}</p>
                <p className="font-semibold text-stone-800 text-sm">{product.name}</p>
                <p className="text-stone-800 font-bold mt-1">₹{product.price}</p>
              </div>
              <div className="flex flex-col items-end gap-3">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-stone-400 hover:text-red-500"
                  onClick={() => removeItem(product.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => updateQuantity(product.id, quantity - 1)}
                  >
                    <Minus className="h-3 w-3" />
                  </Button>
                  <span className="text-sm w-5 text-center">{quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => updateQuantity(product.id, quantity + 1)}
                  >
                    <Plus className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-white rounded-2xl p-6 border border-stone-100 h-fit">
          <h2 className="font-bold text-stone-800 text-lg mb-4">Order Summary</h2>
          <div className="flex justify-between text-sm text-stone-600 mb-2">
            <span>Subtotal</span><span>₹{sub}</span>
          </div>
          <div className="flex justify-between text-sm text-stone-600 mb-4">
            <span>Shipping</span>
            <span>{shipping === 0 ? <span className="text-emerald-600">Free</span> : `₹${shipping}`}</span>
          </div>
          {shipping > 0 && (
            <p className="text-xs text-stone-400 mb-4">Add ₹{999 - sub} more for free shipping</p>
          )}
          <div className="border-t border-stone-100 pt-4 flex justify-between font-bold text-stone-800 mb-6">
            <span>Total</span><span>₹{total}</span>
          </div>
          <ButtonLink href="/checkout" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-full flex items-center justify-center gap-2">
            Proceed to Checkout <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </div>
    </div>
  )
}
