import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { MapPin, CheckCircle, Phone, ArrowRight } from '@phosphor-icons/react'
import { COVERAGE_AREAS, CONTACT_INFO } from '@/lib/constants'
import { getCityByName } from '@/lib/city-content'

interface CoveragePageProps {
  onNavigate: (page: string) => void
}

export function CoveragePage({ onNavigate }: CoveragePageProps) {
  return (
    <div>
      <div className="relative bg-gradient-to-br from-primary via-primary to-secondary text-primary-foreground py-16 md:py-20 overflow-hidden">
        <div className="absolute inset-0">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="coverage-map-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <circle cx="50" cy="50" r="3" fill="rgba(255,255,255,0.1)" />
                <circle cx="20" cy="20" r="2" fill="rgba(255,255,255,0.06)" />
                <circle cx="80" cy="80" r="2" fill="rgba(255,255,255,0.06)" />
                <circle cx="20" cy="80" r="1.5" fill="rgba(255,255,255,0.04)" />
                <circle cx="80" cy="20" r="1.5" fill="rgba(255,255,255,0.04)" />
                <line x1="50" y1="50" x2="20" y2="20" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                <line x1="50" y1="50" x2="80" y2="80" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#coverage-map-pattern)" />
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-accent text-accent-foreground text-base px-4 py-1.5">
              <MapPin size={16} weight="fill" className="mr-1" />
              Nationwide Coverage
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Heating Services Across the UK
            </h1>
            <p className="text-xl text-primary-foreground/90 leading-relaxed">
              We provide professional heating and boiler services throughout England, Scotland, Wales, and Northern Ireland. 
              Our network of Gas Safe registered engineers ensures fast, reliable service wherever you are.
            </p>
          </div>
        </div>
      </div>

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Major Cities & Areas We Serve
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Listed below are some of the major cities and areas we cover. We also serve surrounding towns and villages.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
            {COVERAGE_AREAS.map((area) => {
              const cityContent = getCityByName(area)
              const citySlug = cityContent?.slug
              
              return (
                <Card 
                  key={area} 
                  className={`hover:shadow-lg transition-all border-l-4 border-l-accent ${citySlug ? 'cursor-pointer hover:scale-105' : ''}`}
                  onClick={() => {
                    if (citySlug) {
                      onNavigate(`emergency-boiler-repair-${citySlug}`)
                    }
                  }}
                >
                  <CardContent className="p-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 flex-1">
                      <CheckCircle size={24} weight="fill" className="text-accent flex-shrink-0" />
                      <span className="font-semibold text-foreground">{area}</span>
                    </div>
                    {citySlug && (
                      <ArrowRight size={20} className="text-accent flex-shrink-0" />
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <Card className="bg-muted border-accent/20">
            <CardContent className="p-8 text-center">
              <MapPin size={48} weight="duotone" className="text-accent mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Don't See Your Area Listed?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                We cover all UK postcodes! Even if your city or town isn't listed above, we can still help. 
                Contact us with your postcode to confirm our service availability in your area.
              </p>
              <a href={`tel:${CONTACT_INFO.phone}`}>
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                  <Phone size={20} weight="bold" className="mr-2" />
                  Check Your Postcode
                </Button>
              </a>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Makes Our Coverage Different
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Local Engineers',
                description: 'Our network includes local engineers in every major area, ensuring fast response times and familiarity with regional requirements.'
              },
              {
                title: 'Consistent Quality',
                description: 'All engineers are Gas Safe registered and trained to our high standards, delivering the same quality service nationwide.'
              },
              {
                title: '24/7 Availability',
                description: 'Emergency heating services available around the clock in all coverage areas, including weekends and bank holidays.'
              }
            ].map((item, index) => (
              <Card key={index} className="border-t-4 border-t-accent">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} weight="duotone" className="text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Need Heating Services in Your Area?
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90">
            Contact us today to discuss your heating needs and confirm service availability
          </p>
          <a href={`tel:${CONTACT_INFO.phone}`}>
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-base px-8">
              <Phone size={24} weight="bold" className="mr-2" />
              Call Now: 07428 693250
            </Button>
          </a>
        </div>
      </section>
    </div>
  )
}
