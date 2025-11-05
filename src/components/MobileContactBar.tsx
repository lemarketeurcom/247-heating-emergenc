import { Button } from '@/components/ui/button'
import { Phone, WhatsappLogo } from '@phosphor-icons/react'
import { CONTACT_INFO } from '@/lib/constants'

export function MobileContactBar() {
  const handlePhoneClick = () => {
    window.location.href = `tel:${CONTACT_INFO.phone}`
  }

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hello, I need help with my heating system`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-background border-t border-border shadow-2xl">
      <div className="grid grid-cols-2 gap-2 p-3">
        <Button 
          onClick={handlePhoneClick}
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold h-14"
        >
          <Phone size={20} weight="bold" className="mr-2" />
          Call Now
        </Button>
        <Button 
          onClick={handleWhatsAppClick}
          variant="outline" 
          className="w-full font-semibold h-14 border-2"
        >
          <WhatsappLogo size={20} weight="fill" className="mr-2" />
          WhatsApp
        </Button>
      </div>
    </div>
  )
}
