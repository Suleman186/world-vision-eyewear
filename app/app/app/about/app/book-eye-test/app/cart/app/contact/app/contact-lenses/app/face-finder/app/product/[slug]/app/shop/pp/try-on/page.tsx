import type { Metadata } from 'next'
import { Suspense } from 'react'
import { TryOnStudio } from '@/components/try-on/try-on-studio'

export const metadata: Metadata = {
  title: 'Virtual Try-On',
  description: 'Try on World Vision frames live with your camera. Runs privately on your device.',
}

export default function TryOnPage() {
  return (
    <Suspense>
      <TryOnStudio />
    </Suspense>
  )
}
