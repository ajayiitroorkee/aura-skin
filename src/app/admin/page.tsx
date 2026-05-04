export const dynamic = 'force-dynamic'

import { Package, ShoppingCart, Upload } from 'lucide-react'
import { ButtonLink } from '@/components/ui/button-link'
import { getServiceClient } from '@/lib/supabase'

async function getStats() {
  try {
    const supabase = getServiceClient()
    const [{ count: products }, { count: orders }] = await Promise.all([
      supabase.from('products').select('*', { count: 'exact', head: true }),
      supabase.from('orders').select('*', { count: 'exact', head: true }),
    ])
    return { products: products ?? 0, orders: orders ?? 0 }
  } catch {
    return { products: 0, orders: 0 }
  }
}

export default async function AdminPage() {
  const stats = await getStats()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-800">Admin Dashboard</h1>
        <p className="text-stone-500 text-sm mt-1">Manage products and orders</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
        <div className="bg-white rounded-2xl border border-stone-100 p-6">
          <div className="flex items-center gap-3 mb-2">
            <Package className="h-5 w-5 text-emerald-600" />
            <span className="text-sm text-stone-500">Total Products</span>
          </div>
          <p className="text-4xl font-bold text-stone-800">{stats.products}</p>
        </div>
        <div className="bg-white rounded-2xl border border-stone-100 p-6">
          <div className="flex items-center gap-3 mb-2">
            <ShoppingCart className="h-5 w-5 text-emerald-600" />
            <span className="text-sm text-stone-500">Total Orders</span>
          </div>
          <p className="text-4xl font-bold text-stone-800">{stats.orders}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        <ButtonLink href="/admin/products" className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-6 flex items-center gap-2">
          <Package className="h-4 w-4" /> Manage Products
        </ButtonLink>
        <ButtonLink href="/admin/products/upload" variant="outline" className="rounded-full px-6 flex items-center gap-2">
          <Upload className="h-4 w-4" /> Upload via CSV
        </ButtonLink>
        <ButtonLink href="/admin/orders" variant="outline" className="rounded-full px-6 flex items-center gap-2">
          <ShoppingCart className="h-4 w-4" /> View Orders
        </ButtonLink>
      </div>
    </div>
  )
}
