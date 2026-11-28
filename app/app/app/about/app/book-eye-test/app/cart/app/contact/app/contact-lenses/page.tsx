import type { Metadata } from 'next'
import Link from 'next/link'
import { LensGrid } from '@/components/lenses/lens-grid'

export const metadata: Metadata = {
  title: 'Contact Lenses',
  description: 'Browse coloured and everyday contact lenses at World Vision, Lahore.',
}

export default function ContactLensesPage() {
  return (
    <div className="container-page py-10 md:py-14">
      <p className="eyebrow">Contact lenses</p>
      <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">Find your colour</h1>
      <p className="mt-3 max-w-2xl text-lg text-ink">
        Browse our contact lens collections. Message us on WhatsApp to check availability and prices, or{' '}
        <Link href="/book-eye-test" className="font-semibold text-navy underline underline-offset-4">book a free eye test</Link> first so we can find the right fit.
      </p>
      <div className="mt-10">
        <LensGrid />
      </div>
    </div>
  )
}
