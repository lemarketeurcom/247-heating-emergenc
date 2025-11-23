import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Phone, List, X, WhatsappLogo, Envelope, MapPin } from '@phosphor-icons/react'
import { CONTACT_INFO } from '@/lib/constants'
import { motion, AnimatePresence } from 'framer-motion'

interface NavigationProps {
  currentPage: string
  onNavigate: (page: string) => void
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isClosing, setIsClosing] = useState(false)

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'coverage', label: 'Coverage Areas' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' }
  ]

  const getActivePage = () => {
    if (currentPage.startsWith('city/')) {
      return 'coverage'
    }
    return currentPage
  }

  const activePage = getActivePage()

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [mobileMenuOpen])

  const handleNavClick = (page: string) => {
    setIsClosing(true)
    setTimeout(() => {
      onNavigate(page)
      setMobileMenuOpen(false)
      setIsClosing(false)
    }, 200)
  }

  return (
    <nav className="sticky top-0 z-50 bg-secondary border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <button 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 group"
          >
            <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-2xl font-bold text-secondary-foreground">247</span>
            </div>
            <div className="text-left hidden sm:block">
              <div className="text-xl font-bold text-secondary-foreground">247 Heating</div>
              <div className="text-xs text-secondary-foreground/80">Emergency Services UK</div>
            </div>
          </button>

          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-sm font-medium transition-colors relative group ${
                  activePage === item.id
                    ? 'text-accent'
                    : 'text-secondary-foreground hover:text-accent'
                }`}
              >
                {item.label}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full ${
                  activePage === item.id ? 'w-full' : ''
                }`} />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a 
              href={`tel:${CONTACT_INFO.phone}`}
              className="hidden md:flex items-center gap-2 text-secondary-foreground hover:text-accent transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <Phone size={20} weight="bold" />
              <span className="font-semibold">07428 693250</span>
            </a>

            <Button 
              size="sm" 
              className="md:hidden bg-accent hover:bg-accent/90 text-accent-foreground"
              onClick={(e) => {
                e.stopPropagation()
                window.location.href = `tel:${CONTACT_INFO.phone}`
              }}
            >
              <Phone size={20} weight="bold" />
            </Button>

            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-secondary-foreground hover:bg-accent/10 transition-all duration-200 relative"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {mobileMenuOpen ? (
                      <motion.div
                        key="close"
                        initial={{ rotate: -90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: 90, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <X size={24} weight="bold" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="menu"
                        initial={{ rotate: 90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: -90, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <List size={24} weight="bold" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Button>
              </SheetTrigger>
              <SheetContent 
                side="right" 
                className="w-full sm:w-[400px] bg-gradient-to-br from-background via-background to-accent/5 border-l-2 border-accent/20 p-0 overflow-hidden"
              >
                <div className="flex flex-col h-full p-6">
                  <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                    className="flex items-center gap-3 pb-6 border-b border-border/50"
                  >
                    <motion.div 
                      className="w-14 h-14 bg-gradient-to-br from-accent to-accent/70 rounded-xl flex items-center justify-center shadow-lg"
                      whileHover={{ scale: 1.05, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    >
                      <span className="text-2xl font-bold text-secondary-foreground">247</span>
                    </motion.div>
                    <div>
                      <div className="text-xl font-bold text-foreground">247 Heating</div>
                      <div className="text-xs text-muted-foreground">24/7 Emergency Services</div>
                    </div>
                  </motion.div>

                  <div className="flex flex-col gap-2 mt-8 flex-1">
                    <AnimatePresence mode="wait">
                      {!isClosing && navItems.map((item, index) => (
                        <motion.button
                          key={item.id}
                          initial={{ opacity: 0, x: -30, scale: 0.95 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          exit={{ opacity: 0, x: 30, scale: 0.95 }}
                          transition={{ 
                            duration: 0.3,
                            delay: index * 0.08,
                            ease: [0.4, 0, 0.2, 1]
                          }}
                          onClick={() => handleNavClick(item.id)}
                          className={`group relative text-left px-5 py-4 rounded-xl font-semibold transition-all duration-300 ${
                            activePage === item.id
                              ? 'bg-accent/15 text-accent shadow-md'
                              : 'text-foreground hover:bg-accent/10 hover:text-accent hover:shadow-sm'
                          }`}
                          whileHover={{ x: 4, scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-lg">{item.label}</span>
                            <AnimatePresence>
                              {activePage === item.id && (
                                <motion.div
                                  layoutId="activeIndicator"
                                  initial={{ scale: 0, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  exit={{ scale: 0, opacity: 0 }}
                                  className="w-2.5 h-2.5 rounded-full bg-accent shadow-md"
                                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                />
                              )}
                            </AnimatePresence>
                          </div>
                          <motion.div 
                            className="absolute left-0 top-1/2 -translate-y-1/2 w-1 rounded-r-full bg-accent"
                            initial={{ height: 0 }}
                            animate={{ height: activePage === item.id ? 32 : 0 }}
                            whileHover={{ height: 32 }}
                            transition={{ duration: 0.2 }}
                          />
                        </motion.button>
                      ))}
                    </AnimatePresence>
                  </div>

                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 }}
                    className="mt-auto space-y-4 pt-6 border-t border-border/50"
                  >
                    <div className="bg-gradient-to-r from-accent/10 to-accent/5 rounded-2xl p-5 border border-accent/20 shadow-sm">
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="text-sm font-semibold text-muted-foreground mb-3"
                      >
                        Contact Us Now
                      </motion.div>
                      
                      <motion.a 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.65 }}
                        href={`tel:${CONTACT_INFO.phone}`}
                        className="flex items-center gap-3 p-3 bg-accent hover:bg-accent/90 text-accent-foreground rounded-xl font-semibold transition-all shadow-sm hover:shadow-md mb-2"
                        onClick={(e) => e.stopPropagation()}
                        whileHover={{ scale: 1.02, x: 2 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <motion.div 
                          className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center"
                          whileHover={{ rotate: [0, -10, 10, 0] }}
                          transition={{ duration: 0.5 }}
                        >
                          <Phone size={20} weight="bold" />
                        </motion.div>
                        <div className="flex-1">
                          <div className="text-xs opacity-90">Call Us 24/7</div>
                          <div className="text-sm">07428 693250</div>
                        </div>
                      </motion.a>

                      <motion.a 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        href={`https://wa.me/447428693250`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 bg-[#25D366] hover:bg-[#25D366]/90 text-white rounded-xl font-semibold transition-all shadow-sm hover:shadow-md mb-2"
                        onClick={(e) => e.stopPropagation()}
                        whileHover={{ scale: 1.02, x: 2 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <motion.div 
                          className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center"
                          whileHover={{ rotate: [0, 10, -10, 0] }}
                          transition={{ duration: 0.5 }}
                        >
                          <WhatsappLogo size={20} weight="bold" />
                        </motion.div>
                        <div className="flex-1">
                          <div className="text-xs opacity-90">WhatsApp Us</div>
                          <div className="text-sm">Chat Now</div>
                        </div>
                      </motion.a>

                      <motion.a 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.75 }}
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="flex items-center gap-3 p-3 bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-xl font-semibold transition-all shadow-sm hover:shadow-md"
                        onClick={(e) => e.stopPropagation()}
                        whileHover={{ scale: 1.02, x: 2 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <motion.div 
                          className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center"
                          whileHover={{ y: [0, -3, 0] }}
                          transition={{ duration: 0.5 }}
                        >
                          <Envelope size={20} weight="bold" />
                        </motion.div>
                        <div className="flex-1">
                          <div className="text-xs opacity-70">Email Us</div>
                          <div className="text-xs">{CONTACT_INFO.email}</div>
                        </div>
                      </motion.a>
                    </div>

                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                      className="flex items-center gap-2 text-xs text-muted-foreground px-2"
                    >
                      <MapPin size={14} weight="bold" />
                      <span>Serving All UK Areas</span>
                    </motion.div>
                  </motion.div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}
