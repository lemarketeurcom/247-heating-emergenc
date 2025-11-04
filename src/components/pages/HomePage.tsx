import { Hero } from '../Hero'
import { ServiceCard } from '../ServiceCard'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Phone, WhatsappLogo, CheckCircle, Shield, Clock, Users } from '@phosphor-icons/react'
import { SERVICES, FAQ_ITEMS, CONTACT_INFO } from '@/lib/constants'

interface HomePageProps {
  onPostcodeSubmit: (postcode: string) => void
  onContactClick: () => void
}

export function HomePage({ onPostcodeSubmit, onContactClick }: HomePageProps) {
  const featuredServices = SERVICES.slice(0, 6)

  return (
    <div>
      <Hero onPostcodeSubmit={onPostcodeSubmit} />

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 text-base px-4 py-1.5">Why Choose Us</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Professional Heating Services You Can Trust
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              With over 15 years of experience, we're the UK's trusted choice for emergency heating repairs and boiler installations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Shield size={32} weight="duotone" />,
                title: 'Gas Safe Registered',
                description: 'All our engineers are fully qualified and Gas Safe certified for your peace of mind'
              },
              {
                icon: <Clock size={32} weight="duotone" />,
                title: '24/7 Availability',
                description: 'Emergency service available around the clock, every day of the year'
              },
              {
                icon: <CheckCircle size={32} weight="duotone" />,
                title: 'Work Guaranteed',
                description: '12-month guarantee on all repairs and installations'
              },
              {
                icon: <Users size={32} weight="duotone" />,
                title: 'Expert Engineers',
                description: 'Highly trained professionals with extensive industry experience'
              }
            ].map((item, index) => (
              <Card key={index} className="text-center border-t-4 border-t-accent">
                <CardContent className="pt-8">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center text-accent mx-auto mb-4">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 text-base px-4 py-1.5">Our Services</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Comprehensive Heating Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From emergency repairs to new installations, we provide a complete range of heating services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map((service) => (
              <ServiceCard 
                key={service.id} 
                service={service} 
                onContactClick={onContactClick}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button 
              size="lg"
              onClick={onContactClick}
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-base px-8"
            >
              View All Services
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Need Emergency Heating Assistance?
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90">
            Our expert engineers are available 24/7 to help with your heating emergency. 
            No call-out charge and fast response times across the UK.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${CONTACT_INFO.phone}`}>
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-base px-8 w-full sm:w-auto">
                <Phone size={24} weight="bold" className="mr-2" />
                Call Now: 07428 693250
              </Button>
            </a>
            <a href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hello, I have a heating emergency`} target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="bg-primary-foreground/10 hover:bg-primary-foreground/20 border-primary-foreground/30 text-primary-foreground font-semibold text-base px-8 w-full sm:w-auto backdrop-blur-sm">
                <WhatsappLogo size={24} weight="fill" className="mr-2" />
                WhatsApp Us
              </Button>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 text-base px-4 py-1.5">FAQ</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Find answers to common questions about our heating services
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {FAQ_ITEMS.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-lg font-semibold hover:text-accent">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground leading-relaxed">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  )
}
