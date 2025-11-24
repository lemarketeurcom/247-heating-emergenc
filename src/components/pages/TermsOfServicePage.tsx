import { PageSEO } from '@/components/PageSEO'

export function TermsOfServicePage() {
  return (
    <>
      <PageSEO 
        title="Terms of Service - 247 Heating"
        description="Read the terms and conditions for using 247 Heating services. Understand your rights and responsibilities when booking heating and boiler services."
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Terms of Service
        </h1>
        
        <p className="text-muted-foreground mb-8">
          Last updated: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
        </p>

        <div className="prose prose-lg max-w-none space-y-8 text-foreground">
          <section>
            <h2 className="text-2xl font-semibold mb-4">About These Terms</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              These terms explain the agreement between you and 247 Heating when you use our services. 
              By booking a heating engineer through our website, over the phone, or in person, you're 
              agreeing to these terms. Please read them carefully before making a booking.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              We've tried to write these terms in plain English that makes sense. If anything's 
              unclear, feel free to ask us before proceeding with a booking. We're here to help, 
              not hide behind legal jargon.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Our Services</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              247 Heating provides emergency and scheduled heating services throughout the United 
              Kingdom. This includes boiler repairs, installations, annual servicing, central 
              heating repairs, and general plumbing work related to heating systems.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              All our engineers are Gas Safe registered, which means they're qualified and legally 
              permitted to work on gas appliances. We carry appropriate insurance for the work we 
              undertake. When you book with us, you're getting legitimate, professional service 
              from qualified tradespeople.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              We operate around the clock for emergency callouts. For non-emergency work, we'll 
              arrange an appointment at a time that suits you. Our aim is to provide prompt, 
              reliable service that gets your heating back on track.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Booking and Appointments</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              You can book our services through the website, by phone, or via email. When you make 
              a booking, we'll confirm the details with you - the date, time, nature of the problem, 
              and estimated cost if applicable.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              For emergency callouts, we aim to reach you within the timeframe discussed when you 
              book. Sometimes traffic, previous jobs running over, or other unforeseen circumstances 
              might delay us. We'll always keep you informed if we're running late.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              For scheduled appointments, we ask that someone over 18 is present at the property 
              to let our engineer in and discuss the work. If nobody's home when we arrive, we 
              might need to reschedule and could charge a missed appointment fee.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              If you need to cancel or reschedule, let us know as soon as possible. We understand 
              things come up. For non-emergency appointments, we appreciate at least 24 hours' 
              notice when possible, though we'll always try to accommodate your needs.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Pricing and Payment</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              We aim to give you a clear idea of costs before starting work. For straightforward 
              jobs, we can often quote a fixed price over the phone. For more complex issues, 
              the engineer will assess the problem on-site and discuss costs with you before 
              proceeding.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              If we discover additional problems once work has started, we'll let you know 
              immediately and explain what needs doing and how much extra it will cost. We won't 
              do extra work without your agreement unless it's essential for safety reasons.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              Payment is due when the work is completed. We accept various payment methods including 
              cash, card, and bank transfer. For larger jobs, we might ask for a deposit upfront, 
              particularly if we're ordering expensive parts specifically for your system.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              All prices quoted include VAT at the current rate. If you're having trouble paying 
              for emergency work, speak to us - we might be able to arrange a payment plan for 
              certain situations.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">The Work We Do</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              We'll carry out work to professional standards, following all relevant regulations 
              and manufacturer guidelines. Our engineers will explain what they're doing and answer 
              any questions you have about your heating system.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              Sometimes we might find that your boiler or heating system is beyond economical repair. 
              We'll always give you honest advice about whether repair or replacement makes more 
              sense. We won't push you towards more expensive options if a simple fix will do the job.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              After completing work, we'll clean up the work area and take away any rubbish or old 
              parts unless you specifically want to keep them. We'll also provide you with a 
              detailed invoice and any relevant certificates for the work done.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              If we install parts, we'll provide you with manufacturer warranties where applicable. 
              Our workmanship also comes with a guarantee - the specific terms depend on the type 
              of work done, and we'll explain these clearly when completing the job.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Your Responsibilities</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              We need you to provide accurate information about the problem and your property when 
              you book. If there are any access issues - locked gates, dogs, low doorways, anything 
              unusual - let us know upfront so we can come prepared.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              Please ensure our engineer can safely access the area where they need to work. This 
              means clearing any obstacles, securing pets, and making sure there's adequate lighting 
              if needed. If the engineer considers the working conditions unsafe, they might need 
              to postpone until conditions improve.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              Once we've completed work, follow any instructions we give you about using or 
              maintaining your system. If we've recommended further work or follow-up servicing, 
              take note of these recommendations - they're for your safety and to keep your heating 
              running efficiently.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Warranties and Guarantees</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              We guarantee our workmanship for a reasonable period after completion - typically 
              12 months for most repairs and installations. If something goes wrong with work 
              we've done during this period, we'll come back and put it right at no extra charge, 
              provided the problem stems from our work and not from misuse or damage.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              Parts we supply come with manufacturer warranties. We'll register these on your 
              behalf where necessary and provide you with the warranty documentation. If a part 
              fails during the warranty period, we'll arrange replacement under the warranty terms.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              Our guarantee doesn't cover issues arising from neglect, misuse, unauthorised 
              alterations, or work done by other people after we've left. It also doesn't cover 
              general wear and tear or routine maintenance requirements.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Limitation of Liability</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              We carry appropriate insurance and take responsibility for our work. If we cause 
              damage to your property while carrying out our services, we'll either fix it or 
              pay for repairs through our insurance.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              However, we can't take responsibility for pre-existing problems with your property 
              that we didn't cause. If your ancient pipework bursts while we're replacing a 
              radiator valve, that's unfortunately not something we caused, though we'll do our 
              best to help sort it out.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              We're not liable for consequential losses beyond the actual value of our services. 
              For instance, if a repair takes longer than expected and you miss a day of work, 
              we can't compensate you for lost earnings, though we'll always try to complete 
              work as quickly as possible.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Emergencies and Safety</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              If you smell gas, don't try to investigate yourself. Turn off the gas at the meter 
              if you can safely do so, open windows, don't use electrical switches, and evacuate 
              the property. Call the National Gas Emergency Service on 0800 111 999 immediately - 
              they provide a free 24/7 emergency response.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              For other heating emergencies like no heating in winter or a boiler leak, you can 
              call us anytime on +44 7428 693250. We'll aim to get someone to you as quickly as 
              possible, prioritising situations where safety is a concern or where vulnerable 
              people are without heating.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              If our engineer identifies a dangerous situation at your property - perhaps a gas 
              leak or carbon monoxide risk - they may need to disconnect your system immediately 
              for safety. Your safety always comes first, even if it means temporary inconvenience.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Complaints and Disputes</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              We aim to get things right first time, but if you're unhappy with any aspect of 
              our service, please let us know straight away. Many concerns can be resolved quickly 
              with a simple conversation.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              If you want to make a formal complaint, contact us at contact@247heating.co.uk or 
              call +44 7428 693250. We'll acknowledge your complaint within 48 hours and aim to 
              resolve it within 14 days. We take all feedback seriously and use it to improve 
              our services.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              If we can't resolve things to your satisfaction, you may have recourse through 
              consumer protection schemes or, for Gas Safe related concerns, through the Gas Safe 
              Register. We're happy to provide any information needed for such processes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Changes to These Terms</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              We might update these terms occasionally to reflect changes in how we work or in 
              legal requirements. When we do, we'll update the date at the top of this page.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              The terms that apply to you are those current at the time you make a booking. If 
              we make significant changes, we'll make reasonable efforts to notify existing 
              customers, perhaps through email or a notice on our website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">General Provisions</h2>
            <p className="text-foreground/90 leading-relaxed mb-4">
              These terms are governed by the laws of England and Wales. If any part of these 
              terms is found to be unenforceable, the rest remains in effect.
            </p>
            <p className="text-foreground/90 leading-relaxed mb-4">
              Our failure to enforce any part of these terms doesn't mean we've waived that right. 
              We can still enforce it later if needed.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              If you have questions about these terms or need clarification on anything, contact 
              us at contact@247heating.co.uk or call +44 7428 693250. We're here to help and 
              want you to feel comfortable with the service you're receiving.
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
