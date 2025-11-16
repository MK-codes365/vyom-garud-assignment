import Link from 'next/link'
import { Logo } from '@/components/logo'
import { Button } from '@/components/ui/button'
import { Github, Linkedin, Twitter } from 'lucide-react'
import { Separator } from './ui/separator'

export default function Footer() {
  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <Logo />
          </div>
          <nav className="flex gap-4">
              <Link href="#about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About</Link>
              <Link href="#capabilities" className="text-sm text-muted-foreground hover:text-primary transition-colors">Capabilities</Link>
              <Link href="#highlights" className="text-sm text-muted-foreground hover:text-primary transition-colors">Highlights</Link>
          </nav>
          <div className="flex space-x-2">
            <Button variant="ghost" size="icon" asChild>
              <a href="#" aria-label="Twitter"><Twitter className="h-5 w-5" /></a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="#" aria-label="LinkedIn"><Linkedin className="h-5 w-5" /></a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="#" aria-label="GitHub"><Github className="h-5 w-5" /></a>
            </Button>
          </div>
        </div>
        <Separator className="my-6" />
        <div className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} VyomGarud Systems. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
