import { Hero } from '../Hero'
import { ServiceCard } from '../ServiceCard'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Separator } from '@/components/ui/separator'
import { Phone, WhatsappLogo, CheckCircle, Shield, Clock, Users, Star, Flame, Wrench, Certificate, Gauge } from '@phosphor-icons/react'
import { SERVICES, FAQ_ITEMS, CONTACT_INFO } from '@/lib/constants'
import { useState } from 'react'
import { toast } from 'sonner'

interface HomePageProps {
  onPostcodeSubmit: (postcode: string) => void
  onContactClick: () => void
}

export function HomePage({ onPostcodeSubmit, onContactClick }: HomePageProps) {
  const featuredServices = SERVICES.slice(0, 6)
  const [quoteForm, setQuoteForm] = useState({
    name: '',
    email: '',
    phone: '',
    postcode: '',
    service: '',
    message: ''
  })

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success('Quote request received! We\'ll contact you shortly.')
    setQuoteForm({ name: '', email: '', phone: '', postcode: '', service: '', message: '' })
  }

  return (
    <div>
      <Hero onPostcodeSubmit={onPostcodeSubmit} />

      <section className="py-12 md:py-16 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { icon: <Shield size={40} weight="duotone" />, title: 'Gas Safe', subtitle: 'Registered' },
              { icon: <Clock size={40} weight="duotone" />, title: '24/7', subtitle: 'Available' },
              { icon: <Star size={40} weight="duotone" />, title: '15+ Years', subtitle: 'Experience' },
              { icon: <CheckCircle size={40} weight="duotone" />, title: '12 Month', subtitle: 'Guarantee' }
            ].map((item, index) => (
              <div key={index} className="flex flex-col items-center text-center gap-3 p-4 bg-background rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="text-accent">
                  {item.icon}
                </div>
                <div>
                  <div className="font-bold text-lg text-foreground">{item.title}</div>
                  <div className="text-sm text-muted-foreground">{item.subtitle}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Expert Heating & Plumbing Services
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Professional boiler repairs, installations, and maintenance services across the UK. 
              Our certified engineers deliver reliable solutions for all your heating needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: <Flame size={48} weight="duotone" />,
                title: 'Heat Pump Installation',
                description: 'Upgrade to energy-efficient heat pumps. Our experts handle complete installation with minimal disruption to your home.',
                image: 'https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=800&h=600&fit=crop&q=85'
              },
              {
                icon: <Wrench size={48} weight="duotone" />,
                title: 'Boiler Repairs',
                description: 'Fast, reliable boiler repairs by Gas Safe engineers. We fix all makes and models with same-day service available.',
                image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&h=600&fit=crop&q=85'
              },
              {
                icon: <Gauge size={48} weight="duotone" />,
                title: 'System Servicing',
                description: 'Keep your heating system running efficiently with annual servicing. Includes safety checks and performance optimization.',
                image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&h=600&fit=crop&q=85'
              }
            ].map((item, index) => (
              <Card key={index} className="border-2 hover:border-accent transition-all duration-300 overflow-hidden group">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent" />
                  <div className="absolute bottom-4 left-4 w-16 h-16 bg-accent/90 rounded-lg flex items-center justify-center text-accent-foreground shadow-xl">
                    {item.icon}
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl">{item.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed mt-2">
                    {item.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 text-base px-4 py-1.5">Professional Equipment & Expertise</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Modern Tools & Techniques
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We use the latest diagnostic equipment and industry-leading practices to deliver exceptional results
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {[
              { src: 'https://images.unsplash.com/photo-1607400201889-565b1ee75f8e?w=800&h=600&fit=crop&q=85', alt: 'Modern boiler installation' },
              { src: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&h=600&fit=crop&q=85', alt: 'Heating system repair' },
              { src: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&h=600&fit=crop&q=85', alt: 'Boiler maintenance' },
              { src: 'https://images.unsplash.com/photo-1590402494682-cd3fb53b1f70?w=800&h=600&fit=crop&q=85', alt: 'Plumbing tools' }
            ].map((img, index) => (
              <div key={index} className="relative overflow-hidden rounded-lg group cursor-pointer h-48 md:h-64">
                <img 
                  src={img.src} 
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 text-base px-4 py-1.5">Why Choose 247 Heating</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Benefits of Our Service
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Trusted by thousands of customers across the UK for quality workmanship and reliable service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-foreground">What We Offer</h3>
              <ul className="space-y-4">
                {[
                  'Trained and certified Gas Safe engineers',
                  'Emergency callouts with rapid response',
                  'Transparent pricing with no hidden fees',
                  'Full warranty on all parts and labor',
                  'Latest diagnostic equipment and tools',
                  'Friendly customer service team'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle size={24} weight="fill" className="text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-base text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-6 text-foreground">Service Checklist</h3>
              <ul className="space-y-4">
                {[
                  'Free quotes and consultations',
                  'Same-day service when possible',
                  'Clean and tidy work practices',
                  'Safety inspections included',
                  'Maintenance advice provided',
                  'Follow-up support available'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle size={24} weight="fill" className="text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-base text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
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
            <a href={`tel:${CONTACT_INFO.phone}`}>
              <Button 
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-base px-8"
              >
                <Phone size={20} weight="bold" className="mr-2" />
                Call for More Services
              </Button>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-br from-primary via-primary to-secondary text-primary-foreground">
        <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 text-base px-4 py-1.5 bg-accent text-accent-foreground">Get a Quote</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Request Your Free Quote Today
            </h2>
            <p className="text-lg text-primary-foreground/90">
              Fill out the form below and our team will get back to you within 24 hours
            </p>
          </div>

          <Card className="max-w-3xl mx-auto">
            <CardContent className="p-6 md:p-8">
              <form onSubmit={handleQuoteSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="quote-name">Full Name *</Label>
                    <Input
                      id="quote-name"
                      type="text"
                      placeholder="John Smith"
                      value={quoteForm.name}
                      onChange={(e) => setQuoteForm({ ...quoteForm, name: e.target.value })}
                      required
                      className="h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="quote-email">Email Address *</Label>
                    <Input
                      id="quote-email"
                      type="email"
                      placeholder="john@example.com"
                      value={quoteForm.email}
                      onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })}
                      required
                      className="h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="quote-phone">Phone Number *</Label>
                    <Input
                      id="quote-phone"
                      type="tel"
                      placeholder="07123 456789"
                      value={quoteForm.phone}
                      onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                      required
                      className="h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="quote-postcode">Postcode *</Label>
                    <Input
                      id="quote-postcode"
                      type="text"
                      placeholder="SW1A 1AA"
                      value={quoteForm.postcode}
                      onChange={(e) => setQuoteForm({ ...quoteForm, postcode: e.target.value.toUpperCase() })}
                      required
                      className="h-12"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="quote-service">Service Required *</Label>
                  <Select value={quoteForm.service} onValueChange={(value) => setQuoteForm({ ...quoteForm, service: value })}>
                    <SelectTrigger id="quote-service" className="h-12">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="boiler-repair">Boiler Repair</SelectItem>
                      <SelectItem value="boiler-installation">Boiler Installation</SelectItem>
                      <SelectItem value="heating-system">Heating System</SelectItem>
                      <SelectItem value="emergency">Emergency Service</SelectItem>
                      <SelectItem value="servicing">Annual Servicing</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="quote-message">Additional Details</Label>
                  <Textarea
                    id="quote-message"
                    placeholder="Tell us more about what you need..."
                    value={quoteForm.message}
                    onChange={(e) => setQuoteForm({ ...quoteForm, message: e.target.value })}
                    rows={4}
                    className="resize-none"
                  />
                </div>

                <Button 
                  type="submit"
                  size="lg"
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-base h-14"
                >
                  Submit Quote Request
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  By submitting this form, you agree to be contacted by 247 Heating regarding your enquiry.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 text-base px-4 py-1.5">Trusted Experts</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Fully Trained Engineers
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              All our heating engineers are Gas Safe registered with ongoing training to stay current with industry standards
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Certificate size={32} weight="duotone" />,
                title: 'Gas Safe Certified',
                description: 'Fully qualified and legally compliant engineers'
              },
              {
                icon: <Shield size={32} weight="duotone" />,
                title: 'Insured Work',
                description: 'Public liability and professional indemnity coverage'
              },
              {
                icon: <Users size={32} weight="duotone" />,
                title: 'Experienced Team',
                description: 'Years of hands-on heating and plumbing expertise'
              },
              {
                icon: <Star size={32} weight="duotone" />,
                title: 'Quality Service',
                description: 'Consistently high standards across all jobs'
              }
            ].map((item, index) => (
              <Card key={index} className="text-center border-2 hover:border-accent transition-colors">
                <CardContent className="pt-8">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center text-accent mx-auto mb-4">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted">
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

          <Accordion type="single" collapsible className="w-full bg-background rounded-lg shadow-sm">
            {FAQ_ITEMS.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b last:border-b-0 px-6">
                <AccordionTrigger className="text-left text-lg font-semibold hover:text-accent py-6">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground leading-relaxed pb-6">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Need Emergency Heating Assistance?
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90 leading-relaxed">
            Our expert engineers are available 24 hours a day, 7 days a week to help with your heating emergency. 
            Fast response times and no call-out charge for standard appointments.
          </p>
          <Separator className="my-8 bg-primary-foreground/20 max-w-md mx-auto" />
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${CONTACT_INFO.phone}`}>
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-base px-8 w-full sm:w-auto shadow-xl">
                <Phone size={24} weight="bold" className="mr-2" />
                Call Now: 07428 693250
              </Button>
            </a>
            <a href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hello, I have a heating emergency`} target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="bg-primary-foreground/10 hover:bg-primary-foreground/20 border-primary-foreground/30 text-primary-foreground font-semibold text-base px-8 w-full sm:w-auto backdrop-blur-sm shadow-xl">
                <WhatsappLogo size={24} weight="fill" className="mr-2" />
                WhatsApp Us
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
