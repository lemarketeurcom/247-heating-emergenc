import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Phone, CheckCircle, Clock, Shield, MapPin, Wrench } from '@phosphor-icons/react'
import { getCityContent } from '@/lib/city-content'
import { CONTACT_INFO, SERVICES } from '@/lib/constants'
import { PageSEO } from '@/components/PageSEO'

interface CityPageProps {
  citySlug: string
}

export function CityPage({ citySlug }: CityPageProps) {
  const city = getCityContent(citySlug)

  if (!city) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">City Not Found</h1>
          <p className="text-muted-foreground">The city you're looking for doesn't exist in our coverage area.</p>
        </div>
      </div>
    )
  }

  const handleCallClick = () => {
    window.location.href = `tel:${CONTACT_INFO.phone}`
  }

  const seoTitle = `${city.heroTitle} | 247 Heating`
  const seoDescription = city.heroDescription
  const seoKeywords = `emergency boiler repair ${city.name}, boiler repair ${city.name}, heating engineer ${city.name}, Gas Safe engineer ${city.name}, emergency heating ${city.name}, boiler installation ${city.name}, boiler service ${city.name}, ${city.region} heating, 24/7 boiler repair ${city.name}, emergency plumber ${city.name}`
  const canonicalUrl = `https://247heating.co.uk/emergency-boiler-repair-${citySlug}`

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": `247 Heating - ${city.name}`,
    "image": "https://247heating.co.uk/og-image.jpg",
    "telephone": "+447428693250",
    "email": "contact@247heating.co.uk",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": city.name,
      "addressRegion": city.region,
      "addressCountry": "GB"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "addressCountry": "GB"
    },
    "url": canonicalUrl,
    "priceRange": "££",
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    },
    "description": seoDescription,
    "areaServed": {
      "@type": "City",
      "name": city.name,
      "containedInPlace": {
        "@type": "AdministrativeArea",
        "name": city.region
      }
    },
    "serviceType": [
      "Emergency Boiler Repair",
      "Boiler Installation",
      "Central Heating Repair",
      "Boiler Servicing",
      "Emergency Heating Service",
      "Gas Safety Certificates"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Heating Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Emergency Boiler Repair",
            "description": `24/7 emergency boiler repair service in ${city.name}. Fast response by Gas Safe registered engineers.`
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Boiler Installation",
            "description": `Professional boiler installation service in ${city.name}. Energy efficient models with full certification.`
          }
        }
      ]
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "127"
    }
  }

  return (
    <div>
      <PageSEO 
        title={seoTitle}
        description={seoDescription}
        canonical={canonicalUrl}
        keywords={seoKeywords}
        ogType="website"
        structuredData={structuredData}
      />
      
      <div className="bg-gradient-to-br from-primary via-primary to-secondary text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl">
            <Badge className="mb-4 bg-accent text-accent-foreground text-base px-4 py-1.5">
              <MapPin size={16} weight="fill" className="mr-1" />
              {city.region}
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              {city.heroTitle}
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 leading-relaxed mb-8">
              {city.heroDescription}
            </p>
            <Button 
              size="lg" 
              onClick={handleCallClick}
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-lg px-8 py-6"
            >
              <Phone size={24} weight="bold" className="mr-2" />
              Call Now: 07428 693250
            </Button>
          </div>
        </div>
      </div>

      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
            {city.emergencySection.stats.map((stat, index) => (
              <Card key={index} className="border-t-4 border-t-accent">
                <CardContent className="p-8 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-muted-foreground font-medium">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-foreground leading-relaxed mb-8">
              {city.introduction}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
            {city.whyChooseUs.title}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {city.whyChooseUs.points.map((point, index) => (
              <Card key={index} className="border-l-4 border-l-accent">
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle size={32} weight="duotone" className="text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {point.heading}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {point.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
              Local Knowledge That Makes the Difference
            </h2>
            <p className="text-lg text-foreground leading-relaxed mb-12">
              {city.localKnowledge}
            </p>

            <div className="bg-primary text-primary-foreground rounded-lg p-8 md:p-12">
              <div className="flex items-start gap-4 mb-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                    <Shield size={24} weight="duotone" className="text-accent-foreground" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3">Gas Safe Registered Engineers</h3>
                  <p className="text-primary-foreground/90 leading-relaxed">
                    Every engineer in our {city.name} team is fully Gas Safe registered. This is not just a legal requirement - it is your guarantee of safe, professional work. We can provide our Gas Safe registration details upon request, and all work comes with proper certification.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">
            {city.commonIssues.title}
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
            These are the heating problems we fix most frequently in {city.name}. If your issue is not listed, we can still help - just give us a call.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {city.commonIssues.issues.map((issue, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <Wrench size={24} weight="duotone" className="text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2 text-lg">
                        {issue.problem}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {issue.solution}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-accent/10 rounded-full mb-6">
                <Clock size={40} weight="duotone" className="text-accent" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                {city.emergencySection.title}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {city.emergencySection.description}
              </p>
            </div>

            <Card className="border-2 border-accent/20 bg-muted">
              <CardContent className="p-8 md:p-10">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                      <Phone size={24} weight="duotone" className="text-accent" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-foreground italic leading-relaxed mb-6 text-lg border-l-4 border-accent pl-4">
                      "{city.testimonialHighlight}"
                    </p>
                    <p className="text-sm text-muted-foreground">- {city.name} Customer</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">
            Our {city.name} Services
          </h2>
          <p className="text-center text-lg text-muted-foreground mb-12 max-w-3xl mx-auto">
            {city.servicesIntro} emergency boiler repairs, installations, annual servicing, and more.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.filter(s => ['boiler-repair', 'emergency-heating', 'boiler-installation', 'boiler-service', 'central-heating', 'gas-safety'].includes(s.id)).map((service) => (
              <Card key={service.id} className="hover:shadow-lg transition-shadow border-t-4 border-t-accent">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="space-y-2">
                    {service.features.slice(0, 3).map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <CheckCircle size={16} weight="fill" className="text-accent flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Need Emergency Heating in {city.name}?
          </h2>
          <p className="text-xl mb-4 text-primary-foreground/90 leading-relaxed max-w-3xl mx-auto">
            {city.closingStatement}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-10">
            <Button 
              size="lg" 
              onClick={handleCallClick}
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-lg px-8 py-6"
            >
              <Phone size={24} weight="bold" className="mr-2" />
              Call 07428 693250
            </Button>
            <div className="text-primary-foreground/80 text-sm">
              <div className="font-semibold">24/7 Emergency Service</div>
              <div>Available Every Day of the Year</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-secondary text-secondary-foreground">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm mb-2">
              <strong>Service Area:</strong> Emergency boiler repair covering all areas of {city.name} and {city.region}
            </p>
            <p className="text-xs opacity-80">
              Gas Safe registered engineers | 24/7 emergency service | No call-out fee | Same day repairs
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
