import { NextRequest, NextResponse } from 'next/server'
import { getServiceClient } from '@/lib/supabase'

function parseCSVLine(line: string): string[] {
  const result: string[] = []
  let current = ''
  let inQuotes = false

  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    if (char === '"') {
      inQuotes = !inQuotes
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim())
      current = ''
    } else {
      current += char
    }
  }
  result.push(current.trim())
  return result
}

function parseCSV(text: string): Record<string, string>[] {
  const lines = text.trim().split('\n').filter((l) => l.trim())
  if (lines.length < 2) return []
  const headers = parseCSVLine(lines[0])
  return lines.slice(1).map((line) => {
    const values = parseCSVLine(line)
    return Object.fromEntries(headers.map((h, i) => [h.trim(), (values[i] ?? '').trim()]))
  })
}

function parseRow(row: Record<string, string>) {
  return {
    name: row.name,
    slug: row.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
    price: Number(row.price),
    compare_at_price: row.compare_at_price ? Number(row.compare_at_price) : null,
    category: row.category || 'Other',
    skin_type: row.skin_type ? row.skin_type.split(',').map((s) => s.trim()) : [],
    concern: row.concern ? row.concern.split(',').map((s) => s.trim()) : [],
    description: row.description || '',
    ingredients: row.ingredients ? row.ingredients.split(',').map((s) => s.trim()) : [],
    how_to_use: row.how_to_use || null,
    stock: Number(row.stock) || 0,
    image_url: row.image_url || null,
    is_featured: row.is_featured === 'true',
    is_active: row.is_active !== 'false',
  }
}

export async function POST(req: NextRequest) {
  const formData = await req.formData()
  const file = formData.get('file') as File | null
  if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 })

  const text = await file.text()
  const rows = parseCSV(text)
  if (rows.length === 0) return NextResponse.json({ error: 'CSV is empty or malformed' }, { status: 400 })

  const supabase = getServiceClient()
  let success = 0
  let failed = 0
  const errors: string[] = []

  for (const row of rows) {
    if (!row.name || !row.price) {
      failed++
      errors.push(`Row skipped: missing name or price`)
      continue
    }
    const product = parseRow(row)
    const { error } = await supabase.from('products').upsert(product, { onConflict: 'slug' })
    if (error) {
      failed++
      errors.push(`"${row.name}": ${error.message}`)
    } else {
      success++
    }
  }

  return NextResponse.json({ success, failed, errors })
}
