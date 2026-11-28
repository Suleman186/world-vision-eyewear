import type { Metadata } from 'next'
import Link from 'next/link'
import { Heart, Eye, Users, Award } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'World Vision: eyeglasses, sunglasses and free eye tests for the whole family in Lahore.',
}

const VALUES = [
  { icon: Heart, title: 'Family first', text: 'We treat every customer, from toddlers to grandparents, like family.' },
  { icon: Eye, title: 'Clinical care', text: 'Qualified optometrists and modern equipment.' },
  { icon: Users, title: 'Honest advice', text: 'We recommend what you need, never more. Free eye tests, always.' },
  { icon: Award, title: 'Lasting quality', text: 'Durable frames and precise lenses, backed by a 1-year warranty.' },
]

export default function AboutPage() {
  return (
    <div className="container-page py-10 md:py-14">
      <div className="max-w-3xl">
        <p className="eyebrow">About World Vision</p>
        <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">Beyond Vision</h1>
        <p className="mt-5 text-lg leading-relaxed text-ink">
          World Vision brings careful eye care and beautiful glasses to families in Lahore and across Pakistan, at fair prices.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-ink">
          Shop online with virtual try-on, face shape guidance and fast delivery across the country.
        </p>
      </div>

      <section className="mt-16">
        <h2 className="text-3xl font-semibold sm:text-4xl">What we stand for</h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <li key={v.title} className="rounded-3xl bg-sky-soft p-7">
              <v.icon className="size-8 text-azure" aria-hidden />
              <h3 className="mt-4 font-sans text-xl font-semibold">{v.title}</h3>
              <p className="mt-2 text-ink">{v.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-16 flex flex-col items-center gap-4 rounded-[2rem] bg-sky p-10 text-center">
        <h2 className="text-3xl font-semibold">Come and say hello</h2>
        <p className="max-w-lg text-lg text-ink">Book a free eye test, or explore our collection online.</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/book-eye-test" className="btn btn-primary">Book an Eye Test</Link>
          <Link href="/contact" className="btn btn-outline">Contact Us</Link>
        </div>
      </div>
    </div>
  )
}
