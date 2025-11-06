import type { Service, ContactInfo } from './types'

export const CONTACT_INFO: ContactInfo = {
  phone: '07428693250',
  email: 'contact@247heating.co.uk',
  whatsapp: '447428693250'
}

export const SERVICES: Service[] = [
  {
    id: 'boiler-repair',
    title: 'Boiler Repair',
    description: 'Fast and reliable boiler repair services by Gas Safe registered engineers. We diagnose and fix all boiler issues, from minor faults to major breakdowns.',
    icon: 'wrench',
    features: ['Gas Safe Registered', 'Same Day Service', 'All Makes & Models', '12 Month Guarantee'],
    category: 'boiler',
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&h=600&fit=crop&q=85'
  },
  {
    id: 'boiler-installation',
    title: 'Boiler Installation',
    description: 'Professional boiler installation with expert advice on the most efficient system for your home. We handle everything from removal to commissioning.',
    icon: 'flame',
    features: ['Free Survey', 'Energy Efficient Models', 'Full Certification', 'Finance Available'],
    category: 'boiler',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&h=600&fit=crop&q=85'
  },
  {
    id: 'boiler-service',
    title: 'Boiler Service',
    description: 'Annual boiler servicing to keep your heating system running efficiently and safely. Essential for warranty and insurance requirements.',
    icon: 'check-circle',
    features: ['Gas Safety Certificate', 'Efficiency Check', 'Parts Inspection', 'Service Report'],
    category: 'boiler',
    image: 'https://images.unsplash.com/photo-1607400201889-565b1ee75f8e?w=800&h=600&fit=crop&q=85'
  },
  {
    id: 'emergency-heating',
    title: 'Emergency Heating',
    description: '24/7 emergency heating repair service available throughout the UK. No heating? No hot water? We respond rapidly to get your system working again.',
    icon: 'lightning',
    features: ['24/7 Availability', 'Rapid Response', 'No Call Out Charge', 'Same Day Repairs'],
    category: 'emergency',
    image: 'https://images.unsplash.com/photo-1635863138275-d9b33299680b?w=800&h=600&fit=crop&q=85'
  },
  {
    id: 'central-heating',
    title: 'Central Heating Installation',
    description: 'Complete central heating system design and installation. From radiators to underfloor heating, we create comfortable, efficient heating solutions.',
    icon: 'flame',
    features: ['Bespoke Design', 'Energy Efficient', 'Smart Controls', 'Full Installation'],
    category: 'heating',
    image: 'https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=800&h=600&fit=crop&q=85'
  },
  {
    id: 'power-flush',
    title: 'Power Flushing',
    description: 'Professional power flushing service to remove sludge and debris from your heating system, improving efficiency and extending boiler life.',
    icon: 'wrench',
    features: ['Improved Efficiency', 'Extends System Life', 'Chemical Cleaning', 'Filter Installation'],
    category: 'heating',
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&h=600&fit=crop&q=85'
  },
  {
    id: 'radiator-repair',
    title: 'Radiator Repair & Replacement',
    description: 'Radiator repairs, replacements, and upgrades. We fix leaks, cold spots, and install new radiators to ensure even heating throughout your property.',
    icon: 'wrench',
    features: ['All Radiator Types', 'Quick Installation', 'Leak Repairs', 'Thermostatic Valves'],
    category: 'heating',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&q=85'
  },
  {
    id: 'plumbing-emergency',
    title: 'Emergency Plumbing',
    description: 'Round-the-clock emergency plumbing services for leaks, burst pipes, and drainage issues. Fast response to minimize water damage.',
    icon: 'lightning',
    features: ['24/7 Service', 'Leak Detection', 'Burst Pipes', 'Fast Response'],
    category: 'emergency',
    image: 'https://images.unsplash.com/photo-1590402494682-cd3fb53b1f70?w=800&h=600&fit=crop&q=85'
  },
  {
    id: 'bathroom-plumbing',
    title: 'Bathroom Plumbing',
    description: 'Complete bathroom plumbing installation and repairs. From showers and taps to full bathroom renovations with quality fixtures.',
    icon: 'wrench',
    features: ['Full Installations', 'Quality Fixtures', 'Leak Repairs', 'Shower Installation'],
    category: 'plumbing',
    image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800&h=600&fit=crop&q=85'
  },
  {
    id: 'gas-safety',
    title: 'Gas Safety Certificates',
    description: 'Landlord gas safety certificates and homeowner gas safety checks. Comprehensive inspection by qualified Gas Safe engineers.',
    icon: 'check-circle',
    features: ['Legal Compliance', 'Gas Safe Registered', 'Full Inspection', 'Same Day Certificates'],
    category: 'boiler',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop&q=85'
  },
  {
    id: 'smart-heating',
    title: 'Smart Heating Controls',
    description: 'Installation of smart thermostats and heating controls for maximum comfort and energy savings. Control your heating from anywhere.',
    icon: 'flame',
    features: ['App Control', 'Energy Savings', 'Voice Assistant Compatible', 'Zone Control'],
    category: 'heating',
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=800&h=600&fit=crop&q=85'
  },
  {
    id: 'commercial-heating',
    title: 'Commercial Heating Services',
    description: 'Comprehensive heating solutions for commercial properties. Maintenance contracts, emergency repairs, and system installations.',
    icon: 'flame',
    features: ['Maintenance Contracts', 'Priority Response', 'Minimal Disruption', 'All Property Types'],
    category: 'heating',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop&q=85'
  }
]

export const COVERAGE_AREAS = [
  'London', 'Manchester', 'Birmingham', 'Leeds', 'Liverpool',
  'Sheffield', 'Bristol', 'Newcastle', 'Nottingham', 'Leicester',
  'Coventry', 'Bradford', 'Cardiff', 'Belfast', 'Edinburgh',
  'Glasgow', 'Southampton', 'Portsmouth', 'Reading', 'Oxford'
]

export const FAQ_ITEMS = [
  {
    question: 'Do you offer 24/7 emergency heating services?',
    answer: 'Yes, we provide round-the-clock emergency heating and boiler repair services throughout the UK. Our Gas Safe registered engineers are available 24/7 to respond to heating emergencies, ensuring you never have to suffer without heating or hot water.'
  },
  {
    question: 'Are your engineers Gas Safe registered?',
    answer: 'Absolutely. All our heating engineers are fully Gas Safe registered, which is a legal requirement for anyone working on gas appliances in the UK. We can provide our Gas Safe registration number upon request and all work comes with the appropriate certification.'
  },
  {
    question: 'How quickly can you respond to an emergency?',
    answer: 'We aim to reach most emergency callouts within 60-90 minutes, depending on your location and our engineer availability. For urgent situations like gas leaks or complete heating failure, we prioritize these calls and dispatch our nearest available engineer immediately.'
  },
  {
    question: 'Do you charge a call-out fee?',
    answer: 'We do not charge a call-out fee for most standard appointments. For emergency out-of-hours services, a small call-out charge may apply, but this will be clearly communicated when you book. All repair costs and parts are quoted before work begins.'
  },
  {
    question: 'What areas do you cover?',
    answer: 'We provide heating services across the entire UK, including England, Scotland, Wales, and Northern Ireland. Our network of qualified engineers ensures we can reach you wherever you are located. Enter your postcode on our website to confirm coverage in your area.'
  },
  {
    question: 'Do you offer payment plans for boiler installations?',
    answer: 'Yes, we offer flexible finance options for boiler installations and replacements. This allows you to spread the cost over manageable monthly payments. Contact us for more details about our finance packages and eligibility criteria.'
  }
]
