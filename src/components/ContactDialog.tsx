import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Phone, WhatsappLogo } from '@phosphor-icons/react'
import { CONTACT_INFO } from '@/lib/constants'
import { validateUKPostcode } from '@/lib/postcode-validator'
import { toast } from 'sonner'

interface ContactDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  selectedService?: string
  defaultPostcode?: string
}

export function ContactDialog({ open, onOpenChange, selectedService, defaultPostcode }: ContactDialogProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    postcode: defaultPostcode || '',
    serviceType: selectedService || '',
    message: ''
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format'
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required'
    if (!formData.postcode.trim()) newErrors.postcode = 'Postcode is required'
    else if (!validateUKPostcode(formData.postcode)) newErrors.postcode = 'Invalid UK postcode'
    if (!formData.serviceType) newErrors.serviceType = 'Please select a service'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      toast.error('Please fix the errors in the form')
      return
    }

    toast.success('Request received! We\'ll contact you shortly.')
    onOpenChange(false)
    setFormData({
      name: '',
      email: '',
      phone: '',
      postcode: defaultPostcode || '',
      serviceType: selectedService || '',
      message: ''
    })
    setErrors({})
  }

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Request a Service</DialogTitle>
          <DialogDescription>
            Fill in your details and we'll get back to you as soon as possible
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div>
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className={errors.name ? 'border-destructive' : ''}
            />
            {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
          </div>

          <div>
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className={errors.email ? 'border-destructive' : ''}
            />
            {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
          </div>

          <div>
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              className={errors.phone ? 'border-destructive' : ''}
            />
            {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone}</p>}
          </div>

          <div>
            <Label htmlFor="postcode">Postcode *</Label>
            <Input
              id="postcode"
              value={formData.postcode}
              onChange={(e) => handleChange('postcode', e.target.value.toUpperCase())}
              placeholder="e.g., SW1A 1AA"
              className={errors.postcode ? 'border-destructive' : ''}
            />
            {errors.postcode && <p className="text-xs text-destructive mt-1">{errors.postcode}</p>}
          </div>

          <div>
            <Label htmlFor="serviceType">Service Required *</Label>
            <Select value={formData.serviceType} onValueChange={(value) => handleChange('serviceType', value)}>
              <SelectTrigger className={errors.serviceType ? 'border-destructive' : ''}>
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="boiler-repair">Boiler Repair</SelectItem>
                <SelectItem value="boiler-installation">Boiler Installation</SelectItem>
                <SelectItem value="boiler-service">Boiler Service</SelectItem>
                <SelectItem value="emergency-heating">Emergency Heating</SelectItem>
                <SelectItem value="central-heating">Central Heating Installation</SelectItem>
                <SelectItem value="power-flush">Power Flushing</SelectItem>
                <SelectItem value="radiator-repair">Radiator Repair</SelectItem>
                <SelectItem value="plumbing-emergency">Emergency Plumbing</SelectItem>
                <SelectItem value="gas-safety">Gas Safety Certificate</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
            {errors.serviceType && <p className="text-xs text-destructive mt-1">{errors.serviceType}</p>}
          </div>

          <div>
            <Label htmlFor="message">Additional Details</Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => handleChange('message', e.target.value)}
              placeholder="Please describe your heating issue or requirements..."
              rows={4}
            />
          </div>

          <div className="flex flex-col gap-3 pt-4">
            <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
              Submit Request
            </Button>
            
            <div className="text-center text-sm text-muted-foreground">or contact us directly</div>
            
            <div className="grid grid-cols-2 gap-3">
              <a href={`tel:${CONTACT_INFO.phone}`}>
                <Button type="button" variant="outline" className="w-full">
                  <Phone size={18} weight="bold" className="mr-2" />
                  Call Now
                </Button>
              </a>
              <a href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hello, I need help with my heating system`} target="_blank" rel="noopener noreferrer">
                <Button type="button" variant="outline" className="w-full">
                  <WhatsappLogo size={18} weight="fill" className="mr-2" />
                  WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
