import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Wrench, Flame, CheckCircle, Lightning } from '@phosphor-icons/react'
import type { Service } from '@/lib/types'

interface ServiceCardProps {
  service: Service
  onContactClick: () => void
}

export function ServiceCard({ service, onContactClick }: ServiceCardProps) {
  const getIcon = () => {
    switch (service.icon) {
      case 'wrench':
        return <Wrench size={32} weight="duotone" />
      case 'flame':
        return <Flame size={32} weight="duotone" />
      case 'check-circle':
        return <CheckCircle size={32} weight="duotone" />
      case 'lightning':
        return <Lightning size={32} weight="duotone" />
      default:
        return <Wrench size={32} weight="duotone" />
    }
  }

  const getCategoryBadge = () => {
    const colors = {
      boiler: 'bg-primary/10 text-primary',
      heating: 'bg-accent/10 text-accent-foreground',
      plumbing: 'bg-secondary/10 text-secondary-foreground',
      emergency: 'bg-destructive/10 text-destructive'
    }
    
    return (
      <Badge className={colors[service.category]}>
        {service.category.charAt(0).toUpperCase() + service.category.slice(1)}
      </Badge>
    )
  }

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-t-4 border-t-transparent hover:border-t-accent h-full flex flex-col">
      <CardHeader>
        <div className="flex items-start justify-between mb-3">
          <div className="w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300">
            {getIcon()}
          </div>
          {getCategoryBadge()}
        </div>
        <CardTitle className="text-xl font-semibold text-foreground group-hover:text-accent transition-colors">
          {service.title}
        </CardTitle>
        <CardDescription className="text-base leading-relaxed">
          {service.description}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="flex-1">
        <ul className="space-y-2">
          {service.features.map((feature, index) => (
            <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle size={16} weight="fill" className="text-accent flex-shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      
      <CardFooter>
        <Button 
          onClick={onContactClick}
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
        >
          Get This Service
        </Button>
      </CardFooter>
    </Card>
  )
}
