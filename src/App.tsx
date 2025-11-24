import { useState, useEffect } from 'react'
import { Toaster } from '@/components/ui/sonner'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { MobileContactBar } from '@/components/MobileContactBar'
import { ContactDialog } from '@/components/ContactDialog'
import { CookieConsent } from '@/components/CookieConsent'
import { HomePage } from '@/components/pages/HomePage'
import { ServicesPage } from '@/components/pages/ServicesPage'
import { CoveragePage } from '@/components/pages/CoveragePage'
import { AboutPage } from '@/components/pages/AboutPage'
import { ContactPage } from '@/components/pages/ContactPage'
import { CityPage } from '@/components/pages/CityPage'
import { PrivacyPolicyPage } from '@/components/pages/PrivacyPolicyPage'
import { TermsOfServicePage } from '@/components/pages/TermsOfServicePage'
import { CookiePolicyPage } from '@/components/pages/CookiePolicyPage'
import { useKV } from '@github/spark/hooks'

function App() {
  const [currentPage, setCurrentPage] = useKV('current-page', 'home')
  const [userPostcode, setUserPostcode] = useKV<string | null>('user-postcode', null)
  const [contactDialogOpen, setContactDialogOpen] = useState(false)
  const [selectedService, setSelectedService] = useState<string | undefined>()

  const page = currentPage || 'home'

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [page])

  const handlePostcodeSubmit = (postcode: string) => {
    setUserPostcode(postcode)
    setCurrentPage('services')
  }

  const handleNavigate = (page: string) => {
    setCurrentPage(page)
  }

  const handleContactClick = (service?: string) => {
    setSelectedService(service)
    setContactDialogOpen(true)
  }

  const renderPage = () => {
    if (page.startsWith('emergency-boiler-repair-')) {
      const citySlug = page.replace('emergency-boiler-repair-', '')
      return <CityPage citySlug={citySlug} />
    }

    switch (page) {
      case 'home':
        return (
          <HomePage 
            onPostcodeSubmit={handlePostcodeSubmit}
            onContactClick={() => handleContactClick()}
          />
        )
      case 'services':
        return (
          <ServicesPage 
            postcode={userPostcode || undefined}
            onContactClick={() => handleContactClick()}
          />
        )
      case 'coverage':
        return <CoveragePage onNavigate={handleNavigate} />
      case 'about':
        return <AboutPage />
      case 'contact':
        return <ContactPage onRequestQuote={() => handleContactClick()} />
      case 'privacy-policy':
        return <PrivacyPolicyPage />
      case 'terms-of-service':
        return <TermsOfServicePage />
      case 'cookie-policy':
        return <CookiePolicyPage />
      default:
        return (
          <HomePage 
            onPostcodeSubmit={handlePostcodeSubmit}
            onContactClick={() => handleContactClick()}
          />
        )
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation currentPage={page} onNavigate={handleNavigate} />
      
      <main className="flex-1 pb-20 md:pb-0">
        {renderPage()}
      </main>

      <Footer onNavigate={handleNavigate} />
      
      <MobileContactBar />

      <ContactDialog 
        open={contactDialogOpen}
        onOpenChange={setContactDialogOpen}
        selectedService={selectedService || ''}
        defaultPostcode={userPostcode || ''}
      />

      <CookieConsent />

      <Toaster position="top-center" />
    </div>
  )
}

export default App