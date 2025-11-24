import { PageSEO } from '@/components/PageSEO'

export function CookiePolicyPage() {
  return (
    <>
      <PageSEO 
        title="Cookie Policy - 247 Heating"
        description="Learn about the cookies we use on 247heating.co.uk, what they do, and how to manage your cookie preferences."
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Cookie Policy
        </h1>
        
        <p className="text-muted-foreground mb-8">
          Last updated: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
        </p>

        <div className="prose prose-lg max-w-none space-y-8 text-foreground">
          <section>
            <h2 className="text-2xl font-semibold mb-4">What Are Cookies?</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              Cookies are tiny text files that websites store on your computer or mobile device 
              when you visit them. They're incredibly common - almost every website uses them in 
              some form. Think of them as the website's way of remembering you and your preferences.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              These files contain small amounts of information - perhaps a unique identifier, your 
              preferences, or items you've looked at. Next time you visit the site, it can read 
              this cookie and remember things about your previous visit.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              Cookies themselves can't harm your computer or carry viruses. They're just simple 
              text files, though they do allow websites to track your activity to some degree, 
              which is why regulations require websites to tell you about them and get your consent.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Why We Use Cookies</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              On our website, cookies serve several practical purposes. They help the site function 
              properly, remember what you've entered in forms so you don't lose information if you 
              navigate away, and keep track of your preferences.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              We also use cookies to understand how people use our website - which pages are most 
              helpful, where visitors come from, whether our website works well on mobile devices. 
              This information helps us improve the site and make it more useful for people looking 
              for heating services.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              Without cookies, you'd need to re-enter information every time you moved between 
              pages, and we couldn't provide features like remembering your postcode for quote 
              calculations. They make your experience smoother and more convenient.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Types of Cookies We Use</h2>
            
            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-3 text-foreground">Strictly Necessary Cookies</h3>
              <p className="text-foreground/90 leading-relaxed mb-3">
                These cookies are essential for the website to work properly. They enable core 
                functions like security, network management, and accessibility. You can't opt 
                out of these ones because without them, the website simply wouldn't function.
              </p>
              <p className="text-foreground/90 leading-relaxed">
                For example, if you're filling out our contact form, a cookie might temporarily 
                store what you've typed so you don't lose everything if you accidentally click 
                away. These cookies typically don't collect information about you that could be 
                used for marketing.
              </p>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-3 text-foreground">Functional Cookies</h3>
              <p className="text-foreground/90 leading-relaxed mb-3">
                These cookies remember choices you make to give you a better, more personalised 
                experience. They might remember your postcode so you don't have to type it again, 
                or your preference for how information is displayed.
              </p>
              <p className="text-foreground/90 leading-relaxed">
                The website will still work if you decline these cookies, but you might need to 
                re-enter information more often or won't see your preferred settings applied.
              </p>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-3 text-foreground">Analytics Cookies</h3>
              <p className="text-foreground/90 leading-relaxed mb-3">
                These cookies collect information about how visitors use our website - which pages 
                they visit most, if they get error messages, how long they spend on the site. We 
                use this data to spot problems and improve the website.
              </p>
              <p className="text-foreground/90 leading-relaxed">
                The information collected is typically anonymous - we see overall patterns rather 
                than tracking individual users. For instance, we might notice that lots of people 
                are visiting our emergency repair page on cold winter evenings, which makes sense.
              </p>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-3 text-foreground">Preference Cookies</h3>
              <p className="text-foreground/90 leading-relaxed mb-3">
                These remember your choices so the website can provide enhanced features tailored 
                to you. They might remember what region you're in so we can show you relevant 
                information about service coverage in your area.
              </p>
              <p className="text-foreground/90 leading-relaxed">
                These cookies help us show you content that's most relevant to your needs. Without 
                them, we'd show everyone the same generic information rather than tailoring it to 
                be more helpful.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">How Long Cookies Last</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              Different cookies last for different periods. Some are session cookies - they 
              disappear as soon as you close your browser. These are often used for essential 
              functions like keeping you logged into a form as you fill it out.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              Others are persistent cookies that stay on your device for a set period - perhaps 
              a few weeks or months. These remember your preferences between visits. When the 
              time's up, they automatically delete themselves.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              We set cookie lifespans based on how long they're reasonably needed. A cookie 
              remembering your postcode might last a few months, assuming you're still in the 
              same property. One tracking a quote request might only last a few days.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Managing Your Cookie Preferences</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              When you first visit our website, you'll see a notice about cookies with options 
              to accept or manage your preferences. You can choose which types of cookies you're 
              happy with and which you'd rather block.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              You can also control cookies through your browser settings. All modern browsers let 
              you see what cookies have been set and delete them if you want. You can also set 
              your browser to reject cookies entirely, though this might affect how websites work.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              Here's how to manage cookies in common browsers:
            </p>
            <ul className="list-disc list-inside space-y-2 text-foreground/90 mb-4 ml-4">
              <li>Chrome: Settings → Privacy and security → Cookies and other site data</li>
              <li>Firefox: Settings → Privacy & Security → Cookies and Site Data</li>
              <li>Safari: Preferences → Privacy → Manage Website Data</li>
              <li>Edge: Settings → Cookies and site permissions → Manage and delete cookies</li>
            </ul>
            <p className="text-foreground/90 leading-relaxed">
              If you block cookies, you can still browse our website and access most information, 
              but some features might not work as smoothly. You might need to re-enter information 
              more frequently, or certain personalised features won't be available.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Third-Party Cookies</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              Sometimes cookies on our website are set by other services we use rather than by 
              us directly. For instance, if we embed a video or use an analytics service, those 
              providers might set their own cookies.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              We only work with reputable third-party services and ensure they handle data 
              responsibly. However, we don't control these third-party cookies directly. If you 
              want to know more about how a particular service uses cookies, you'd need to check 
              their privacy policy.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              You can usually opt out of third-party advertising cookies through services like 
              Your Online Choices (www.youronlinechoices.com), which provides a single place to 
              opt out of cookies from multiple advertising networks.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Cookies and Personal Information</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              Most cookies we use don't collect personal information that identifies you directly. 
              They contain random identifiers or technical information rather than your name or 
              contact details.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              However, some cookies might be linked to information you've provided - for instance, 
              if you've entered your postcode for a quote. This combination is considered personal 
              data and is covered by our Privacy Policy as well as this Cookie Policy.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              We handle all data collected through cookies in accordance with UK data protection 
              law. This means we only collect what we need, keep it secure, and don't share it 
              inappropriately.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Changes to This Policy</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              We review this cookie policy regularly and update it when we change how we use 
              cookies or when regulations change. If we make significant changes, we'll update 
              the date at the top of this page.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              Major changes might also trigger a new cookie consent notice when you visit the 
              site, giving you the chance to review and update your preferences if you wish.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Questions About Cookies</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              If you have questions about how we use cookies, or if you'd like more specific 
              information about the cookies our website uses, please contact us at 
              contact@247heating.co.uk or call +44 7428 693250.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              We're happy to explain things in more detail and help you understand what data 
              is being collected and why. Your privacy matters to us, and we want you to feel 
              comfortable with how our website works.
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
