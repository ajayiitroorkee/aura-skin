'use client'

import { useState } from 'react'
import { Upload, CheckCircle, AlertCircle, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ButtonLink } from '@/components/ui/button-link'
import { toast } from 'sonner'

interface UploadResult {
  success: number
  failed: number
  errors: string[]
}

export default function UploadCSVPage() {
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<UploadResult | null>(null)

  const handleUpload = async () => {
    if (!file) return
    setLoading(true)
    setResult(null)

    const formData = new FormData()
    formData.append('file', file)

    try {
      const res = await fetch('/api/admin/upload-csv', { method: 'POST', body: formData })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setResult(data)
      toast.success(`Uploaded ${data.success} products`)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Upload failed')
    } finally {
      setLoading(false)
    }
  }

  const downloadTemplate = () => {
    const headers = [
      'name', 'price', 'compare_at_price', 'category', 'skin_type',
      'concern', 'description', 'ingredients', 'how_to_use', 'stock',
      'image_url', 'is_featured', 'is_active',
    ]
    const sample = [
      'Vitamin C Glow Serum', '1299', '1599', 'Serum', 'Oily,Combination',
      'Brightening,Anti-aging', 'A lightweight serum for radiant skin', 'Niacinamide,Vitamin C,Hyaluronic Acid',
      'Apply 2-3 drops after cleansing', '100', '', 'true', 'true',
    ]
    const csv = [headers.join(','), sample.join(',')].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'aura-skin-products-template.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Upload Products via CSV</h1>
          <p className="text-stone-500 text-sm mt-1">Bulk import products from a spreadsheet</p>
        </div>
        <ButtonLink href="/admin/products" variant="outline" className="rounded-full">
          ← Back
        </ButtonLink>
      </div>

      {/* Template Download */}
      <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5 mb-6">
        <p className="text-sm font-semibold text-emerald-800 mb-1">First time? Download the template</p>
        <p className="text-xs text-emerald-600 mb-3">Fill it in Excel/Google Sheets, then upload the CSV here.</p>
        <Button
          variant="outline"
          className="rounded-full border-emerald-300 text-emerald-700 hover:bg-emerald-100"
          onClick={downloadTemplate}
        >
          <Download className="mr-2 h-4 w-4" /> Download Template CSV
        </Button>
      </div>

      {/* CSV Column Guide */}
      <div className="bg-white border border-stone-100 rounded-2xl p-5 mb-6 text-xs text-stone-500">
        <p className="font-semibold text-stone-700 mb-3">Column Guide</p>
        <div className="grid grid-cols-2 gap-2">
          {[
            ['name', 'Product name (required)'],
            ['price', 'Price in ₹ (required)'],
            ['compare_at_price', 'Original price (optional)'],
            ['category', 'Serum / Moisturizer / Cleanser / Toner / SPF'],
            ['skin_type', 'Comma-separated: Oily,Dry,Combination'],
            ['concern', 'Comma-separated: Brightening,Hydration'],
            ['description', 'Short product description'],
            ['ingredients', 'Comma-separated key ingredients'],
            ['how_to_use', 'Usage instructions'],
            ['stock', 'Inventory count (number)'],
            ['image_url', 'Full image URL (optional)'],
            ['is_featured', 'true / false'],
            ['is_active', 'true / false'],
          ].map(([col, desc]) => (
            <div key={col}>
              <span className="font-mono text-emerald-600">{col}</span>
              <span className="text-stone-400"> — {desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Upload */}
      <div className="bg-white border-2 border-dashed border-stone-200 rounded-2xl p-8 text-center mb-6">
        <Upload className="h-8 w-8 text-stone-300 mx-auto mb-3" />
        <p className="text-sm text-stone-600 mb-4">Select your CSV file to upload</p>
        <input
          type="file"
          accept=".csv"
          className="hidden"
          id="csv-input"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
        <label htmlFor="csv-input" className="inline-flex h-8 items-center justify-center rounded-full border border-border bg-background px-4 text-sm font-medium cursor-pointer hover:bg-muted transition-colors">
          Choose CSV File
        </label>
        {file && (
          <p className="text-xs text-emerald-600 mt-3 font-medium">{file.name}</p>
        )}
      </div>

      <Button
        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-full h-12"
        onClick={handleUpload}
        disabled={!file || loading}
      >
        {loading ? 'Uploading...' : 'Upload Products'}
      </Button>

      {result && (
        <div className="mt-6 space-y-3">
          <div className="flex items-center gap-2 text-emerald-700 bg-emerald-50 rounded-xl px-4 py-3">
            <CheckCircle className="h-4 w-4" />
            <span className="text-sm">{result.success} products uploaded successfully</span>
          </div>
          {result.failed > 0 && (
            <div className="bg-red-50 rounded-xl px-4 py-3">
              <div className="flex items-center gap-2 text-red-700 mb-2">
                <AlertCircle className="h-4 w-4" />
                <span className="text-sm">{result.failed} rows failed</span>
              </div>
              {result.errors.map((e, i) => (
                <p key={i} className="text-xs text-red-500 ml-6">{e}</p>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
