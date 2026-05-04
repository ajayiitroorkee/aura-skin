import Link from 'next/link'
import { Leaf } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 text-white font-bold text-lg mb-3">
              <Leaf className="h-4 w-4 text-emerald-400" />
              Aura Skin
            </div>
            <p className="text-sm text-stone-400 leading-relaxed">
              Clean, conscious skincare made with nature&apos;s finest ingredients.
              No parabens, no sulfates, just pure results.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products" className="hover:text-white transition-colors">All Products</Link></li>
              <li><Link href="/products?category=Serum" className="hover:text-white transition-colors">Serums</Link></li>
              <li><Link href="/products?category=Moisturizer" className="hover:text-white transition-colors">Moisturizers</Link></li>
              <li><Link href="/products?category=Cleanser" className="hover:text-white transition-colors">Cleansers</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Help</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/account" className="hover:text-white transition-colors">My Orders</Link></li>
              <li><span className="text-stone-500">contact@auraskin.in</span></li>
              <li><span className="text-stone-500">Free shipping above ₹999</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-stone-800 mt-8 pt-6 text-xs text-stone-500 text-center">
          © {new Date().getFullYear()} Aura Skin. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
