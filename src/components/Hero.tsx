import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Phone, WhatsappLogo, Lightning, CheckCircle, Clock, Certificate } from '@phosphor-icons/react'
import { CONTACT_INFO } from '@/lib/constants'
import { validateUKPostcode, formatPostcode } from '@/lib/postcode-validator'

interface HeroProps {
  onPostcodeSubmit: (postcode: string) => void
}

export function Hero({ onPostcodeSubmit }: HeroProps) {
  const [postcode, setPostcode] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!postcode.trim()) {
      setError('Please enter a postcode')
      return
    }

    if (!validateUKPostcode(postcode)) {
      setError('Please enter a valid UK postcode (e.g., SW1A 1AA)')
      return
    }

    const formatted = formatPostcode(postcode)
    onPostcodeSubmit(formatted)
  }

  const features = [
    { icon: <Lightning size={24} weight="fill" />, text: '24/7 Emergency Service' },
    { icon: <Certificate size={24} weight="fill" />, text: 'Gas Safe Registered' },
    { icon: <Clock size={24} weight="fill" />, text: 'Rapid Response' },
    { icon: <CheckCircle size={24} weight="fill" />, text: 'All Work Guaranteed' }
  ]

  return (
    <div className="relative bg-gradient-to-br from-primary via-primary to-secondary text-primary-foreground overflow-hidden min-h-[600px] md:min-h-[700px]">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnptLTEyIDEyYzMuMzE0IDAgNiAyLjY4NiA2IDZzLTIuNjg2IDYtNiA2LTYtMi42ODYtNi02IDIuNjg2LTYgNi02eiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz48L2c+PC9zdmc+')] opacity-20" />
      <div className="absolute inset-0">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="heating-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="25" cy="25" r="2" fill="rgba(255,255,255,0.05)" />
              <circle cx="75" cy="75" r="2" fill="rgba(255,255,255,0.05)" />
              <path d="M 50 30 Q 50 40 60 50" stroke="rgba(255,255,255,0.03)" strokeWidth="1" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#heating-pattern)" />
        </svg>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-24 lg:py-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            <Badge className="bg-accent text-accent-foreground hover:bg-accent text-base px-4 py-1.5 shadow-lg">
              <Lightning size={16} weight="fill" className="mr-1" />
              24/7 Emergency Service
            </Badge>
            <Badge className="bg-secondary-foreground/10 text-primary-foreground backdrop-blur-sm text-base px-4 py-1.5 shadow-lg">
              <Certificate size={16} weight="fill" className="mr-1" />
              Gas Safe Registered
            </Badge>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight drop-shadow-lg">
            Emergency Heating & Boiler Services Across the UK
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/95 mb-8 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            Fast, reliable heating repairs and installations by fully qualified Gas Safe engineers. 
            Available 24/7 for emergencies. No call-out charge.
          </p>

          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto mb-10">
            <div className="flex flex-col sm:flex-row gap-3 bg-background/95 backdrop-blur-sm p-3 rounded-lg shadow-2xl">
              <Input
                type="text"
                placeholder="Enter your postcode (e.g., SW1A 1AA)"
                value={postcode}
                onChange={(e) => {
                  setPostcode(e.target.value.toUpperCase())
                  setError('')
                }}
                className="flex-1 h-14 text-base bg-background border-border"
                id="postcode-input"
              />
              <Button 
                type="submit"
                size="lg" 
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold h-14 px-8 whitespace-nowrap shadow-lg hover:shadow-xl transition-all"
              >
                Check Coverage
              </Button>
            </div>
            {error && (
              <p className="text-accent text-sm mt-2 font-medium bg-background/90 backdrop-blur-sm inline-block px-4 py-2 rounded-md shadow-lg">
                {error}
              </p>
            )}
          </form>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              onClick={() => window.location.href = `tel:${CONTACT_INFO.phone}`}
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-base px-8 w-full sm:w-auto shadow-xl hover:shadow-2xl transition-all hover:scale-105"
            >
              <Phone size={24} weight="bold" className="mr-2" />
              Call Now: 07428 693250
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={() => window.open(`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hello, I need help with my heating system`, '_blank', 'noopener,noreferrer')}
              className="bg-background/10 hover:bg-background/20 border-primary-foreground/30 text-primary-foreground font-semibold text-base px-8 w-full sm:w-auto backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all hover:scale-105"
            >
              <WhatsappLogo size={24} weight="fill" className="mr-2" />
              WhatsApp Us
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col items-center gap-2 text-primary-foreground/95 backdrop-blur-sm bg-primary-foreground/5 rounded-lg p-4 hover:bg-primary-foreground/10 transition-all">
                <div className="text-accent drop-shadow-md">
                  {feature.icon}
                </div>
                <p className="text-sm font-medium text-center drop-shadow-sm">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
