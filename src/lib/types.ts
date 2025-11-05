export interface Service {
  id: string
  title: string
  description: string
  icon: string
  features: string[]
  category: 'boiler' | 'heating' | 'plumbing' | 'emergency'
  image?: string
}

export interface ContactInfo {
  phone: string
  email: string
  whatsapp: string
}

export interface PostcodeCheckResult {
  postcode: string
  isValid: boolean
  area?: string
}

export interface QuoteRequest {
  name: string
  email: string
  phone: string
  postcode: string
  serviceType: string
  message: string
}
