import type { Metadata } from 'next'
import { Suspense } from 'react'
import { ShopView } from '@/components/shop/shop-view'

export const metadata: Metadata = {
  title: 'Shop Eyeglasses & Sunglasses',
  description: 'Browse World Vision frames for men, women and kids. Filter by shape, colour, material and price in PKR.',
}

export default async function ShopPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams
  const key = new URLSearchParams(Object.entries(sp).filter(([, v]) => v) as [string, string][]).toString()
  return (
    <Suspense>
      <ShopView key={key} />
    </Suspense>
  )
}
