import { useState } from 'react'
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

  const handleNavClick = (page: string) => {
    onNavigate(page)
    setMobileMenuOpen(false)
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
                  className="text-secondary-foreground hover:bg-accent/10 transition-colors"
                >
                  {mobileMenuOpen ? <X size={24} /> : <List size={24} />}
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:w-[380px] bg-gradient-to-br from-background via-background to-accent/5 border-l-2 border-accent/20">
                <div className="flex flex-col h-full">
                  <div className="flex items-center gap-3 pb-6 border-b border-border/50">
                    <div className="w-14 h-14 bg-gradient-to-br from-accent to-accent/70 rounded-xl flex items-center justify-center shadow-lg">
                      <span className="text-2xl font-bold text-secondary-foreground">247</span>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-foreground">247 Heating</div>
                      <div className="text-xs text-muted-foreground">24/7 Emergency Services</div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1 mt-8 flex-1">
                    {navItems.map((item, index) => (
                      <motion.button
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => handleNavClick(item.id)}
                        className={`group relative text-left px-4 py-4 rounded-xl font-semibold transition-all ${
                          activePage === item.id
                            ? 'bg-accent/15 text-accent shadow-sm'
                            : 'text-foreground hover:bg-accent/5 hover:text-accent'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-lg">{item.label}</span>
                          {activePage === item.id && (
                            <motion.div
                              layoutId="activeIndicator"
                              className="w-2 h-2 rounded-full bg-accent"
                              transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            />
                          )}
                        </div>
                        <div className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-accent rounded-r-full transition-all group-hover:h-8 ${
                          activePage === item.id ? 'h-8' : ''
                        }`} />
                      </motion.button>
                    ))}
                  </div>

                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="mt-auto space-y-4 pt-6 border-t border-border/50"
                  >
                    <div className="bg-gradient-to-r from-accent/10 to-accent/5 rounded-2xl p-5 border border-accent/20">
                      <div className="text-sm font-semibold text-muted-foreground mb-3">Contact Us Now</div>
                      
                      <a 
                        href={`tel:${CONTACT_INFO.phone}`}
                        className="flex items-center gap-3 p-3 bg-accent hover:bg-accent/90 text-accent-foreground rounded-xl font-semibold transition-all shadow-sm hover:shadow-md mb-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                          <Phone size={20} weight="bold" />
                        </div>
                        <div className="flex-1">
                          <div className="text-xs opacity-90">Call Us 24/7</div>
                          <div className="text-sm">07428 693250</div>
                        </div>
                      </a>

                      <a 
                        href={`https://wa.me/447428693250`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 bg-[#25D366] hover:bg-[#25D366]/90 text-white rounded-xl font-semibold transition-all shadow-sm hover:shadow-md mb-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                          <WhatsappLogo size={20} weight="bold" />
                        </div>
                        <div className="flex-1">
                          <div className="text-xs opacity-90">WhatsApp Us</div>
                          <div className="text-sm">Chat Now</div>
                        </div>
                      </a>

                      <a 
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="flex items-center gap-3 p-3 bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-xl font-semibold transition-all shadow-sm hover:shadow-md"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                          <Envelope size={20} weight="bold" />
                        </div>
                        <div className="flex-1">
                          <div className="text-xs opacity-70">Email Us</div>
                          <div className="text-xs">{CONTACT_INFO.email}</div>
                        </div>
                      </a>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-muted-foreground px-2">
                      <MapPin size={14} weight="bold" />
                      <span>Serving All UK Areas</span>
                    </div>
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
