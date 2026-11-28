'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { lineUnitPrice, useStore } from '@/components/store-provider'
import { OrderSummary } from '@/components/order-summary'
import { LENS_OPTIONS, formatPKR, getProductById } from '@/lib/products'

export default function CartPage() {
  const { cart, updateQty, removeFromCart } = useStore()

  if (cart.length === 0) {
    return (
      <div className="container-page py-20 text-center">
        <span className="mx-auto inline-flex size-20 items-center justify-center rounded-full bg-sky">
          <ShoppingBag className="size-9 text-navy" aria-hidden />
        </span>
        <h1 className="mt-6 text-4xl font-semibold">Your cart is empty</h1>
        <p className="mt-3 text-lg text-ink">Find a frame you love and it will appear here.</p>
        <Link href="/shop" className="btn btn-primary mt-8">Start Shopping</Link>
      </div>
    )
  }

  return (
    <div className="container-page py-10 md:py-14">
      <h1 className="text-4xl font-semibold sm:text-5xl">Your cart</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <ul className="space-y-4">
          {cart.map((item) => {
            const p = getProductById(item.productId)
            if (!p) return null
            return (
              <li key={item.key} className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
                <Link href={`/product/${p.slug}`} className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-2xl bg-sky-soft sm:w-36">
                  <Image src={p.image} alt={p.name} fill sizes="144px" className="object-cover" />
                </Link>
                <div className="flex-1">
                  <h2 className="font-sans text-lg font-semibold">
                    <Link href={`/product/${p.slug}`} className="hover:text-azure">{p.name}</Link>
                  </h2>
                  <p className="text-muted-foreground">
                    {item.color} &middot; {LENS_OPTIONS.find((l) => l.id === item.lens)?.label} lenses
                  </p>
                  <p className="mt-1 font-semibold text-navy">{formatPKR(lineUnitPrice(item))}</p>
                </div>
                <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                  <div className="flex items-center rounded-full border border-input" role="group" aria-label={`Quantity for ${p.name}`}>
                    <button type="button" onClick={() => updateQty(item.key, item.qty - 1)} disabled={item.qty <= 1} className="inline-flex size-11 items-center justify-center rounded-full text-navy hover:bg-sky-soft disabled:opacity-40" aria-label="Decrease quantity">
                      <Minus className="size-4" />
                    </button>
                    <span className="w-8 text-center font-semibold text-navy" aria-live="polite">{item.qty}</span>
                    <button type="button" onClick={() => updateQty(item.key, item.qty + 1)} disabled={item.qty >= 10} className="inline-flex size-11 items-center justify-center rounded-full text-navy hover:bg-sky-soft disabled:opacity-40" aria-label="Increase quantity">
                      <Plus className="size-4" />
                    </button>
                  </div>
                  <button type="button" onClick={() => removeFromCart(item.key)} className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-muted-foreground hover:text-destructive">
                    <Trash2 className="size-4" aria-hidden />
                    Remove
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
        <div>
          <OrderSummary>
            <Link href="/checkout" className="btn btn-primary mt-6 w-full">
              Proceed to Checkout
              <ArrowRight className="size-5" aria-hidden />
            </Link>
            <Link href="/shop" className="mt-3 flex min-h-11 items-center justify-center font-medium text-navy hover:text-azure">
              Continue shopping
            </Link>
          </OrderSummary>
        </div>
      </div>
    </div>
  )
}
