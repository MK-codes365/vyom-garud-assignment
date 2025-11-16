import Image from 'next/image';

const highlights = [
  {
    icon: (
      <Image
        src="/militarygrade.png"
        alt="Military-Grade Reliability"
        width={40}
        height={40}
        className="h-10 w-10"
      />
    ),
    title: 'Military-Grade Reliability',
    description: 'Built to withstand extreme conditions with redundant systems ensuring operational integrity and mission completion.',
  },
  {
    icon: (
      <Image
        src="/advancedautonomy.png"
        alt="Advanced Autonomy"
        width={40}
        height={40}
        className="h-10 w-10"
      />
    ),
    title: 'Advanced Autonomy',
    description: 'Onboard AI for intelligent navigation, threat assessment, and dynamic mission re-planning without human intervention.',
  },
  {
    icon: (
      <Image
        src="/modularpayload.png"
        alt="Modular Payload Integration"
        width={40}
        height={40}
        className="h-10 w-10"
      />
    ),
    title: 'Modular Payload Integration',
    description: 'A flexible architecture that supports a wide range of payloads, from ISR sensors to cargo pods, for multi-role versatility.',
  },
];

export default function HighlightsSection() {
  return (
    <section id="highlights" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">
            Engineered for Excellence
          </h2>
          <p className="text-lg text-muted-foreground mt-2">
            Uncompromising performance when it matters most.
          </p>
        </div>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {highlights.map((highlight) => (
            <div key={highlight.title} className="flex flex-col items-center text-center">
              <div className="flex-shrink-0 mb-6 h-20 w-20 rounded-full bg-card border border-border flex items-center justify-center transition-all duration-300 group hover:bg-primary/10 hover:border-primary">
                <div className="transition-transform duration-300 group-hover:scale-110">
                  {highlight.icon}
                </div>
              </div>
              <h3 className="text-xl font-headline font-semibold mb-2">{highlight.title}</h3>
              <p className="text-muted-foreground">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
