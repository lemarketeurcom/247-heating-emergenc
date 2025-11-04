import { Phone } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { CONTACT_INFO } from '@/lib/constants'

export function AnimatedCallButton() {
  return (
    <a href={`tel:${CONTACT_INFO.phone}`} className="inline-block">
      <Button 
        size="lg" 
        className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-base px-8 shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse hover:animate-none hover:scale-105 relative group"
      >
        <span className="absolute -inset-1 bg-accent rounded-lg blur opacity-30 group-hover:opacity-50 transition duration-300 animate-pulse"></span>
        <span className="relative flex items-center">
          <Phone size={24} weight="bold" className="mr-2 animate-bounce" />
          Call Now: 07428 693250
        </span>
      </Button>
    </a>
  )
}
