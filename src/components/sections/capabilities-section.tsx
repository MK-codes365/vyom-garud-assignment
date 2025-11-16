import Image from 'next/image'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const capabilities = [
  {
    title: 'Surveillance & Reconnaissance',
    description: 'High-endurance platforms with advanced optics and real-time data links for persistent situational awareness.',
    imageUrl: '/surveillance.jpg',
    imageAlt: 'A drone conducting surveillance over a landscape.',
    imageHint: 'drone surveillance',
  },
  {
    title: 'Tactical Operations',
    description: 'Stealthy, rapid-deployment drones designed for high-stakes environments and close-quarters support.',
    imageUrl: 'https://images.unsplash.com/photo-1569228593208-6314ad85a2ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxtaWxpdGFyeSUyMGRyb25lfGVufDB8fHx8MTc2MzE3MzM0MHww&ixlib=rb-4.1.0&q=80&w=1080',
    imageAlt: 'A military-grade drone prepared for a tactical operation.',
    imageHint: 'military drone',
  },
  {
    title: 'Logistics & Cargo',
    description: 'Heavy-lift UAVs capable of autonomous cargo delivery to remote and contested locations with precision.',
    imageUrl: 'https://images.unsplash.com/photo-1628349896383-f6e8feb6c100?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxjYXJnbyUyMGRyb25lfGVufDB8fHx8MTc2MzIxMTQ0NHww&ixlib=rb-4.1.0&q=80&w=1080',
    imageAlt: 'A large drone carrying a cargo package.',
    imageHint: 'cargo drone',
  },
  {
    title: 'Data Analysis & Intelligence',
    description: 'AI-powered onboard and cloud-based data processing to turn raw data into actionable intelligence.',
    imageUrl: '/analysis.jpg',
    imageAlt: 'A computer screen showing complex data analysis graphs.',
    imageHint: 'data analysis',
  },
]

export default function CapabilitiesSection() {
  return (
    <section id="capabilities" className="py-20 lg:py-32 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">
            Core Capabilities
          </h2>
          <p className="text-lg text-muted-foreground mt-2">
            Engineered for a new era of aerial superiority.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {capabilities.map((capability) => {
            return (
              <Card key={capability.title} className="bg-background border-border/50 overflow-hidden group transition-all duration-300 hover:border-primary hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2">
                <div className="aspect-video overflow-hidden">
                  <Image
                    src={capability.imageUrl}
                    alt={capability.imageAlt}
                    data-ai-hint={capability.imageHint}
                    width={600}
                    height={400}
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="font-headline">{capability.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{capability.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
