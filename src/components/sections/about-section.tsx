import Image from 'next/image'

export default function AboutSection() {
  
  return (
    <section id="about" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-1 md:order-1 max-w-xl">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-4">
              Our Mission
            </h2>
            <p className="text-lg text-foreground/80">
              At VyomGarud, our mission is to deliver unparalleled aerial capabilities through robust, intelligent, and reliable drone systems. We are committed to pushing the boundaries of autonomous technology to provide critical support for security, defense, and logistical operations worldwide. Our focus is on creating tools that ensure mission success with precision, safety, and efficiency.
            </p>
          </div>
          <div className="order-2 md:order-2">
            <Image
              src="/ourmission.jpg"
              alt="Our Mission"
              width={400}
              height={300}
              className="rounded-lg shadow-2xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
