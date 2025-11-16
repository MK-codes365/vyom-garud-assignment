'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute z-0 w-auto min-w-full min-h-full max-w-none object-cover"
      >
        <source src="/background.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold tracking-tight mb-4 text-shadow-lg">
          Precision Engineering. Advanced Autonomy.
        </h1>
        <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-8">
          VyomGarud builds military-grade UAV systems for the most demanding missions. Discover the future of aerial intelligence and logistics.
        </p>
        <Button size="lg" asChild>
          <Link href="#capabilities">
            Explore Systems <ArrowRight className="ml-2" />
          </Link>
        </Button>
      </div>
    </section>
  )
}
