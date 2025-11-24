import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Wrench, Flame, CheckCircle, Lightning, Gauge, Drop, Phone } from '@phosphor-icons/react'
import type { Service } from '@/lib/types'
import { CONTACT_INFO } from '@/lib/constants'

interface ServiceCardProps {
  service: Service
  onContactClick: () => void
}

export function ServiceCard({ service, onContactClick }: ServiceCardProps) {
  const getIcon = () => {
    switch (service.icon) {
      case 'wrench':
        return <Wrench size={48} weight="duotone" />
      case 'flame':
        return <Flame size={48} weight="duotone" />
      case 'check-circle':
        return <CheckCircle size={48} weight="duotone" />
      case 'lightning':
        return <Lightning size={48} weight="duotone" />
      case 'gauge':
        return <Gauge size={48} weight="duotone" />
      case 'drop':
        return <Drop size={48} weight="duotone" />
      default:
        return <Wrench size={48} weight="duotone" />
    }
  }

  const getCategoryBadge = () => {
    const colors = {
      boiler: 'bg-blue-50 text-blue-700 border-blue-200',
      heating: 'bg-orange-50 text-orange-700 border-orange-200',
      plumbing: 'bg-cyan-50 text-cyan-700 border-cyan-200',
      emergency: 'bg-red-50 text-red-700 border-red-200'
    }
    
    return (
      <Badge className={`${colors[service.category]} border font-medium`}>
        {service.category.charAt(0).toUpperCase() + service.category.slice(1)}
      </Badge>
    )
  }

  const getCategoryGradient = () => {
    switch (service.category) {
      case 'boiler':
        return 'from-blue-500/10 via-blue-400/5 to-transparent'
      case 'heating':
        return 'from-orange-500/10 via-orange-400/5 to-transparent'
      case 'plumbing':
        return 'from-cyan-500/10 via-cyan-400/5 to-transparent'
      case 'emergency':
        return 'from-red-500/10 via-red-400/5 to-transparent'
      default:
        return 'from-accent/10 via-accent/5 to-transparent'
    }
  }

  return (
    <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-t-transparent hover:border-t-accent h-full flex flex-col relative overflow-hidden bg-gradient-to-br from-card to-card/50">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/0 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className={`relative h-40 overflow-hidden bg-gradient-to-br ${getCategoryGradient()}`}>
        <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id={`pattern-${service.id}`} x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="2" fill="currentColor" className="text-accent" opacity="0.4" />
              <circle cx="15" cy="45" r="1.5" fill="currentColor" className="text-accent" opacity="0.3" />
              <circle cx="45" cy="15" r="1.5" fill="currentColor" className="text-accent" opacity="0.3" />
              <circle cx="0" cy="0" r="1" fill="currentColor" className="text-accent" opacity="0.2" />
              <circle cx="60" cy="60" r="1" fill="currentColor" className="text-accent" opacity="0.2" />
              <line x1="30" y1="30" x2="15" y2="45" stroke="currentColor" className="text-accent" strokeWidth="0.5" opacity="0.15" />
              <line x1="30" y1="30" x2="45" y2="15" stroke="currentColor" className="text-accent" strokeWidth="0.5" opacity="0.15" />
            </pattern>
            <linearGradient id={`gradient-${service.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="currentColor" className="text-accent" stopOpacity="0.1" />
              <stop offset="100%" stopColor="currentColor" className="text-accent" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill={`url(#pattern-${service.id})`} />
          <rect width="100%" height="100%" fill={`url(#gradient-${service.id})`} />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" />
        <div className="absolute top-4 right-4">
          {getCategoryBadge()}
        </div>
        <div className="absolute bottom-4 left-6 w-24 h-24 bg-gradient-to-br from-accent/40 to-accent/20 rounded-2xl flex items-center justify-center text-accent group-hover:from-accent group-hover:to-accent/90 group-hover:text-accent-foreground transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 shadow-xl">
          <div className="scale-100 group-hover:scale-110 transition-transform duration-300">
            {getIcon()}
          </div>
        </div>
      </div>
      
      <CardHeader className="relative z-10 pt-8">
        <div className="flex items-start justify-between mb-4">
        </div>
        <CardTitle className="text-2xl font-bold text-foreground group-hover:text-accent transition-colors">
          {service.title}
        </CardTitle>
        <CardDescription className="text-base leading-relaxed text-muted-foreground mt-2">
          {service.description}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="flex-1 relative z-10">
        <div className="bg-muted/30 rounded-lg p-4 backdrop-blur-sm">
          <ul className="space-y-3">
            {service.features.map((feature, index) => (
              <li key={index} className="flex items-start gap-3 text-sm text-foreground group/item">
                <CheckCircle size={18} weight="fill" className="text-accent flex-shrink-0 mt-0.5 group-hover/item:scale-110 transition-transform" />
                <span className="leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
      
      <CardFooter className="relative z-10">
        <a href={`tel:${CONTACT_INFO.phone}`} className="w-full">
          <Button 
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-base py-6 shadow-md hover:shadow-lg transition-all duration-300 group-hover:scale-105"
          >
            <Phone size={20} weight="fill" className="mr-2" />
            Get This Service
          </Button>
        </a>
      </CardFooter>
    </Card>
  )
}
