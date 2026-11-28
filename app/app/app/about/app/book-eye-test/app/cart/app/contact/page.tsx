import type { Metadata } from 'next'
import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react'
import { ContactForm } from '@/components/contact-form'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact World Vision in Lahore.',
}

export default function ContactPage() {
  return (
    <div className="container-page py-10 md:py-14">
      <p className="eyebrow">Get in touch</p>
      <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">We&apos;re here to help</h1>
      <p className="mt-3 max-w-2xl text-lg text-ink">Questions about an order, a prescription, or finding the right frame? Send us a message or visit us.</p>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_420px]">
        <ContactForm />
        <aside className="space-y-4">
          <a href="https://wa.me/923225227979" className="card flex items-center gap-4 p-6 transition hover:shadow-soft">
            <MessageCircle className="size-8 text-azure" aria-hidden />
            <span>
              <span className="block font-semibold text-navy">Chat on WhatsApp</span>
              <span className="block text-ink">0322 5227979</span>
            </span>
          </a>
          <div className="card flex items-center gap-4 p-6">
            <Clock className="size-8 text-azure" aria-hidden />
            <span>
              <span className="block font-semibold text-navy">Opening hours</span>
              <span className="block text-ink">Mon to Sat, 11am to 10pm &middot; Sun, 2pm to 10pm</span>
            </span>
          </div>
          <div className="card flex items-start gap-4 p-6">
            <MapPin className="mt-1 size-8 shrink-0 text-azure" aria-hidden />
            <span>
              <span className="block font-semibold text-navy">Visit us</span>
              <span className="block text-ink">42-C, Main Boulevard, Gulberg III, Lahore, Pakistan</span>
            </span>
          </div>
          <a href="tel:+924235761234" className="card flex items-center gap-4 p-6 transition hover:shadow-soft">
            <Phone className="size-8 text-azure" aria-hidden />
            <span>
              <span className="block font-semibold text-navy">Call us</span>
              <span className="block text-ink">+92 42 3576 1234</span>
            </span>
          </a>
        </aside>
      </div>
    </div>
  )
}
