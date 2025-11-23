import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Phone, EnvelopeSimple, WhatsappLogo, Clock, MapPin } from '@phosphor-icons/react'
import { CONTACT_INFO } from '@/lib/constants'

interface ContactPageProps {
  onRequestQuote: () => void
}

export function ContactPage({ onRequestQuote }: ContactPageProps) {
  return (
    <div>
      <div className="bg-gradient-to-br from-primary via-primary to-secondary text-primary-foreground py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-accent text-accent-foreground text-base px-4 py-1.5">
              Get In Touch
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Contact Our Expert Team
            </h1>
            <p className="text-xl text-primary-foreground/90 leading-relaxed">
              Need heating assistance? Our friendly team is ready to help with any questions or emergency services. 
              We're available 24/7 for your convenience.
            </p>
          </div>
        </div>
      </div>

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Contact Information
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Choose the contact method that works best for you. For emergencies, we recommend 
                calling us directly for the fastest response.
              </p>

              <div className="space-y-6">
                <Card className="border-l-4 border-l-accent hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone size={24} weight="duotone" className="text-accent" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                        <a 
                          href={`tel:${CONTACT_INFO.phone}`}
                          className="text-lg font-semibold text-accent hover:underline"
                        >
                          07428 693250
                        </a>
                        <p className="text-sm text-muted-foreground mt-1">Available 24/7 for emergencies</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-accent hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <WhatsappLogo size={24} weight="duotone" className="text-accent" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-1">WhatsApp</h3>
                        <a 
                          href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hello, I need help with my heating system`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-lg font-semibold text-accent hover:underline"
                        >
                          Message Us on WhatsApp
                        </a>
                        <p className="text-sm text-muted-foreground mt-1">Quick response during business hours</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-accent hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <EnvelopeSimple size={24} weight="duotone" className="text-accent" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-1">Email</h3>
                        <a 
                          href={`mailto:${CONTACT_INFO.email}`}
                          className="text-lg font-semibold text-accent hover:underline break-all"
                        >
                          {CONTACT_INFO.email}
                        </a>
                        <p className="text-sm text-muted-foreground mt-1">We'll respond within 2 hours</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="mt-8 bg-muted border-accent/20">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Clock size={32} weight="duotone" className="text-accent flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Operating Hours</h3>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <p><span className="font-medium">Emergency Service:</span> 24/7, 365 days a year</p>
                        <p><span className="font-medium">General Enquiries:</span> Monday - Friday, 8am - 6pm</p>
                        <p><span className="font-medium">Weekend Service:</span> Saturday - Sunday, 9am - 5pm</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card className="bg-gradient-to-br from-primary to-secondary text-primary-foreground border-0">
                <CardHeader>
                  <CardTitle className="text-2xl">Request a Service</CardTitle>
                  <p className="text-primary-foreground/90">
                    Fill out our online form and we'll get back to you with a free quote
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-primary-foreground/90">
                      <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-bold text-sm">
                        1
                      </div>
                      <span>Complete the online request form</span>
                    </div>
                    <div className="flex items-center gap-3 text-primary-foreground/90">
                      <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-bold text-sm">
                        2
                      </div>
                      <span>Receive your free, no-obligation quote</span>
                    </div>
                    <div className="flex items-center gap-3 text-primary-foreground/90">
                      <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-bold text-sm">
                        3
                      </div>
                      <span>Book your appointment at a convenient time</span>
                    </div>
                  </div>

                  <Button 
                    onClick={onRequestQuote}
                    size="lg" 
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                  >
                    Request a Quote
                  </Button>

                  <div className="text-center text-sm text-primary-foreground/80">
                    Or call us now for immediate assistance
                  </div>

                  <a href={`tel:${CONTACT_INFO.phone}`}>
                    <Button 
                      size="lg" 
                      variant="outline"
                      className="w-full bg-primary-foreground/10 hover:bg-primary-foreground/20 border-primary-foreground/30 text-primary-foreground font-semibold backdrop-blur-sm"
                    >
                      <Phone size={20} weight="bold" className="mr-2" />
                      07428 693250
                    </Button>
                  </a>
                </CardContent>
              </Card>

              <Card className="mt-6 border-accent/20">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <MapPin size={32} weight="duotone" className="text-accent flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Service Coverage</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        We provide heating services across all UK postcodes including England, Scotland, 
                        Wales, and Northern Ireland. Enter your postcode on our homepage to confirm coverage 
                        in your specific area.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-muted">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <div className="relative overflow-hidden rounded-xl shadow-2xl mb-8 h-64 bg-gradient-to-br from-red-600/30 via-orange-600/20 to-yellow-600/10">
            <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="emergency-pattern" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
                  <circle cx="25" cy="25" r="2.5" fill="currentColor" className="text-red-700" opacity="0.5" />
                  <circle cx="10" cy="40" r="1.5" fill="currentColor" className="text-orange-700" opacity="0.4" />
                  <circle cx="40" cy="10" r="1.5" fill="currentColor" className="text-yellow-700" opacity="0.4" />
                  <path d="M 15 15 L 35 35" stroke="currentColor" strokeWidth="0.5" opacity="0.2" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#emergency-pattern)" />
            </svg>
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/60 to-primary/30" />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <Phone size={64} weight="duotone" className="text-accent mb-4 animate-pulse" />
              <div className="text-primary-foreground text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-2">
                  Emergency Heating Service
                </h2>
                <p className="text-xl text-primary-foreground/90">
                  Available 24/7 for urgent heating repairs
                </p>
              </div>
            </div>
          </div>
          <p className="text-xl text-muted-foreground mb-8">
            Heating broken down? No hot water? We're here to help 24/7
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${CONTACT_INFO.phone}`}>
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-base px-8 w-full sm:w-auto">
                <Phone size={24} weight="bold" className="mr-2" />
                Call Emergency Line
              </Button>
            </a>
            <a href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=EMERGENCY: I need immediate heating assistance`} target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="font-semibold text-base px-8 w-full sm:w-auto">
                <WhatsappLogo size={24} weight="fill" className="mr-2" />
                WhatsApp Emergency
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
