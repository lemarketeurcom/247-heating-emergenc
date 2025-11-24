import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { X, Cookie } from '@phosphor-icons/react'
import { useKV } from '@github/spark/hooks'
import { motion, AnimatePresence } from 'framer-motion'

export function CookieConsent() {
  const [cookieConsent, setCookieConsent] = useKV<string | null>('cookie-consent', null)
  const [showBanner, setShowBanner] = useState(false)

  useEffect(() => {
    if (cookieConsent === null) {
      const timer = setTimeout(() => {
        setShowBanner(true)
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [cookieConsent])

  const handleAcceptAll = () => {
    setCookieConsent('all')
    setShowBanner(false)
  }

  const handleAcceptNecessary = () => {
    setCookieConsent('necessary')
    setShowBanner(false)
  }

  const handleClose = () => {
    setShowBanner(false)
  }

  const handleLearnMore = () => {
    window.location.hash = 'cookie-policy'
    window.scrollTo(0, 0)
    setShowBanner(false)
  }

  return (
    <AnimatePresence>
      {showBanner && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-[90] md:hidden"
            onClick={handleClose}
          />
          
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-[100] bg-card border-t-2 border-accent shadow-2xl"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 pb-safe">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                    <Cookie className="w-5 h-5 sm:w-6 sm:h-6 text-accent" weight="duotone" />
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">
                    🍪 We Value Your Privacy
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                    We use cookies to improve your experience, remember your preferences, 
                    and understand how you use our site. By accepting, you help us provide 
                    better service and relevant information about our heating solutions.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                    <Button 
                      onClick={handleAcceptAll}
                      size="sm"
                      className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90 font-semibold shadow-md"
                    >
                      Accept All Cookies
                    </Button>
                    <Button 
                      onClick={handleAcceptNecessary}
                      variant="outline"
                      size="sm"
                      className="w-full sm:w-auto border-2"
                    >
                      Necessary Only
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full sm:w-auto text-muted-foreground hover:text-foreground"
                      onClick={handleLearnMore}
                    >
                      Learn More
                    </Button>
                  </div>
                </div>

                <button
                  onClick={handleClose}
                  className="flex-shrink-0 p-1.5 sm:p-2 rounded-lg hover:bg-muted transition-colors group"
                  aria-label="Close cookie notice"
                >
                  <X className="w-5 h-5 sm:w-5 sm:h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
