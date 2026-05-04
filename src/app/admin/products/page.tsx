export const dynamic = 'force-dynamic'

import { Plus, Pencil } from 'lucide-react'
import { ButtonLink } from '@/components/ui/button-link'
import { Badge } from '@/components/ui/badge'
import { getServiceClient } from '@/lib/supabase'
import DeleteProductButton from '@/components/admin/DeleteProductButton'

async function getProducts() {
  try {
    const supabase = getServiceClient()
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false })
    return data ?? []
  } catch {
    return []
  }
}

export default async function AdminProductsPage() {
  const products = await getProducts()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-stone-800">Products</h1>
        <div className="flex gap-3">
          <ButtonLink href="/admin/products/upload" variant="outline" className="rounded-full px-5">
            Upload CSV
          </ButtonLink>
          <ButtonLink href="/admin/products/new" className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-5 flex items-center gap-2">
            <Plus className="h-4 w-4" />Add Product
          </ButtonLink>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-stone-50 border-b border-stone-100">
            <tr>
              <th className="text-left px-4 py-3 text-stone-500 font-medium">Product</th>
              <th className="text-left px-4 py-3 text-stone-500 font-medium">Category</th>
              <th className="text-left px-4 py-3 text-stone-500 font-medium">Price</th>
              <th className="text-left px-4 py-3 text-stone-500 font-medium">Stock</th>
              <th className="text-left px-4 py-3 text-stone-500 font-medium">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-stone-50 hover:bg-stone-50 transition-colors">
                <td className="px-4 py-3 font-medium text-stone-800">{p.name}</td>
                <td className="px-4 py-3 text-stone-500">{p.category}</td>
                <td className="px-4 py-3 text-stone-800">₹{p.price}</td>
                <td className="px-4 py-3 text-stone-500">{p.stock}</td>
                <td className="px-4 py-3">
                  <Badge className={p.is_active ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-100' : 'bg-stone-100 text-stone-500 hover:bg-stone-100'}>
                    {p.is_active ? 'Active' : 'Hidden'}
                  </Badge>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2 justify-end">
                    <ButtonLink href={`/admin/products/${p.id}/edit`} variant="ghost" size="icon" className="h-7 w-7">
                      <Pencil className="h-3 w-3" />
                    </ButtonLink>
                    <DeleteProductButton id={p.id} name={p.name} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {products.length === 0 && (
          <div className="text-center py-16 text-stone-400">
            <p>No products yet. Upload a CSV or add one manually.</p>
          </div>
        )}
      </div>
    </div>
  )
}
