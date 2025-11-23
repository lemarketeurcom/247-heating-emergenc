import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Shield, Users, Clock, Certificate, CheckCircle, Phone } from '@phosphor-icons/react'
import { CONTACT_INFO } from '@/lib/constants'

export function AboutPage() {
  return (
    <div>
      <div className="bg-gradient-to-br from-primary via-primary to-secondary text-primary-foreground py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-accent text-accent-foreground text-base px-4 py-1.5">
              About 247 Heating
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Your Trusted Heating Experts
            </h1>
            <p className="text-xl text-primary-foreground/90 leading-relaxed">
              With over 15 years of experience in the heating industry, we've built our reputation on 
              delivering exceptional service, quality workmanship, and customer satisfaction across the UK.
            </p>
          </div>
        </div>
      </div>

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Professional Heating Services Since 2009
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  247 Heating was established with a simple mission: to provide reliable, professional heating 
                  services that homeowners and businesses can depend on, day or night. What started as a small 
                  local operation has grown into a nationwide network of skilled engineers, all committed to 
                  delivering the highest standards of service.
                </p>
                <p>
                  Every member of our team is Gas Safe registered and undergoes continuous training to stay 
                  current with the latest heating technologies and safety regulations. We believe in doing the 
                  job right the first time, which is why we offer a comprehensive 12-month guarantee on all 
                  our work.
                </p>
                <p>
                  Whether you're facing a heating emergency in the middle of winter or planning a new boiler 
                  installation, our experienced engineers are here to help. We pride ourselves on our rapid 
                  response times, transparent pricing, and commitment to customer satisfaction.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="relative overflow-hidden rounded-lg shadow-xl h-64 bg-gradient-to-br from-blue-600/30 via-blue-500/20 to-cyan-500/10">
                <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="about-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                      <circle cx="30" cy="30" r="2.5" fill="currentColor" className="text-blue-700" opacity="0.4" />
                      <circle cx="10" cy="50" r="1.5" fill="currentColor" className="text-blue-600" opacity="0.3" />
                      <circle cx="50" cy="10" r="1.5" fill="currentColor" className="text-cyan-600" opacity="0.3" />
                      <path d="M 20 20 L 40 40" stroke="currentColor" strokeWidth="0.5" opacity="0.2" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#about-pattern)" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Shield size={120} weight="duotone" className="text-blue-600/40" />
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-background/90 backdrop-blur-sm rounded-lg p-4 text-center">
                    <p className="text-sm font-semibold text-foreground">Professional heating engineer</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: <Shield size={32} weight="duotone" />, label: 'Gas Safe Registered', value: '100%' },
                  { icon: <Users size={32} weight="duotone" />, label: 'Qualified Engineers', value: '150+' },
                  { icon: <Clock size={32} weight="duotone" />, label: 'Years Experience', value: '15+' },
                  { icon: <Certificate size={32} weight="duotone" />, label: 'Customer Rating', value: '4.9/5' }
                ].map((stat, index) => (
                  <Card key={index} className="text-center border-t-4 border-t-accent">
                    <CardContent className="pt-8 pb-6">
                      <div className="text-accent mb-3">{stat.icon}</div>
                      <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do and shape how we serve our customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Shield size={40} weight="duotone" />,
                title: 'Safety First',
                description: 'Gas safety is paramount. All our work meets and exceeds industry standards, with comprehensive safety checks on every job.'
              },
              {
                icon: <CheckCircle size={40} weight="duotone" />,
                title: 'Quality Assured',
                description: 'We use only high-quality parts and materials, and every installation or repair is backed by our 12-month guarantee.'
              },
              {
                icon: <Users size={40} weight="duotone" />,
                title: 'Customer Focused',
                description: 'Your comfort and satisfaction are our priorities. We listen to your needs and provide honest, expert advice.'
              }
            ].map((value, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center text-accent mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose 247 Heating?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              'All engineers Gas Safe registered and fully qualified',
              '24/7 emergency service available nationwide',
              'No call-out charges for standard appointments',
              'Transparent pricing with free, no-obligation quotes',
              'Rapid response times for emergency callouts',
              '12-month guarantee on all work completed',
              'High-quality parts and materials used throughout',
              'Extensive experience with all boiler makes and models',
              'Friendly, professional service you can trust',
              'Competitive rates without compromising quality'
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle size={24} weight="fill" className="text-accent flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Experience the 247 Heating Difference
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90">
            Join thousands of satisfied customers who trust us with their heating needs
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
