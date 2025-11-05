import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Phone, List, X } from '@phosphor-icons/react'
import { CONTACT_INFO } from '@/lib/constants'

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
                <Button variant="ghost" size="icon" className="text-secondary-foreground">
                  <List size={24} />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] bg-background">
                <div className="flex flex-col gap-6 mt-8">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className={`text-left text-lg font-medium transition-colors ${
                        activePage === item.id
                          ? 'text-accent'
                          : 'text-foreground hover:text-accent'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                  <div className="pt-6 border-t border-border">
                    <a 
                      href={`tel:${CONTACT_INFO.phone}`}
                      className="flex items-center gap-2 text-foreground hover:text-accent transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Phone size={20} weight="bold" />
                      <span className="font-semibold">07428 693250</span>
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}
