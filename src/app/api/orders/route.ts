import { NextRequest, NextResponse } from 'next/server'
import { getServiceClient } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  const body = await req.json()
  const supabase = getServiceClient()

  const { data, error } = await supabase
    .from('orders')
    .insert({
      email: body.email,
      status: 'pending',
      items: body.items,
      subtotal: body.subtotal,
      shipping: body.shipping,
      total: body.total,
      shipping_address: body.shipping_address,
    })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ orderId: data.id }, { status: 201 })
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const email = searchParams.get('email')
  const supabase = getServiceClient()

  let query = supabase.from('orders').select('*').order('created_at', { ascending: false })
  if (email) query = query.eq('email', email)

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}
