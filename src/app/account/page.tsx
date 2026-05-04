'use client'

import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Order } from '@/types'

const STATUS_COLORS: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  paid: 'bg-blue-100 text-blue-700',
  processing: 'bg-purple-100 text-purple-700',
  shipped: 'bg-indigo-100 text-indigo-700',
  delivered: 'bg-emerald-100 text-emerald-700',
  cancelled: 'bg-red-100 text-red-700',
}

export default function AccountPage() {
  const [email, setEmail] = useState('')
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  const fetchOrders = async () => {
    if (!email) return
    setLoading(true)
    const res = await fetch(`/api/orders?email=${encodeURIComponent(email)}`)
    const data = await res.json()
    setOrders(data)
    setSearched(true)
    setLoading(false)
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold text-stone-800 mb-2">My Orders</h1>
      <p className="text-stone-500 text-sm mb-8">Enter your email to see your order history.</p>

      <div className="flex gap-3 mb-10">
        <div className="flex-1">
          <Label htmlFor="email" className="sr-only">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => e.key === 'Enter' && fetchOrders()}
            className="rounded-full"
          />
        </div>
        <Button
          className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-6"
          onClick={fetchOrders}
          disabled={loading}
        >
          {loading ? 'Searching...' : 'Find Orders'}
        </Button>
      </div>

      {searched && orders.length === 0 && (
        <p className="text-stone-400 text-center py-12">No orders found for this email.</p>
      )}

      {orders.map((order) => (
        <div key={order.id} className="bg-white rounded-2xl border border-stone-100 p-5 mb-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs text-stone-400 font-mono">#{order.id.slice(0, 8)}</p>
              <p className="text-xs text-stone-400">{new Date(order.created_at).toLocaleDateString('en-IN')}</p>
            </div>
            <Badge className={`${STATUS_COLORS[order.status] ?? ''} capitalize`}>{order.status}</Badge>
          </div>
          <div className="space-y-1 mb-3">
            {order.items?.map((item, i) => (
              <div key={i} className="flex justify-between text-sm text-stone-600">
                <span>{item.product_name} × {item.quantity}</span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-stone-100 pt-3 flex justify-between font-bold text-stone-800 text-sm">
            <span>Total</span><span>₹{order.total}</span>
          </div>
          <div className="mt-3 text-xs text-stone-400">
            Shipping to: {order.shipping_address?.name}, {order.shipping_address?.city}
          </div>
        </div>
      ))}
    </div>
  )
}
