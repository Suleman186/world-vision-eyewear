'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingBag, Trash2 } from 'lucide-react'
import { useStore } from '@/components/store-provider'
import { ColorDots } from '@/components/product-card'
import { formatPKR, getProductById } from '@/lib/products'

export default function WishlistPage() {
  const { wishlist, moveToCart, toggleWishlist } = useStore()
  const items = wishlist.map(getProductById).filter((p) => p !== undefined)

  return (
    <div className="container-page py-10 md:py-14">
      <h1 className="text-4xl font-semibold sm:text-5xl">Your wishlist</h1>
      {items.length === 0 ? (
        <div className="mt-10 rounded-3xl bg-sky-soft p-12 text-center">
          <Heart className="mx-auto size-12 text-azure" aria-hidden />
          <h2 className="mt-4 text-2xl font-semibold">No saved frames yet</h2>
          <p className="mt-2 text-ink">Tap the heart on any frame to save it for later.</p>
          <Link href="/shop" className="btn btn-primary mt-6">Explore Frames</Link>
        </div>
      ) : (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p) => (
            <li key={p.id} className="card flex flex-col overflow-hidden">
              <Link href={`/product/${p.slug}`} className="relative aspect-[4/3] bg-sky-soft">
                <Image src={p.image} alt={p.name} fill sizes="(max-width: 640px) 100vw, 25vw" className="object-cover" />
              </Link>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-sans text-lg font-semibold">{p.name}</h2>
                  <ColorDots product={p} />
                </div>
                <p className="text-lg font-bold text-navy">{formatPKR(p.price)}</p>
                <div className="mt-auto flex gap-2">
                  <button type="button" onClick={() => moveToCart(p.id)} className="btn btn-primary btn-sm flex-1">
                    <ShoppingBag className="size-4" aria-hidden />
                    Move to Cart
                  </button>
                  <button type="button" onClick={() => toggleWishlist(p.id)} className="btn btn-outline btn-sm px-3" aria-label={`Remove ${p.name}`}>
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
