export const dynamic = 'force-dynamic'

import { Badge } from '@/components/ui/badge'
import { getServiceClient } from '@/lib/supabase'
import { Order } from '@/types'

const STATUS_COLORS: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  paid: 'bg-blue-100 text-blue-700',
  processing: 'bg-purple-100 text-purple-700',
  shipped: 'bg-indigo-100 text-indigo-700',
  delivered: 'bg-emerald-100 text-emerald-700',
  cancelled: 'bg-red-100 text-red-700',
}

async function getOrders(): Promise<Order[]> {
  try {
    const supabase = getServiceClient()
    const { data } = await supabase.from('orders').select('*').order('created_at', { ascending: false })
    return data ?? []
  } catch {
    return []
  }
}

export default async function AdminOrdersPage() {
  const orders = await getOrders()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-2xl font-bold text-stone-800 mb-8">Orders</h1>

      <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-stone-50 border-b border-stone-100">
            <tr>
              <th className="text-left px-4 py-3 text-stone-500 font-medium">Order ID</th>
              <th className="text-left px-4 py-3 text-stone-500 font-medium">Customer</th>
              <th className="text-left px-4 py-3 text-stone-500 font-medium">Items</th>
              <th className="text-left px-4 py-3 text-stone-500 font-medium">Total</th>
              <th className="text-left px-4 py-3 text-stone-500 font-medium">Status</th>
              <th className="text-left px-4 py-3 text-stone-500 font-medium">Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-stone-50 hover:bg-stone-50">
                <td className="px-4 py-3 font-mono text-xs text-stone-500">{order.id.slice(0, 8)}...</td>
                <td className="px-4 py-3 text-stone-700">{order.email}</td>
                <td className="px-4 py-3 text-stone-500">{order.items?.length ?? 0} item(s)</td>
                <td className="px-4 py-3 font-semibold text-stone-800">₹{order.total}</td>
                <td className="px-4 py-3">
                  <Badge className={`${STATUS_COLORS[order.status] ?? ''} hover:opacity-80 capitalize`}>
                    {order.status}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-stone-400 text-xs">
                  {new Date(order.created_at).toLocaleDateString('en-IN')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && (
          <div className="text-center py-16 text-stone-400">No orders yet.</div>
        )}
      </div>
    </div>
  )
}
