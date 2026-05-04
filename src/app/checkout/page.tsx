'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/store/cart'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart()
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const sub = subtotal()
  const shipping = sub >= 999 ? 0 : 99
  const total = sub + shipping

  const [form, setForm] = useState({
    email: '', name: '', phone: '',
    line1: '', line2: '', city: '', state: '', pincode: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (items.length === 0) return
    setLoading(true)

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: form.email,
          items: items.map((i) => ({
            product_id: i.product.id,
            product_name: i.product.name,
            quantity: i.quantity,
            price: i.product.price,
          })),
          subtotal: sub,
          shipping,
          total,
          shipping_address: {
            name: form.name, phone: form.phone,
            line1: form.line1, line2: form.line2,
            city: form.city, state: form.state, pincode: form.pincode,
          },
        }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error)

      clearCart()
      router.push(`/account?order=${data.orderId}`)
      toast.success('Order placed successfully!')
    } catch {
      toast.error('Failed to place order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <p className="text-xl font-semibold text-stone-700">No items in cart.</p>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold text-stone-800 mb-8">Checkout</h1>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Address Form */}
        <div className="space-y-4">
          <h2 className="font-semibold text-stone-700">Contact & Shipping</h2>
          {[
            { name: 'email', label: 'Email', type: 'email', required: true },
            { name: 'name', label: 'Full Name', type: 'text', required: true },
            { name: 'phone', label: 'Phone', type: 'tel', required: true },
            { name: 'line1', label: 'Address Line 1', type: 'text', required: true },
            { name: 'line2', label: 'Address Line 2 (optional)', type: 'text', required: false },
            { name: 'city', label: 'City', type: 'text', required: true },
            { name: 'state', label: 'State', type: 'text', required: true },
            { name: 'pincode', label: 'PIN Code', type: 'text', required: true },
          ].map((field) => (
            <div key={field.name}>
              <Label htmlFor={field.name} className="text-sm text-stone-600">{field.label}</Label>
              <Input
                id={field.name}
                name={field.name}
                type={field.type}
                required={field.required}
                value={form[field.name as keyof typeof form]}
                onChange={handleChange}
                className="mt-1 rounded-lg"
              />
            </div>
          ))}
        </div>

        {/* Summary */}
        <div>
          <h2 className="font-semibold text-stone-700 mb-4">Order Summary</h2>
          <div className="bg-white rounded-2xl border border-stone-100 p-5 mb-4 space-y-3">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex justify-between text-sm text-stone-700">
                <span>{product.name} × {quantity}</span>
                <span>₹{product.price * quantity}</span>
              </div>
            ))}
            <div className="border-t border-stone-100 pt-3 flex justify-between text-sm text-stone-500">
              <span>Shipping</span><span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
            </div>
            <div className="flex justify-between font-bold text-stone-800">
              <span>Total</span><span>₹{total}</span>
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-full h-12 text-base"
          >
            {loading ? 'Placing Order...' : `Place Order · ₹${total}`}
          </Button>
          <p className="text-xs text-stone-400 text-center mt-3">
            Stripe payment integration coming soon. Orders are recorded instantly.
          </p>
        </div>
      </form>
    </div>
  )
}
