import { Phone, EnvelopeSimple, WhatsappLogo, MapPin } from '@phosphor-icons/react'
import { CONTACT_INFO, COVERAGE_AREAS } from '@/lib/constants'
import { Separator } from '@/components/ui/separator'

interface FooterProps {
  onNavigate: (page: string) => void
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-2xl font-bold text-accent-foreground">247</span>
              </div>
              <div>
                <div className="text-xl font-bold">247 Heating</div>
                <div className="text-xs text-secondary-foreground/80">Emergency Services UK</div>
              </div>
            </div>
            <p className="text-sm text-secondary-foreground/80 leading-relaxed mb-4">
              Professional heating and boiler services across the UK. Gas Safe registered engineers available 24/7 for emergency repairs and installations.
            </p>
            <div className="flex gap-3">
              <a 
                href={`tel:${CONTACT_INFO.phone}`}
                className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center text-accent-foreground hover:bg-accent/90 transition-colors"
                aria-label="Call us"
              >
                <Phone size={20} weight="bold" />
              </a>
              <a 
                href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center text-accent-foreground hover:bg-accent/90 transition-colors"
                aria-label="WhatsApp us"
              >
                <WhatsappLogo size={20} weight="fill" />
              </a>
              <a 
                href={`mailto:${CONTACT_INFO.email}`}
                className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center text-accent-foreground hover:bg-accent/90 transition-colors"
                aria-label="Email us"
              >
                <EnvelopeSimple size={20} weight="bold" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['home', 'services', 'coverage', 'about', 'contact'].map((page) => (
                <li key={page}>
                  <button
                    onClick={() => onNavigate(page)}
                    className="text-sm text-secondary-foreground/80 hover:text-accent transition-colors capitalize"
                  >
                    {page === 'home' ? 'Home' : page === 'coverage' ? 'Coverage Areas' : page === 'about' ? 'About Us' : page}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm text-secondary-foreground/80">
              <li>Boiler Repair & Installation</li>
              <li>Emergency Heating</li>
              <li>Central Heating Systems</li>
              <li>Power Flushing</li>
              <li>Radiator Services</li>
              <li>Gas Safety Certificates</li>
              <li>Smart Heating Controls</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <div className="space-y-3 text-sm">
              <a 
                href={`tel:${CONTACT_INFO.phone}`}
                className="flex items-center gap-2 text-secondary-foreground/80 hover:text-accent transition-colors group"
              >
                <Phone size={18} weight="bold" className="text-accent" />
                <span className="group-hover:underline">07428 693250</span>
              </a>
              <a 
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-2 text-secondary-foreground/80 hover:text-accent transition-colors group"
              >
                <EnvelopeSimple size={18} weight="bold" className="text-accent" />
                <span className="group-hover:underline break-all">{CONTACT_INFO.email}</span>
              </a>
              <div className="flex items-start gap-2 text-secondary-foreground/80">
                <MapPin size={18} weight="bold" className="text-accent flex-shrink-0 mt-0.5" />
                <span>Serving all UK postcodes</span>
              </div>
              <div className="pt-2">
                <p className="text-accent font-semibold">24/7 Emergency Service</p>
                <p className="text-xs text-secondary-foreground/70">Available every day of the year</p>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-secondary-foreground/20" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-secondary-foreground/70">
          <p>© {currentYear} 247heating.co.uk. All rights reserved.</p>
          <div className="flex gap-6">
            <button 
              onClick={() => onNavigate('privacy-policy')}
              className="hover:text-accent transition-colors"
            >
              Privacy Policy
            </button>
            <button 
              onClick={() => onNavigate('terms-of-service')}
              className="hover:text-accent transition-colors"
            >
              Terms of Service
            </button>
            <button 
              onClick={() => onNavigate('cookie-policy')}
              className="hover:text-accent transition-colors"
            >
              Cookie Policy
            </button>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs text-secondary-foreground/60">
            Gas Safe Registered | All Work Guaranteed | Fully Insured Engineers
          </p>
        </div>
      </div>
    </footer>
  )
}
