import { useState } from 'react'
import { ServiceCard } from '../ServiceCard'
import { AnimatedCallButton } from '../AnimatedCallButton'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Phone, WhatsappLogo, MapPin } from '@phosphor-icons/react'
import { SERVICES, CONTACT_INFO } from '@/lib/constants'
import { extractPostcodeArea } from '@/lib/postcode-validator'

interface ServicesPageProps {
  postcode?: string
  onContactClick: () => void
}

export function ServicesPage({ postcode, onContactClick }: ServicesPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all')

  const area = postcode ? extractPostcodeArea(postcode) : null

  const filteredServices = activeCategory === 'all' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === activeCategory)

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'boiler', label: 'Boiler Services' },
    { id: 'heating', label: 'Heating Systems' },
    { id: 'plumbing', label: 'Plumbing' },
    { id: 'emergency', label: 'Emergency' }
  ]

  return (
    <div>
      <div className="relative bg-gradient-to-br from-primary via-primary to-secondary text-primary-foreground py-16 md:py-20 overflow-hidden">
        <div className="absolute inset-0">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="services-grid" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <circle cx="40" cy="40" r="2" fill="rgba(255,255,255,0.08)" />
                <circle cx="10" cy="10" r="1" fill="rgba(255,255,255,0.05)" />
                <circle cx="70" cy="70" r="1" fill="rgba(255,255,255,0.05)" />
                <path d="M 30 30 Q 40 40 50 50" stroke="rgba(255,255,255,0.03)" strokeWidth="1" fill="none" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#services-grid)" />
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            {postcode && (
              <div className="flex items-center gap-2 mb-4">
                <Badge className="bg-accent text-accent-foreground text-base px-4 py-1.5">
                  <MapPin size={16} weight="fill" className="mr-1" />
                  Service Available in {postcode}
                </Badge>
              </div>
            )}
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {postcode 
                ? `Heating Services in ${area || postcode}` 
                : 'Our Heating Services'}
            </h1>
            <p className="text-xl text-primary-foreground/90 leading-relaxed mb-6">
              {postcode 
                ? `We provide comprehensive heating and boiler services in ${postcode} and surrounding areas. All work carried out by Gas Safe registered engineers with a 12-month guarantee.`
                : 'Professional heating, boiler, and plumbing services across the UK. Gas Safe registered engineers available 24/7 for emergencies.'}
            </p>
            {postcode && (
              <div className="mt-6">
                <AnimatedCallButton />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="py-12 md:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
            <div className="flex justify-center mb-12">
              <TabsList className="inline-flex h-auto flex-wrap justify-center bg-muted p-1 rounded-lg">
                {categories.map((cat) => (
                  <TabsTrigger 
                    key={cat.id} 
                    value={cat.id}
                    className="px-6 py-3 text-sm font-medium data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
                  >
                    {cat.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            <TabsContent value={activeCategory} className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredServices.map((service) => (
                  <ServiceCard 
                    key={service.id} 
                    service={service} 
                    onContactClick={onContactClick}
                  />
                ))}
              </div>

              {filteredServices.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-lg text-muted-foreground">No services found in this category.</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <div className="py-16 md:py-20 bg-muted">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to Book a Service?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            {postcode 
              ? `Get in touch with our ${postcode} team for a free quote or emergency assistance`
              : 'Contact us today for a free quote or emergency assistance'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${CONTACT_INFO.phone}`}>
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-base px-8 w-full sm:w-auto">
                <Phone size={24} weight="bold" className="mr-2" />
                Call Now: 07428 693250
              </Button>
            </a>
            <a href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hello, I'm interested in your services${postcode ? ` in ${postcode}` : ''}`} target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="font-semibold text-base px-8 w-full sm:w-auto">
                <WhatsappLogo size={24} weight="fill" className="mr-2" />
                WhatsApp Us
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
