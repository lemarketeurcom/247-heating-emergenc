import { PageSEO } from '@/components/PageSEO'

export function PrivacyPolicyPage() {
  return (
    <>
      <PageSEO 
        title="Privacy Policy - 247 Heating"
        description="Learn how 247 Heating collects, uses, and protects your personal information. We're committed to keeping your data safe and secure."
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Privacy Policy
        </h1>
        
        <p className="text-muted-foreground mb-8">
          Last updated: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
        </p>

        <div className="prose prose-lg max-w-none space-y-8 text-foreground">
          <section>
            <h2 className="text-2xl font-semibold mb-4">Who We Are</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              We're 247 Heating, a heating and boiler repair company based in the United Kingdom. 
              When you reach out to us for emergency repairs or scheduled maintenance, we need certain 
              details from you to provide our service properly. This policy explains what information 
              we collect, why we need it, and what we do with it.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              Our registered address is available upon request, and you can contact us anytime at 
              contact@247heating.co.uk or by calling +44 7428 693250.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Information We Collect</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              When you book a heating engineer or request a quote, we'll ask for your name, address, 
              phone number, and email. We need your address to send an engineer to the right location, 
              your phone number to confirm appointments or let you know when we're arriving, and your 
              email for sending quotes and invoices.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              If you fill out our online forms, we collect whatever information you choose to share 
              with us - typically details about your boiler problem, your preferred contact times, 
              or any specific access requirements for your property.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              Like most websites, ours uses cookies to remember your preferences and make your 
              experience smoother. You'll see a notice about this when you first visit, and you 
              can manage these settings anytime through your browser.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">How We Use Your Information</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              Everything we collect serves a practical purpose. Your contact details let us schedule 
              appointments, send confirmations, and keep you updated about your service. We'll use 
              your email to send quotes, receipts, and occasionally helpful information about 
              maintaining your heating system.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              We keep records of the work we've done at your property - what type of boiler you have, 
              when it was last serviced, any parts we've replaced. This helps us provide better 
              service next time and means we already know your system's history if you call us again.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              If you've agreed to it, we might occasionally send you seasonal reminders about boiler 
              servicing or special offers. You can opt out of these anytime by clicking the 
              unsubscribe link in any email or just letting us know.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Sharing Your Information</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              We don't sell your information to anyone - that's not what we're about. However, 
              there are a few situations where we need to share certain details to provide our service.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              Our Gas Safe registered engineers need your name, address, and phone number to carry 
              out the work you've booked. Our payment processor sees your billing information when 
              you pay for services. Our appointment scheduling system stores your contact details 
              and booking preferences.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              If the law requires it - perhaps as part of a safety investigation or legal proceedings - 
              we may need to share information with authorities. We'd only do this when legally 
              obligated to.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Keeping Your Data Safe</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              We take reasonable precautions to protect your information. Our website uses encryption, 
              our systems are password-protected, and we limit who in our company can access customer 
              data. Only people who genuinely need the information to do their job can see it.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              That said, no system is completely foolproof. While we do our best to keep your 
              information secure, we can't guarantee absolute security. If we ever experience a 
              data breach that affects your information, we'll let you know promptly.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">How Long We Keep Your Data</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              We keep your information for as long as we need it to provide our services and meet 
              our legal obligations. If you're a regular customer, we'll keep your records active. 
              For completed one-off jobs, we typically retain information for up to seven years for 
              accounting and warranty purposes.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              Gas Safe regulations require us to keep records of certain work for specific periods. 
              We also need to maintain financial records for tax purposes. Once we no longer need 
              your information for any legitimate reason, we'll either delete it or anonymize it.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Your Rights</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              You have several rights when it comes to your personal information. You can ask us 
              what data we hold about you, and we'll provide a copy free of charge. If anything's 
              incorrect, let us know and we'll fix it.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              You can ask us to delete your information, though we might need to keep certain records 
              for legal or safety reasons. You can object to marketing emails anytime - just click 
              unsubscribe or tell us directly.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              If you've given us consent to use your data in a particular way, you can withdraw that 
              consent whenever you like. This won't affect anything we've already done with your 
              permission, but we'll stop from that point onwards.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Cookies and Website Usage</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              Our website uses cookies - small text files stored on your device that help the site 
              work properly and remember your preferences. Some are essential for basic functions 
              like remembering items you've added to forms or keeping you logged in.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              We also use analytics cookies to understand how people use our website - which pages 
              are most popular, where visitors are coming from, that sort of thing. This helps us 
              improve the site and make it more useful.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              You control whether to accept cookies through your browser settings. Blocking all 
              cookies might affect how well the website works for you, but you're free to choose.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Third-Party Links</h2>
            <p className="text-foreground/90 leading-relaxed">
              Our website might include links to other websites - perhaps manufacturer information 
              for boiler brands or industry resources. Once you click through to another site, 
              this privacy policy no longer applies. We'd recommend checking their privacy policies 
              to understand how they handle your information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Changes to This Policy</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              We review and update this privacy policy from time to time to reflect changes in our 
              practices or legal requirements. When we make significant changes, we'll update the 
              date at the top of this page.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              For major changes that affect your rights, we might email customers directly to let 
              them know. It's worth checking back here occasionally to stay informed about how 
              we're protecting your information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Questions and Concerns</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              If anything in this policy is unclear, or if you have questions about how we handle 
              your information, please get in touch. Email us at contact@247heating.co.uk or call 
              +44 7428 693250. We're happy to explain our practices in more detail.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              If you're not satisfied with our response to a privacy concern, you have the right 
              to lodge a complaint with the Information Commissioner's Office (ICO), the UK's 
              data protection regulator. You can find them at ico.org.uk.
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
