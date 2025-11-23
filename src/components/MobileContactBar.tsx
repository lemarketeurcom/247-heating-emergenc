import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Phone, WhatsappLogo } from '@phosphor-icons/react'
import { CONTACT_INFO } from '@/lib/constants'
import { motion, useMotionValue, useTransform } from 'framer-motion'

export function MobileContactBar() {
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false)
      } else {
        setIsVisible(true)
      }
      
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  const handlePhoneClick = () => {
    window.location.href = `tel:${CONTACT_INFO.phone}`
  }

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hello, I need help with my heating system`, '_blank', 'noopener,noreferrer')
  }

  return (
    <motion.div 
      initial={{ y: 100, opacity: 0 }}
      animate={{ 
        y: isVisible ? 0 : 100,
        opacity: isVisible ? 1 : 0
      }}
      transition={{ 
        type: "spring",
        stiffness: 300,
        damping: 30
      }}
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-background border-t border-border shadow-2xl"
    >
      <div className="grid grid-cols-2 gap-2 p-3">
        <motion.div
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <Button 
            onClick={handlePhoneClick}
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold h-14 shadow-md hover:shadow-lg transition-shadow"
          >
            <motion.div
              animate={{ 
                rotate: [0, -10, 10, 0],
              }}
              transition={{ 
                duration: 1.5,
                repeat: Infinity,
                repeatDelay: 3
              }}
            >
              <Phone size={20} weight="bold" className="mr-2" />
            </motion.div>
            Call Now
          </Button>
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <Button 
            onClick={handleWhatsAppClick}
            variant="outline" 
            className="w-full font-semibold h-14 border-2 hover:border-[#25D366] hover:bg-[#25D366]/10 hover:text-[#25D366] transition-all"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
              }}
              transition={{ 
                duration: 1.5,
                repeat: Infinity,
                repeatDelay: 3
              }}
            >
              <WhatsappLogo size={20} weight="fill" className="mr-2" />
            </motion.div>
            WhatsApp
          </Button>
        </motion.div>
      </div>
    </motion.div>
  )
}
