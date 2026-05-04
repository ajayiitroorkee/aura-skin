export interface Product {
  id: string
  name: string
  slug: string
  price: number
  compare_at_price: number | null
  category: string
  skin_type: string[]
  concern: string[]
  description: string
  long_description: string | null
  ingredients: string[]
  how_to_use: string | null
  stock: number
  image_url: string | null
  images: string[]
  is_featured: boolean
  is_active: boolean
  created_at: string
}

export interface CartItem {
  id: string
  product: Product
  quantity: number
}

export interface Order {
  id: string
  user_id: string | null
  email: string
  status: 'pending' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  items: OrderItem[]
  subtotal: number
  shipping: number
  total: number
  shipping_address: Address
  stripe_payment_intent_id: string | null
  created_at: string
}

export interface OrderItem {
  product_id: string
  product_name: string
  quantity: number
  price: number
}

export interface Address {
  name: string
  line1: string
  line2?: string
  city: string
  state: string
  pincode: string
  phone: string
}
