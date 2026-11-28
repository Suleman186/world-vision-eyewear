import type { Metadata } from 'next'
import { FaceFinder } from '@/components/face-finder/face-finder'

export const metadata: Metadata = {
  title: 'Face Shape Finder',
  description: 'Discover your face shape with a quick camera scan or quiz, and get frame recommendations from World Vision.',
}

export default function FaceFinderPage() {
  return <FaceFinder />
}
