export interface CityContent {
  name: string
  slug: string
  region: string
  heroTitle: string
  heroDescription: string
  introduction: string
  whyChooseUs: {
    title: string
    points: Array<{
      heading: string
      description: string
    }>
  }
  localKnowledge: string
  servicesIntro: string
  commonIssues: {
    title: string
    issues: Array<{
      problem: string
      solution: string
    }>
  }
  emergencySection: {
    title: string
    description: string
    stats: Array<{
      value: string
      label: string
    }>
  }
  testimonialHighlight: string
  closingStatement: string
}

export const CITY_CONTENT: Record<string, CityContent> = {
  london: {
    name: 'London',
    slug: 'london',
    region: 'Greater London',
    heroTitle: 'Emergency Boiler Repair London - Fast Response Across All Boroughs',
    heroDescription: 'When your boiler breaks down in London, you need help fast. Our Gas Safe registered engineers cover all 32 boroughs, providing rapid emergency repairs 24 hours a day, 7 days a week.',
    introduction: "Living in London means dealing with the unexpected, and a broken boiler shouldn't be one of those headaches. Whether you're in a Victorian terrace in Islington, a high-rise flat in Canary Wharf, or a family home in Wimbledon, we understand the unique challenges London properties face. Our engineers know the capital inside out - from the aging heating systems in period conversions to modern installations in new builds.",
    whyChooseUs: {
      title: 'Why London Residents Trust Us',
      points: [
        {
          heading: 'We Know London Properties',
          description: 'From Georgian townhouses to modern apartments, our engineers have worked on every type of London property. We understand local building regulations and the specific challenges of heating systems in older buildings.'
        },
        {
          heading: 'Fast Response Across All Zones',
          description: "With engineers stationed throughout Greater London, we can reach you quickly whether you're in Zone 1 or Zone 6. No job is too far, and we navigate London traffic efficiently to get to you faster."
        },
        {
          heading: 'Transparent Pricing',
          description: "London living costs enough without surprise bills. We provide clear, upfront quotes before starting any work. No hidden charges, no call-out fees - just honest, fair pricing."
        }
      ]
    },
    localKnowledge: "London's housing stock is incredibly diverse, which means heating issues vary dramatically. We've repaired condensing boilers that struggle with hard Thames Valley water, fixed Victorian cast iron radiators still doing their job after 100 years, and serviced cutting-edge smart heating systems in Shoreditch lofts. This experience means we can diagnose problems quickly and carry the right parts to fix issues on the first visit.",
    servicesIntro: "Our London team handles everything from emergency breakdowns to planned installations. We're particularly experienced with",
    commonIssues: {
      title: 'Common Boiler Problems We Fix in London',
      issues: [
        {
          problem: 'Low Pressure Issues',
          solution: "London's hard water causes limescale buildup, leading to pressure problems. We can diagnose whether it's a simple fix or if your system needs a power flush."
        },
        {
          problem: 'Frozen Condensate Pipes',
          solution: 'Even mild London winters can freeze external pipes on modern boilers. We repair frozen pipes and can relocate or insulate them to prevent future issues.'
        },
        {
          problem: 'Radiators Not Heating',
          solution: 'Common in older London properties with mixed radiator types. We balance your system and clear airlocks to ensure even heating throughout your home.'
        },
        {
          problem: 'Boiler Kettling Noises',
          solution: 'That rumbling kettle sound is usually limescale buildup - a frequent issue with London water. Our power flushing service restores quiet, efficient operation.'
        }
      ]
    },
    emergencySection: {
      title: 'Emergency Boiler Repair When London Needs It Most',
      description: "Boiler breakdowns don't wait for convenient times. That's why our emergency service operates around the clock, every single day of the year. Christmas Day, New Year's Eve, Sunday morning - whenever your boiler fails, we're ready to help.",
      stats: [
        {
          value: '60-90 min',
          label: 'Average London Response Time'
        },
        {
          value: '24/7/365',
          label: 'Always Available'
        },
        {
          value: '100%',
          label: 'Gas Safe Registered'
        }
      ]
    },
    testimonialHighlight: "Last winter, our boiler packed in on Christmas Eve with family visiting. Most companies weren't answering. These guys not only picked up but had an engineer at our Clapham flat within an hour. Fixed it before dinner. Proper lifesavers.",
    closingStatement: "Don't let a broken boiler disrupt your London life. Whether you need an emergency repair right now or want to book a service to prevent future problems, our team is ready to help. We know London, we know boilers, and we know how to get your heating working again quickly."
  },

  manchester: {
    name: 'Manchester',
    slug: 'manchester',
    region: 'Greater Manchester',
    heroTitle: 'Emergency Boiler Repair Manchester - Reliable Service Across Greater Manchester',
    heroDescription: 'Your boiler breakdown solution in Manchester. Our Gas Safe engineers serve all areas of Greater Manchester with fast, professional emergency repairs and installations.',
    introduction: "Manchester homes face tough demands on their heating systems. Between the wet weather and temperature swings, your boiler works hard all year round. We've been keeping Manchester warm for years, working on everything from red brick terraces in Salford to modern apartments in Spinningfields. Our engineers live locally and understand exactly what Manchester properties need.",
    whyChooseUs: {
      title: 'Why Manchester Chooses Us',
      points: [
        {
          heading: 'Local Engineers, Local Knowledge',
          description: "Our team lives and works in Greater Manchester. We know the area, the properties, and the common heating issues that affect homes here. That local knowledge means faster diagnoses and better solutions."
        },
        {
          heading: 'Rapid Response Times',
          description: 'With engineers based throughout Manchester, Salford, Stockport, and surrounding areas, we reach most callouts within an hour. No long waits when you need heating urgently.'
        },
        {
          heading: 'Honest, Fair Pricing',
          description: "We believe in straight talking and fair dealing - proper Manchester values. You'll get a clear quote before we start work, with no surprises on the final bill."
        }
      ]
    },
    localKnowledge: "Greater Manchester's housing varies from Victorian terraces with original features to modern new builds. We've worked on traditional back-to-back houses with tricky plumbing layouts, Georgian properties with listed building considerations, and contemporary apartments with communal heating systems. This breadth of experience means we can handle any boiler issue your Manchester home throws at us.",
    servicesIntro: "Whether you're in the city centre or out in Bury, our Manchester team delivers comprehensive heating services including",
    commonIssues: {
      title: 'Boiler Problems Manchester Homes Face',
      issues: [
        {
          problem: 'Pressure Loss',
          solution: "Manchester's older properties often have small leaks in hidden pipework. We use professional leak detection to find and fix the source, not just top up the pressure temporarily."
        },
        {
          problem: 'Pilot Light Problems',
          solution: 'Older boilers common in Manchester terraces can have temperamental pilot lights. We repair or upgrade to more reliable systems that better suit your home.'
        },
        {
          problem: 'Strange Noises',
          solution: 'Banging, whistling, or gurgling often indicates air in the system or pump issues. We diagnose the exact cause and sort it properly.'
        },
        {
          problem: 'No Hot Water',
          solution: 'Could be a faulty diverter valve or thermostat issue. We carry common parts and often fix this on the first visit.'
        }
      ]
    },
    emergencySection: {
      title: '24/7 Emergency Heating for Manchester',
      description: "When your heating fails in Manchester's unpredictable weather, you need someone reliable. Our emergency service runs day and night, weekends and bank holidays. One phone call and we'll have an engineer heading your way.",
      stats: [
        {
          value: '< 90 min',
          label: 'Average Response Time'
        },
        {
          value: '24/7',
          label: 'Emergency Service'
        },
        {
          value: '100%',
          label: 'Qualified Engineers'
        }
      ]
    },
    testimonialHighlight: "Boiler went out on a Sunday night. Called these lads and they were at our Didsbury house within the hour. Engineer was sound, explained everything, and had us warm again before bedtime. Can't fault them.",
    closingStatement: "Manchester weather doesn't mess about, and neither should your heating service. Whether it's an emergency breakdown or routine maintenance, we're here to keep your home warm and your boiler running smoothly. Local service you can count on."
  },

  birmingham: {
    name: 'Birmingham',
    slug: 'birmingham',
    region: 'West Midlands',
    heroTitle: 'Emergency Boiler Repair Birmingham - Fast, Reliable Heating Engineers',
    heroDescription: 'Birmingham trusted emergency boiler repair service. Gas Safe registered engineers covering all areas of Birmingham and the West Midlands, available 24/7.',
    introduction: "Birmingham's diverse housing - from Victorian terraces in Moseley to modern developments in the Jewellery Quarter - all needs reliable heating. We've been serving Birmingham families and businesses for years, and we understand the particular challenges that come with the city's mix of old and new properties. When your boiler breaks down, you need someone who knows Birmingham and knows boilers.",
    whyChooseUs: {
      title: 'Why Birmingham Trusts Our Service',
      points: [
        {
          heading: 'We Understand Birmingham Properties',
          description: "Birmingham has everything from back-to-back terraces to high-rise apartments. We've worked on them all and know how to handle the unique heating challenges each property type presents."
        },
        {
          heading: 'Quick Coverage Across the City',
          description: "From Sutton Coldfield to Kings Heath, Erdington to Harborne, our engineers cover all Birmingham areas. We aim to reach you within 60-90 minutes of your call."
        },
        {
          heading: 'Straightforward Pricing',
          description: 'We give you a proper quote before starting work. No sneaky extras, no call-out charges for standard hours, just honest pricing for quality work.'
        }
      ]
    },
    localKnowledge: "Years of working across Birmingham means we've seen it all. We know that Victorian properties in Balsall Heath often have complex pipework, that 1960s houses in Castle Vale have specific boiler requirements, and that new builds around Broad Street need different approaches. This knowledge saves time and gets your heating fixed right the first time.",
    servicesIntro: "Our Birmingham team provides complete heating solutions for homes and businesses, including",
    commonIssues: {
      title: 'Common Birmingham Boiler Issues',
      issues: [
        {
          problem: 'Boiler Losing Pressure',
          solution: 'Often caused by small leaks in older Birmingham properties. We locate the leak source and provide lasting fixes, not temporary patches.'
        },
        {
          problem: 'Thermostat Not Working',
          solution: 'Could be wiring issues or a faulty thermostat. We test thoroughly and replace with modern, efficient controls if needed.'
        },
        {
          problem: 'Cold Radiators',
          solution: 'Common in properties with mixed heating systems. We balance your radiators and remove airlocks for even heating throughout.'
        },
        {
          problem: 'Error Codes',
          solution: 'Modern boilers flash confusing codes when something goes wrong. We decode them quickly and fix the underlying problem.'
        }
      ]
    },
    emergencySection: {
      title: 'Round-the-Clock Emergency Service',
      description: "Boiler emergencies don't keep office hours, and neither do we. Our 24/7 service means you're never left in the cold. Whether it's a Tuesday afternoon or Saturday night, we're just a phone call away.",
      stats: [
        {
          value: '1 hour',
          label: 'Typical Response Time'
        },
        {
          value: '365 days',
          label: 'Year-Round Service'
        },
        {
          value: 'Gas Safe',
          label: 'All Engineers'
        }
      ]
    },
    testimonialHighlight: "Our Worcester boiler stopped working in the middle of winter. These guys came out to our Edgbaston home same day, diagnosed the problem straight away, and had the part fitted within hours. Professional service and reasonable price.",
    closingStatement: "Birmingham deserves reliable heating services, and that's exactly what we provide. From emergency repairs to new installations, our team has the skills and local knowledge to keep your Birmingham home warm and comfortable all year round."
  },

  leeds: {
    name: 'Leeds',
    slug: 'leeds',
    region: 'West Yorkshire',
    heroTitle: 'Emergency Boiler Repair Leeds - 24/7 Heating Engineers Across Yorkshire',
    heroDescription: 'Fast emergency boiler repairs in Leeds and surrounding areas. Gas Safe registered engineers providing reliable heating services across West Yorkshire.',
    introduction: "Leeds properties range from stone-built Victorian terraces in Chapel Allerton to sleek apartments in Clarence Dock. Each needs heating that works reliably through Yorkshire's changeable weather. We've been keeping Leeds homes warm for years, working on every type of property the city has. When your boiler breaks down, we bring local knowledge and technical expertise to get you warm again quickly.",
    whyChooseUs: {
      title: 'Why Leeds Residents Choose Us',
      points: [
        {
          heading: 'Yorkshire Know-How',
          description: "We understand Leeds properties inside out. Stone terraces, mill conversions, student housing, family homes - we've fixed heating in every type of building Leeds has to offer."
        },
        {
          heading: 'Fast Local Response',
          description: 'With engineers based across Leeds and West Yorkshire, we reach most areas within an hour. From Headingley to Roundhay, Horsforth to Garforth, we cover it all.'
        },
        {
          heading: 'No-Nonsense Pricing',
          description: "Proper Yorkshire values mean honest pricing. We tell you what needs doing and what it'll cost before we start. No games, no surprises."
        }
      ]
    },
    localKnowledge: "Leeds has unique housing stock. Those beautiful Victorian and Edwardian terraces often have original features that need sensitive handling. Student areas see lots of wear on boilers. Modern developments around the waterfront need different expertise. We've worked on all of them, understanding both the character of older properties and the technology in newer ones.",
    servicesIntro: "From the city centre to the suburbs, our Leeds team provides comprehensive heating services including",
    commonIssues: {
      title: 'Heating Problems Leeds Homes Experience',
      issues: [
        {
          problem: 'Boiler Cutting Out',
          solution: "Common in older systems or when the boiler is overworked. We diagnose whether it's a safety feature responding to a fault or if components need replacing."
        },
        {
          problem: 'Leaking Boiler',
          solution: "Could be a pressure valve, pump seal, or heat exchanger issue. We identify the source and advise on repair or replacement based on your boiler's age and condition."
        },
        {
          problem: 'Uneven Heating',
          solution: 'Some rooms cold while others are hot? Usually a system balancing issue. We adjust radiator valves and check pump settings for even heat distribution.'
        },
        {
          problem: 'High Energy Bills',
          solution: 'An inefficient boiler costs you money. We assess whether a service will help or if upgrading to a modern efficient boiler makes financial sense.'
        }
      ]
    },
    emergencySection: {
      title: 'Emergency Heating Services for Leeds',
      description: "Yorkshire weather can turn quickly, and a working boiler isn't a luxury - it's essential. Our 24-hour emergency service ensures you're never left without heating for long. One call and we'll have someone on the way.",
      stats: [
        {
          value: '60 min',
          label: 'Target Response Time'
        },
        {
          value: 'All Year',
          label: 'Available 24/7'
        },
        {
          value: 'Certified',
          label: 'Gas Safe Engineers'
        }
      ]
    },
    testimonialHighlight: "Called them when our boiler broke on New Year's Day. Engineer arrived within 90 minutes to our house in Meanwood, fixed the problem, and charged a fair price. Saved our holiday. Top service.",
    closingStatement: "Leeds homes need heating they can rely on. Whether you're facing an emergency breakdown or planning a new installation, our team combines Yorkshire reliability with technical expertise to keep your home warm. Don't let boiler problems leave you in the cold - get in touch today."
  },

  liverpool: {
    name: 'Liverpool',
    slug: 'liverpool',
    region: 'Merseyside',
    heroTitle: 'Emergency Boiler Repair Liverpool - Rapid Response Heating Engineers',
    heroDescription: "Liverpool's reliable emergency boiler repair service. Our Gas Safe engineers cover all Merseyside areas with fast response times and quality workmanship.",
    introduction: "From Georgian Quarter townhouses to dockside apartments, Liverpool's varied housing stock keeps us on our toes. We've been serving Liverpool families for years, understanding both the character of older Merseyside properties and the needs of modern developments. When your heating fails, you need engineers who know Liverpool and can get to you fast - that's exactly what we provide.",
    whyChooseUs: {
      title: 'Why Liverpool Trusts Us',
      points: [
        {
          heading: 'Liverpool Experience',
          description: "We know Liverpool properties - Victorian terraces, 1930s semis, modern apartments, and everything between. Years of local work means we understand what your home needs."
        },
        {
          heading: 'Rapid Merseyside Coverage',
          description: 'Engineers stationed across Liverpool and Merseyside mean fast response times. Whether you are in the city centre, Wirral, or outer suburbs, we reach you quickly.'
        },
        {
          heading: 'Honest Service',
          description: 'Scouse straight talking means clear, honest quotes. We explain what needs doing in plain English and charge fair prices for quality work.'
        }
      ]
    },
    localKnowledge: "Liverpool's maritime climate and mix of old and new buildings create specific heating challenges. We've dealt with condensation issues in older properties, upgraded heating in listed buildings, and serviced modern systems in converted warehouses. This experience means we diagnose problems quickly and know which solutions work best for different property types.",
    servicesIntro: "Our Liverpool team handles all heating needs across the city and Merseyside, providing",
    commonIssues: {
      title: 'Liverpool Boiler Problems We Solve',
      issues: [
        {
          problem: 'Boiler Pressure Issues',
          solution: 'Dropping pressure is common in older Liverpool properties. We find and fix leaks, repair valves, and ensure your system maintains proper pressure.'
        },
        {
          problem: 'No Heating or Hot Water',
          solution: 'Could be diverter valve, pump, or thermostat problems. We carry common parts and usually fix these issues on our first visit.'
        },
        {
          problem: 'Noisy Boiler',
          solution: 'Banging, clunking, or whistling sounds indicate various issues. We diagnose the specific cause - whether air in the system, pump problems, or limescale buildup.'
        },
        {
          problem: 'Pilot Light Will Not Stay Lit',
          solution: 'Common in older boilers. Could be thermocouple or gas valve issues. We repair or advise if upgrading to a modern reliable system makes better sense.'
        }
      ]
    },
    emergencySection: {
      title: '24/7 Emergency Boiler Service',
      description: "Heating emergencies happen at the worst times. That's why we operate around the clock, every day of the year. No matter when your boiler breaks down, we're here to help get your heating back on.",
      stats: [
        {
          value: '< 2 hours',
          label: 'Average Response'
        },
        {
          value: 'Always On',
          label: '24/7/365'
        },
        {
          value: '100%',
          label: 'Gas Safe'
        }
      ]
    },
    testimonialHighlight: "Boiler packed in Saturday night with a house full of kids. These lads answered straight away, had someone at our Crosby house in under an hour, and sorted it properly. Sound service, fair price. Would definitely use again.",
    closingStatement: "Liverpool homes deserve reliable heating and prompt service when things go wrong. Whether you need emergency repairs, routine maintenance, or a new boiler installation, our team provides the expertise and local knowledge to keep your home warm and comfortable year-round."
  },

  sheffield: {
    name: 'Sheffield',
    slug: 'sheffield',
    region: 'South Yorkshire',
    heroTitle: 'Emergency Boiler Repair Sheffield - Expert Heating Engineers',
    heroDescription: 'Sheffield emergency boiler repairs by Gas Safe registered engineers. Fast response across all areas of Sheffield and South Yorkshire.',
    introduction: "Sheffield's hills and valleys create unique challenges for heating systems. From stone-built terraces in Crookes to modern homes in Dore, we've kept Sheffield warm through countless winters. Our engineers understand local properties - how altitude affects boiler performance, the quirks of older Sheffield housing, and the requirements of newer developments.",
    whyChooseUs: {
      title: "Why Sheffield Chooses Our Service",
      points: [
        {
          heading: 'Sheffield Specialists',
          description: "We know Sheffield properties inside and out. Stone terraces, converted cutler's workshops, modern estates - we've worked on every type of Sheffield home."
        },
        {
          heading: 'Quick Response Times',
          description: "Engineers based across Sheffield mean we navigate the hills efficiently and reach you fast, whether you're in Hillsborough, Ecclesall, or Handsworth."
        },
        {
          heading: 'Straightforward Approach',
          description: 'We believe in clear communication and fair dealing. You get a proper explanation of the problem and a transparent quote before we start work.'
        }
      ]
    },
    localKnowledge: "Sheffield's topography means some boilers work harder than others, especially in hillier areas. We understand how pressure and flow rates need adjusting for different elevations. We've upgraded heating in everything from Victorian terraces to 1960s council housing to brand new builds, giving us unmatched experience with Sheffield's diverse property landscape.",
    servicesIntro: "Covering all Sheffield areas, our team provides complete heating solutions including",
    commonIssues: {
      title: 'Common Sheffield Heating Issues',
      issues: [
        {
          problem: 'Low Pressure',
          solution: 'Particularly common in Sheffield homes with complex pipework running between levels. We trace and repair leaks properly rather than just refilling.'
        },
        {
          problem: 'Frozen Pipes',
          solution: "Sheffield's hillside locations can expose pipes to harsh weather. We repair freeze damage and insulate vulnerable pipes to prevent recurrence."
        },
        {
          problem: 'Inadequate Heating',
          solution: 'Some Sheffield homes have boilers undersized for their needs. We assess whether your system can be optimized or if an upgrade is necessary.'
        },
        {
          problem: 'Kettling Sounds',
          solution: 'That rumbling noise means limescale buildup restricting water flow. Our power flushing service clears it and restores efficient, quiet operation.'
        }
      ]
    },
    emergencySection: {
      title: 'Emergency Heating for Sheffield Homes',
      description: "When Sheffield weather turns and your boiler fails, you need help urgently. Our 24-hour service means you're never without support. We operate every day of the year, responding quickly to heating emergencies across the city.",
      stats: [
        {
          value: '60-90 min',
          label: 'Response Time'
        },
        {
          value: '24/7',
          label: 'Always Available'
        },
        {
          value: 'Qualified',
          label: 'Gas Safe Team'
        }
      ]
    },
    testimonialHighlight: "Our combi boiler died the coldest night of winter at our place in Nether Edge. Engineer arrived within the hour, diagnosed a faulty PCB, and had a replacement fitted by lunchtime next day. Brilliant service.",
    closingStatement: "Sheffield's weather demands reliable heating. Whether you're dealing with an emergency breakdown or planning ahead with a service or new installation, our team has the local knowledge and technical expertise to keep your Sheffield home warm. Don't suffer in the cold - give us a call."
  }
}

export const ADDITIONAL_CITIES: Record<string, CityContent> = {
  bristol: {
    name: 'Bristol',
    slug: 'bristol',
    region: 'South West England',
    heroTitle: 'Emergency Boiler Repair Bristol - Fast & Reliable Heating Service',
    heroDescription: 'Bristol emergency boiler repairs available 24/7. Gas Safe registered engineers serving all Bristol areas with rapid response times.',
    introduction: "Bristol's hilly landscape and beautiful period properties require heating engineers who truly understand the area. From Clifton's elegant Georgian terraces to harbourside apartments and family homes in the suburbs, we've been keeping Bristol warm for years. Our engineers know the quirks of Bristol properties and arrive equipped to fix the most common issues straight away.",
    whyChooseUs: {
      title: 'Why Bristol Residents Choose Us',
      points: [
        {
          heading: 'Bristol Property Expertise',
          description: "Bristol's mix of period homes and modern developments needs specialized knowledge. We've worked on listed buildings, steep-street terraces, and everything in between."
        },
        {
          heading: 'Rapid Response',
          description: 'With engineers across Bristol and the surrounding areas, we navigate the city efficiently and reach you quickly, regardless of which neighbourhood you call home.'
        },
        {
          heading: 'Transparent Pricing',
          description: 'Bristol living comes with enough costs. We provide clear, upfront quotes with no hidden fees - just honest pricing for quality work.'
        }
      ]
    },
    localKnowledge: "Bristol's elevation changes create unique heating challenges. Properties on hills may experience different water pressure, and older homes often have complex pipework running across multiple levels. We've handled conservation area restrictions for listed buildings, upgraded heating in converted warehouses, and optimized systems for Bristol's specific climate conditions.",
    servicesIntro: "From Clifton to Kingswood, Bedminster to Bradley Stoke, we provide comprehensive heating services including",
    commonIssues: {
      title: 'Bristol Boiler Issues We Fix',
      issues: [
        {
          problem: 'Pressure Fluctuations',
          solution: "Bristol's hilly terrain affects water pressure. We ensure your boiler maintains stable pressure and repair any leaks causing pressure drops."
        },
        {
          problem: 'Radiators Cold at Top',
          solution: 'Air in the system is common in multi-level Bristol homes. We bleed radiators and check for circulation issues throughout your property.'
        },
        {
          problem: 'Boiler Lockout',
          solution: 'Modern boilers shut down for safety. We diagnose why - from ignition faults to blocked flues - and get your heating working again.'
        },
        {
          problem: 'Hot Water But No Heating',
          solution: 'Usually a motorized valve or programmer issue. We carry these parts and typically fix this problem on our first visit.'
        }
      ]
    },
    emergencySection: {
      title: 'Bristol 24/7 Emergency Heating',
      description: "Boiler breakdowns don't respect your schedule. Our emergency service operates continuously, every single day, ready to respond when your heating fails. From Southville to Stoke Bishop, help is just one phone call away.",
      stats: [
        {
          value: 'Under 90 min',
          label: 'Typical Response'
        },
        {
          value: 'Every Day',
          label: '24/7 Service'
        },
        {
          value: 'Certified',
          label: 'Gas Safe'
        }
      ]
    },
    testimonialHighlight: "Called these guys when our boiler failed on a Sunday. Engineer was at our Redland house within an hour, found a faulty sensor, and had it replaced same day. Professional, friendly, and reasonably priced.",
    closingStatement: "Bristol homes deserve heating services that match the city's quality of life. Whether you need emergency repairs, annual servicing, or a new energy-efficient boiler, our team brings local expertise and professional standards to every job. Keep your Bristol home warm - contact us today."
  },

  newcastle: {
    name: 'Newcastle',
    slug: 'newcastle',
    region: 'Tyne and Wear',
    heroTitle: 'Emergency Boiler Repair Newcastle - 24/7 Heating Engineers',
    heroDescription: 'Newcastle emergency boiler repairs by local Gas Safe engineers. Covering all Newcastle and Tyne and Wear areas with rapid response.',
    introduction: "Newcastle's winters demand reliable heating, and that's exactly what we deliver. From Tyneside flats to Gosforth family homes, Jesmond terraces to Quayside apartments, we've kept Newcastle warm through the toughest weather. Our engineers are local, experienced, and equipped to handle the full range of heating issues Newcastle properties face.",
    whyChooseUs: {
      title: 'Why Newcastle Trusts Our Service',
      points: [
        {
          heading: 'Local Newcastle Knowledge',
          description: "We know Newcastle properties - Victorian terraces, 1930s semis, modern apartments, and coastal homes. Each has unique heating needs, and we've worked on them all."
        },
        {
          heading: 'Fast Tyneside Coverage',
          description: "Engineers based across Newcastle and the wider area ensure rapid response. Whether you're in the city centre or the suburbs, we reach you quickly."
        },
        {
          heading: 'Honest Geordie Service',
          description: 'Straight talking, fair prices, and quality work. We tell you what needs doing and what it costs - no flannel, no hidden charges.'
        }
      ]
    },
    localKnowledge: "Years serving Newcastle means we understand how coastal weather affects heating systems, how older Tyneside properties have specific requirements, and what modern developments need. We've upgraded heating in listed buildings, fixed quirky older systems, and installed cutting-edge technology in new builds. This breadth of experience gets your heating fixed right first time.",
    servicesIntro: "Our Newcastle team provides complete heating solutions across the region, including",
    commonIssues: {
      title: 'Heating Problems in Newcastle Homes',
      issues: [
        {
          problem: 'Condensate Pipe Freezing',
          solution: "Newcastle's cold winters can freeze external condensate pipes. We thaw, repair, and insulate pipes to prevent future freezing."
        },
        {
          problem: 'Boiler Pressure Problems',
          solution: 'Losing pressure indicates leaks or valve issues. We find the root cause and fix it properly rather than just topping up repeatedly.'
        },
        {
          problem: 'No Pilot Light',
          solution: 'Could be thermocouple failure or gas valve problems. We diagnose and repair, or advise if upgrading makes more sense for older boilers.'
        },
        {
          problem: 'Radiator Cold Spots',
          solution: 'Sludge buildup is common in older systems. We power flush to clear blockages and restore even heating throughout your home.'
        }
      ]
    },
    emergencySection: {
      title: 'Emergency Heating for Newcastle',
      description: "When Newcastle temperatures drop and your heating fails, you need immediate help. Our 24/7 emergency service operates year-round, ensuring you're never left in the cold for long. One call and we're on our way.",
      stats: [
        {
          value: '60 min',
          label: 'Target Response'
        },
        {
          value: 'Always',
          label: '24/7/365'
        },
        {
          value: '100%',
          label: 'Gas Safe'
        }
      ]
    },
    testimonialHighlight: "Boiler packed in the morning of a match day with people coming round. Called at 9am, engineer was here by 10:30am, sorted by noon. Saved the day. Canny service, fair price.",
    closingStatement: "Newcastle weather doesn't mess about, and your heating shouldn't either. From emergency breakdowns to new installations, our team provides the reliability and expertise Newcastle homes need. Local engineers, professional service, and fair prices - that's what we deliver."
  },

  nottingham: {
    name: 'Nottingham',
    slug: 'nottingham',
    region: 'Nottinghamshire',
    heroTitle: 'Emergency Boiler Repair Nottingham - Fast Response Heating Engineers',
    heroDescription: 'Nottingham emergency boiler repair service available 24/7. Gas Safe registered engineers covering all Nottingham and Nottinghamshire areas.',
    introduction: "Nottingham's diverse housing - from Victorian terraces in The Park to modern developments at Trent Bridge, student areas in Lenton to family homes in West Bridgford - keeps us busy year-round. We understand Nottingham properties inside out, from quirky older heating systems to modern smart installations. When your boiler breaks down, our local engineers respond quickly with the skills to fix it properly.",
    whyChooseUs: {
      title: 'Why Nottingham Chooses Us',
      points: [
        {
          heading: 'Nottingham Property Experience',
          description: "We've worked on every type of Nottingham home - period properties, student accommodation, family houses, and modern apartments. This experience means faster diagnosis and effective repairs."
        },
        {
          heading: 'Quick Local Response',
          description: 'Based in and around Nottingham, our engineers navigate the city efficiently and reach most callouts within an hour of your call.'
        },
        {
          heading: 'No-Nonsense Pricing',
          description: 'Clear quotes before we start work, no call-out charges for standard hours, and fair pricing throughout. You know what you are paying and why.'
        }
      ]
    },
    localKnowledge: "Nottingham's sandstone caves and varied terrain create interesting heating challenges. We've upgraded systems in cave-backed properties, optimized heating in buildings with unusual layouts, and serviced everything from grand Victorian villas to compact student flats. This local knowledge combined with technical expertise means we solve problems others might struggle with.",
    servicesIntro: "From Beeston to Arnold, Hucknall to Ruddington, our Nottingham team delivers comprehensive heating services including",
    commonIssues: {
      title: 'Common Nottingham Boiler Problems',
      issues: [
        {
          problem: 'Pressure Loss',
          solution: "Nottingham's older properties often develop slow leaks. We use professional detection to find and repair the source, ensuring lasting fixes."
        },
        {
          problem: 'Error Codes',
          solution: 'Modern boilers display cryptic error codes. We decode them quickly and fix the underlying issue - from ignition problems to sensor faults.'
        },
        {
          problem: 'Inconsistent Hot Water',
          solution: 'Could be diverter valve, scale buildup, or flow rate issues. We diagnose the specific cause and restore reliable hot water.'
        },
        {
          problem: 'Boiler Cycling On/Off',
          solution: 'Rapid cycling wastes energy and indicates problems like oversizing or faulty components. We identify and correct the cause.'
        }
      ]
    },
    emergencySection: {
      title: '24/7 Nottingham Emergency Service',
      description: "Heating emergencies happen at inconvenient times - late evening, weekends, bank holidays. That's why we operate around the clock. Whenever your boiler fails, we're available to respond quickly and get your heating working again.",
      stats: [
        {
          value: '< 90 min',
          label: 'Average Response'
        },
        {
          value: 'Year Round',
          label: '24/7 Available'
        },
        {
          value: 'Qualified',
          label: 'Gas Safe Team'
        }
      ]
    },
    testimonialHighlight: "Our boiler broke down during Christmas with family staying. Found these guys online, engineer came to our West Bridgford house within two hours despite it being Boxing Day. Fixed it quickly and charged a reasonable rate. Lifesavers.",
    closingStatement: "Nottingham homes need heating they can depend on. Whether it's an emergency repair, routine servicing, or a new boiler installation, our team combines local knowledge with technical expertise to deliver reliable results. Don't let boiler problems disrupt your comfort - contact us today."
  },

  leicester: {
    name: 'Leicester',
    slug: 'leicester',
    region: 'Leicestershire',
    heroTitle: 'Emergency Boiler Repair Leicester - Reliable 24/7 Heating Service',
    heroDescription: 'Leicester emergency boiler repairs by Gas Safe engineers. Fast response across all Leicester and Leicestershire areas, available day and night.',
    introduction: "Leicester's mix of Victorian terraces, Edwardian semis, and modern developments each have different heating requirements. We've been serving Leicester homes for years, understanding both the character of older properties around the city centre and the needs of newer estates. Our engineers live locally, know Leicester well, and respond quickly when your heating fails.",
    whyChooseUs: {
      title: 'Why Leicester Residents Trust Us',
      points: [
        {
          heading: 'Leicester Property Knowledge',
          description: "From Clarendon Park terraces to Oadby modern homes, we've worked on Leicester's full range of properties. This experience means efficient diagnosis and effective repairs."
        },
        {
          heading: 'Rapid Response Times',
          description: "Engineers based across Leicester and the surrounding areas reach most callouts quickly, whether you're in the city or suburbs."
        },
        {
          heading: 'Transparent Service',
          description: 'We explain problems clearly, quote honestly, and deliver quality work at fair prices. No hidden fees, no surprise charges.'
        }
      ]
    },
    localKnowledge: "Leicester's housing stock ranges from beautiful Victorian properties needing sensitive upgrades to modern energy-efficient homes with smart heating. We've handled listed building restrictions, upgraded aging systems in older homes, and maintained cutting-edge installations in new developments. This versatility means we're never stumped by unusual heating issues.",
    servicesIntro: "Covering Leicester and Leicestershire, our team provides complete heating solutions including",
    commonIssues: {
      title: 'Leicester Boiler Problems We Solve',
      issues: [
        {
          problem: 'Boiler Not Firing Up',
          solution: 'Could be ignition electrode, gas valve, or PCB issues. We carry common parts and often fix this on the first visit.'
        },
        {
          problem: 'Lukewarm Radiators',
          solution: 'Usually indicates sludge buildup or circulation problems. We assess whether bleeding radiators will help or if power flushing is needed.'
        },
        {
          problem: 'High Pitched Whistling',
          solution: "That kettle-like whistle means limescale restriction. Our descaling and power flush services restore quiet, efficient operation."
        },
        {
          problem: 'Frequent Pressure Loss',
          solution: "Constantly refilling means a leak somewhere. We find it using professional detection and repair it properly."
        }
      ]
    },
    emergencySection: {
      title: 'Leicester Emergency Heating Service',
      description: "Boiler breakdowns don't wait for convenient moments. Our 24-hour emergency service ensures help is always available. Late night, early morning, weekends, holidays - whenever you need us, we're ready to respond.",
      stats: [
        {
          value: '60-90 min',
          label: 'Response Time'
        },
        {
          value: '24/7/365',
          label: 'Always On Call'
        },
        {
          value: 'Certified',
          label: 'Gas Safe'
        }
      ]
    },
    testimonialHighlight: "Woke up to no heating on the coldest morning of the year. Called at 7am, engineer arrived at our Stoneygate house by 8:30am, diagnosed a frozen condensate pipe, and had us warm again within the hour. Excellent quick service.",
    closingStatement: "Leicester families deserve reliable heating and responsive service. From emergency repairs to planned installations and annual servicing, we provide the local expertise and professional standards to keep your Leicester home comfortable year-round. Get in touch today."
  },

  coventry: {
    name: 'Coventry',
    slug: 'coventry',
    region: 'West Midlands',
    heroTitle: 'Emergency Boiler Repair Coventry - Fast & Professional Heating Service',
    heroDescription: "Coventry's trusted emergency boiler repair service. Gas Safe registered engineers covering all Coventry areas with 24/7 availability.",
    introduction: "Coventry's rebuilt city centre and surrounding historic areas present interesting heating challenges. From post-war housing that characterizes much of the city to older properties in Earlsdon and modern developments throughout, we've kept Coventry warm for years. Our engineers understand the specific needs of Coventry properties and arrive equipped to handle common issues straight away.",
    whyChooseUs: {
      title: 'Why Coventry Trusts Our Service',
      points: [
        {
          heading: 'Coventry Property Experience',
          description: "We know Coventry's mix of post-war and modern housing inside out. From traditional boilers to combi systems, we've worked on them all across the city."
        },
        {
          heading: 'Quick Coverage',
          description: "Engineers stationed across Coventry mean rapid response times. Whether you're in the city centre, Tile Hill, or Binley, we reach you fast."
        },
        {
          heading: 'Honest Pricing',
          description: 'Clear quotes before work starts, fair pricing throughout, and no hidden costs. You know exactly what you are paying for.'
        }
      ]
    },
    localKnowledge: "Coventry's significant post-war housing stock means we regularly work with heating systems from the 1950s through to today. We understand the challenges of upgrading older properties while respecting their character, and we're equally comfortable with modern smart heating installations. This range of experience means we can advise on the best solutions for your specific property.",
    servicesIntro: "Our Coventry team serves homes and businesses across the city, providing",
    commonIssues: {
      title: 'Common Coventry Heating Issues',
      issues: [
        {
          problem: 'Old Boiler Breakdown',
          solution: "Coventry's older housing often has aging boilers. We repair where viable or advise when replacement offers better value and efficiency."
        },
        {
          problem: 'Thermostat Issues',
          solution: 'Temperature control problems can be wiring, positioning, or faulty units. We diagnose and fix, or upgrade to modern programmable thermostats.'
        },
        {
          problem: 'Noisy Heating',
          solution: 'Banging pipes or gurgling radiators indicate air or sludge in the system. We identify the cause and resolve it properly.'
        },
        {
          problem: 'Leaking Pipes',
          solution: 'Could be corrosion, worn joints, or pressure issues. We repair leaks and check the whole system for other potential problems.'
        }
      ]
    },
    emergencySection: {
      title: 'Coventry 24/7 Emergency Repairs',
      description: "When your Coventry home loses heating, you need immediate help. Our emergency service operates continuously, every day of the year. One phone call brings a Gas Safe engineer to your door, equipped to diagnose and fix most problems on the spot.",
      stats: [
        {
          value: 'Under 2 hours',
          label: 'Target Response'
        },
        {
          value: 'All Hours',
          label: '24/7 Service'
        },
        {
          value: '100%',
          label: 'Gas Safe'
        }
      ]
    },
    testimonialHighlight: "Boiler stopped working Friday night. Called these guys, they came to our Canley house Saturday morning, found a faulty pump, had a replacement fitted by lunchtime. Professional service, reasonable price.",
    closingStatement: "Coventry homes need reliable heating services, and that's what we deliver. Whether you're facing an emergency breakdown or planning ahead with servicing or a new installation, our team provides the local knowledge and technical skills to keep your home warm. Contact us today."
  },

  bradford: {
    name: 'Bradford',
    slug: 'bradford',
    region: 'West Yorkshire',
    heroTitle: 'Emergency Boiler Repair Bradford - Reliable Yorkshire Heating Engineers',
    heroDescription: 'Bradford emergency boiler repairs available 24/7. Gas Safe engineers serving all Bradford and West Yorkshire areas with fast response.',
    introduction: "Bradford's stone-built properties and hillside locations create specific heating demands. From traditional terraces in Saltaire to modern homes in Bingley, Victorian mills converted to apartments to family houses throughout the district, we've worked on every type of Bradford property. Our engineers understand local buildings and the particular challenges Yorkshire weather brings.",
    whyChooseUs: {
      title: 'Why Bradford Chooses Us',
      points: [
        {
          heading: 'Bradford Property Specialists',
          description: "Stone terraces, Victorian mills, hillside homes - Bradford's unique properties need experienced engineers. We've worked across the district for years."
        },
        {
          heading: 'Fast Local Response',
          description: "Based in West Yorkshire, we know Bradford's geography and reach most areas quickly, navigating the terrain efficiently."
        },
        {
          heading: 'Yorkshire Values',
          description: 'Straight talking, fair dealing, quality work. We explain what needs doing, quote honestly, and deliver professional results.'
        }
      ]
    },
    localKnowledge: "Bradford's elevation and exposure to Yorkshire weather means heating systems work hard. Stone properties can be damp and cold without efficient heating. Older buildings often have complex plumbing. We've upgraded heating in listed buildings, optimized systems for steep hillside locations, and maintained modern installations. This experience helps us solve problems quickly and recommend the best solutions.",
    servicesIntro: "From Shipley to Keighley, Ilkley to Thornton, our Bradford team provides comprehensive heating services including",
    commonIssues: {
      title: 'Bradford Heating Problems We Fix',
      issues: [
        {
          problem: 'Inadequate Heat Output',
          solution: 'Stone properties need properly sized systems. We assess whether your boiler is up to the job or if upgrading would serve you better.'
        },
        {
          problem: 'Frozen Pipes',
          solution: "Exposed pipework on Bradford's hillsides can freeze in winter. We repair damage and insulate vulnerable pipes properly."
        },
        {
          problem: 'Pressure Issues',
          solution: 'Properties on slopes can experience pressure problems. We adjust settings and repair leaks to maintain stable pressure.'
        },
        {
          problem: 'Old System Failures',
          solution: 'Older Bradford homes often have aging heating. We repair where possible or advise when modern efficient systems make better sense.'
        }
      ]
    },
    emergencySection: {
      title: 'Emergency Heating for Bradford',
      description: "Yorkshire winters demand reliable heating. When your boiler breaks down, our 24-hour emergency service ensures help arrives quickly. We operate every day, responding fast to heating emergencies across Bradford district.",
      stats: [
        {
          value: '60-90 min',
          label: 'Response Time'
        },
        {
          value: 'Every Day',
          label: '24/7 Available'
        },
        {
          value: 'Qualified',
          label: 'Gas Safe'
        }
      ]
    },
    testimonialHighlight: "Our old boiler finally gave up during a cold snap at our Shipley house. Called these lads, engineer came same day, advised that repair costs made replacement smarter. New efficient boiler installed next day. Honest, professional service.",
    closingStatement: "Bradford properties need heating engineers who understand local buildings and weather. From emergency repairs to new energy-efficient installations, our team delivers the Yorkshire reliability and professional expertise your home deserves. Keep warm - give us a call."
  },

  cardiff: {
    name: 'Cardiff',
    slug: 'cardiff',
    region: 'South Wales',
    heroTitle: 'Emergency Boiler Repair Cardiff - Fast Response Heating Engineers Wales',
    heroDescription: 'Cardiff emergency boiler repairs by Gas Safe registered engineers. 24/7 service across Cardiff and South Wales with rapid response times.',
    introduction: "Cardiff's mix of period terraces, bay-fronted homes, and modern city centre apartments all need reliable heating through Welsh weather. We have been serving Cardiff homes for years, understanding both the character of properties in areas like Canton and Pontcanna and the requirements of newer developments in Cardiff Bay. Our engineers know the city well and respond quickly when your heating lets you down.",
    whyChooseUs: {
      title: 'Why Cardiff Residents Trust Us',
      points: [
        {
          heading: 'Cardiff Property Experience',
          description: "From Victorian terraces to waterfront apartments, we have worked on Cardiff's full range of properties. This experience means we diagnose problems quickly and fix them right."
        },
        {
          heading: 'Fast Response Across the City',
          description: 'Engineers based in Cardiff and South Wales reach most callouts within an hour, whether you are in Roath, Llandaff, or the city centre.'
        },
        {
          heading: 'Clear, Honest Service',
          description: 'We explain problems in plain language, provide transparent quotes, and deliver quality work at fair prices. No hidden fees or surprise charges.'
        }
      ]
    },
    localKnowledge: "Cardiff's proximity to the coast and Welsh weather patterns create specific heating challenges. We have dealt with damp-related issues in older properties, upgraded heating in conservation areas, and maintained modern systems in recent developments. Whether your home faces prevailing winds off the Bristol Channel or sits in a sheltered valley location, we understand what your heating system needs.",
    servicesIntro: "From Cathays to Cyncoed, Grangetown to Whitchurch, our Cardiff team provides complete heating services including",
    commonIssues: {
      title: 'Common Cardiff Boiler Issues',
      issues: [
        {
          problem: 'Pressure Drops',
          solution: 'Welsh water can be soft in some areas, hard in others, each causing different issues. We diagnose pressure problems and provide lasting solutions.'
        },
        {
          problem: 'Condensation Issues',
          solution: 'Cardiff humidity can affect older properties. We ensure your heating system works efficiently without causing or being affected by dampness.'
        },
        {
          problem: 'Boiler Not Igniting',
          solution: 'Could be ignition electrode, gas valve, or electronic faults. We carry common parts and typically fix these issues same visit.'
        },
        {
          problem: 'Radiator Cold Patches',
          solution: 'Indicates sludge or air in the system. We assess whether bleeding radiators will help or if power flushing is the better solution.'
        }
      ]
    },
    emergencySection: {
      title: 'Cardiff 24/7 Emergency Heating',
      description: "When your Cardiff home loses heating, you need help fast. Our emergency service operates continuously, every day of the year. Welsh weather can be harsh - we ensure you are never without heating for long.",
      stats: [
        {
          value: 'Under 90 min',
          label: 'Average Response'
        },
        {
          value: '24/7/365',
          label: 'Always Available'
        },
        {
          value: 'Gas Safe',
          label: 'Qualified Engineers'
        }
      ]
    },
    testimonialHighlight: "Boiler broke down Sunday evening with kids home. Called these guys, engineer was at our Roath house within the hour, diagnosed a pump failure, and had a replacement fitted same evening. Brilliant service.",
    closingStatement: "Cardiff homes deserve heating services that understand local properties and weather. Whether you need emergency repairs, annual servicing, or a new energy-efficient boiler, our team provides the expertise and reliability to keep your Cardiff home warm year-round."
  },

  belfast: {
    name: 'Belfast',
    slug: 'belfast',
    region: 'Northern Ireland',
    heroTitle: 'Emergency Boiler Repair Belfast - Reliable Heating Engineers Northern Ireland',
    heroDescription: 'Belfast emergency boiler repairs available 24/7. Gas Safe registered engineers serving all Belfast and Greater Belfast areas.',
    introduction: "Belfast homes face demanding winters, and reliable heating is essential. From Victorian terraces in South Belfast to modern developments at Titanic Quarter, we have kept Belfast warm for years. Our engineers understand Northern Irish properties, local building standards, and the specific challenges Belfast weather brings. When your boiler breaks down, we respond quickly with the skills to get you warm again.",
    whyChooseUs: {
      title: 'Why Belfast Chooses Us',
      points: [
        {
          heading: 'Belfast Property Knowledge',
          description: "We know Belfast housing stock inside out - Victorian and Edwardian properties, post-war estates, and modern developments. Each has unique heating needs we understand."
        },
        {
          heading: 'Rapid Local Response',
          description: 'With engineers across Belfast and Greater Belfast, we navigate the city efficiently and reach most callouts within an hour.'
        },
        {
          heading: 'Straightforward Service',
          description: 'No nonsense, no hidden charges. We provide clear quotes, explain what needs doing, and deliver professional work at honest prices.'
        }
      ]
    },
    localKnowledge: "Belfast's housing ranges from beautiful Victorian terraces to modern energy-efficient homes. We have upgraded heating in listed buildings, fixed quirky older systems in traditional terraces, and maintained cutting-edge installations in new developments. Cold Belfast winters demand heating that works reliably - our experience ensures we deliver that.",
    servicesIntro: "Covering all Belfast areas from the city centre to North, South, East and West Belfast, we provide",
    commonIssues: {
      title: 'Belfast Heating Problems We Solve',
      issues: [
        {
          problem: 'Frozen Condensate Pipes',
          solution: 'Belfast winters regularly freeze external pipes on modern boilers. We repair freeze damage and insulate pipes to prevent future problems.'
        },
        {
          problem: 'Boiler Pressure Issues',
          solution: 'Losing pressure indicates leaks or valve faults. We find the root cause using professional detection and fix it properly.'
        },
        {
          problem: 'No Heating or Hot Water',
          solution: 'Could be diverter valve, pump, or control issues. We diagnose quickly and carry parts to fix most problems on the first visit.'
        },
        {
          problem: 'Noisy Operation',
          solution: 'Banging, whistling, or gurgling indicates various faults. We identify the specific cause and resolve it effectively.'
        }
      ]
    },
    emergencySection: {
      title: 'Belfast Emergency Heating Service',
      description: "When Belfast temperatures drop and your heating fails, you need immediate help. Our 24-hour emergency service operates year-round, ensuring Belfast homes are never left in the cold for long.",
      stats: [
        {
          value: '60-90 min',
          label: 'Target Response'
        },
        {
          value: 'Every Day',
          label: '24/7 Service'
        },
        {
          value: '100%',
          label: 'Gas Safe'
        }
      ]
    },
    testimonialHighlight: "Heating packed in during a cold snap with elderly parents visiting. These guys came to our Malone Road house within the hour on a Saturday night. Fixed the problem and had us warm again quickly. Cannot fault the service.",
    closingStatement: "Belfast winters demand heating you can rely on. From emergency breakdowns to planned installations and regular maintenance, our team delivers the local knowledge and professional service Belfast homes need. Get in touch today."
  },

  edinburgh: {
    name: 'Edinburgh',
    slug: 'edinburgh',
    region: 'Scotland',
    heroTitle: 'Emergency Boiler Repair Edinburgh - Fast Response Scottish Heating Engineers',
    heroDescription: 'Edinburgh emergency boiler repairs by Gas Safe engineers. 24/7 service across Edinburgh and the Lothians with rapid response.',
    introduction: "Edinburgh's stunning architecture and Scottish weather create demanding conditions for heating systems. From New Town Georgian townhouses to tenement flats in Marchmont, modern apartments in Leith to family homes in Corstorphine, we have worked on every type of Edinburgh property. Our engineers understand stone buildings, period features, and the specific challenges Edinburgh homes face. When your boiler breaks down, we bring experience and expertise to fix it fast.",
    whyChooseUs: {
      title: 'Why Edinburgh Trusts Our Service',
      points: [
        {
          heading: 'Edinburgh Property Specialists',
          description: "Edinburgh's mix of Georgian, Victorian, and modern properties needs specialist knowledge. We have worked on listed buildings, tenements, and new builds across the city."
        },
        {
          heading: 'Fast Edinburgh Coverage',
          description: 'Engineers stationed across Edinburgh and the Lothians ensure rapid response times, whether you are in the city centre or suburbs.'
        },
        {
          heading: 'Scottish Values',
          description: 'Honest pricing, straight talking, and quality workmanship. We provide clear quotes and deliver professional results.'
        }
      ]
    },
    localKnowledge: "Edinburgh's elevation and exposed location mean heating systems work hard. Stone buildings need efficient heating to combat cold and damp. Listed properties require sensitive upgrades. We have experience with all of this - from maintaining original features while improving efficiency to installing modern systems in period properties. Scottish winters are unforgiving, and we ensure your heating is up to the challenge.",
    servicesIntro: "From Stockbridge to Morningside, Portobello to Cramond, our Edinburgh team delivers comprehensive heating services including",
    commonIssues: {
      title: 'Edinburgh Heating Issues We Fix',
      issues: [
        {
          problem: 'Frozen Pipes and Condensate',
          solution: 'Edinburgh winters are harsh. We repair freeze damage and properly insulate vulnerable pipes to prevent recurrence.'
        },
        {
          problem: 'Inadequate Heat Output',
          solution: 'Stone buildings need properly sized heating. We assess if your system is adequate or recommend upgrades for better efficiency.'
        },
        {
          problem: 'Pressure Loss',
          solution: 'Common in older Edinburgh properties with complex pipework. We trace and repair leaks properly using professional detection.'
        },
        {
          problem: 'Boiler Lockout',
          solution: 'Modern boilers shut down for safety. We diagnose the cause - from ignition faults to flue problems - and get you working again.'
        }
      ]
    },
    emergencySection: {
      title: 'Edinburgh 24/7 Emergency Repairs',
      description: "Scottish winters wait for no one. When your Edinburgh heating fails, our emergency service responds day or night, every day of the year. One phone call brings expert help to your door.",
      stats: [
        {
          value: '< 90 min',
          label: 'Response Time'
        },
        {
          value: 'Year Round',
          label: '24/7 Available'
        },
        {
          value: 'Certified',
          label: 'Gas Safe'
        }
      ]
    },
    testimonialHighlight: "Our boiler died on Hogmanay with family coming round. Called these guys, engineer was at our Bruntsfield flat within ninety minutes despite the holiday. Sorted the problem and refused extra for the call-out. Proper professional service.",
    closingStatement: "Edinburgh properties need heating engineers who understand historic buildings and Scottish weather. From emergency repairs to sensitive upgrades in listed properties, our team delivers the expertise and reliability Edinburgh homes deserve. Keep your home warm through Scottish winters - contact us today."
  },

  glasgow: {
    name: 'Glasgow',
    slug: 'glasgow',
    region: 'Scotland',
    heroTitle: 'Emergency Boiler Repair Glasgow - Reliable Scottish Heating Engineers',
    heroDescription: 'Glasgow emergency boiler repairs available 24/7. Gas Safe engineers serving all Glasgow and surrounding areas.',
    introduction: "Glasgow's tenements and traditional housing need heating that works through Scottish weather. From West End sandstone flats to modern developments on the Clyde, family homes in the suburbs to city centre apartments, we have kept Glasgow warm for years. Our engineers know Glasgow properties, understand their quirks, and respond quickly when heating fails.",
    whyChooseUs: {
      title: 'Why Glasgow Chooses Us',
      points: [
        {
          heading: 'Glasgow Property Experience',
          description: "Tenement flats, Victorian terraces, modern apartments - we have worked on every type of Glasgow property. This experience means faster diagnosis and effective repairs."
        },
        {
          heading: 'Rapid Response',
          description: 'Engineers based across Glasgow reach most callouts within an hour, whether you are in the city centre, East End, South Side, or West End.'
        },
        {
          heading: 'Honest Glasgow Service',
          description: 'Straight talking and fair dealing. We explain what needs doing, quote honestly, and deliver quality work at reasonable prices.'
        }
      ]
    },
    localKnowledge: "Glasgow's housing stock includes beautiful but challenging older properties. Tenements often have shared systems or awkward access. Victorian homes may have period features worth preserving. Modern developments need different expertise. We have handled all of these scenarios countless times, understanding both the character of older Glasgow buildings and the technology in newer ones.",
    servicesIntro: "Covering all Glasgow areas from the city centre to the suburbs, our team provides",
    commonIssues: {
      title: 'Common Glasgow Boiler Problems',
      issues: [
        {
          problem: 'Frozen Pipes',
          solution: 'Glasgow winters can be brutal. We repair frozen pipes and condensate lines, then insulate them properly to prevent future freezing.'
        },
        {
          problem: 'Pressure Problems',
          solution: 'Older Glasgow properties often develop slow leaks. We use professional detection to find and repair the source properly.'
        },
        {
          problem: 'Boiler Not Firing',
          solution: 'Could be ignition, gas valve, or control board issues. We carry common parts and often fix these problems on the first visit.'
        },
        {
          problem: 'Cold Radiators',
          solution: 'Air or sludge in the system is common in older installations. We diagnose whether bleeding will help or if power flushing is needed.'
        }
      ]
    },
    emergencySection: {
      title: 'Glasgow Emergency Heating Service',
      description: "When your Glasgow heating fails, you need help fast. Our 24-hour emergency service operates every day, responding quickly to heating emergencies across the city. Scottish winters are no joke - we ensure you are not left in the cold.",
      stats: [
        {
          value: 'Under 2 hours',
          label: 'Average Response'
        },
        {
          value: '24/7/365',
          label: 'Always On Call'
        },
        {
          value: 'Gas Safe',
          label: 'All Engineers'
        }
      ]
    },
    testimonialHighlight: "Boiler conked out on a freezing January night at our Shawlands flat. These guys answered after midnight, had an engineer here within the hour, and sorted the problem before we froze. Brilliant emergency service.",
    closingStatement: "Glasgow homes need heating they can depend on through Scottish winters. Whether it is an emergency breakdown, routine servicing, or a new installation, our team provides the local knowledge and professional expertise Glasgow deserves. Do not suffer in the cold - give us a call."
  },

  southampton: {
    name: 'Southampton',
    slug: 'southampton',
    region: 'Hampshire',
    heroTitle: 'Emergency Boiler Repair Southampton - Fast Hampshire Heating Engineers',
    heroDescription: 'Southampton emergency boiler repairs by Gas Safe registered engineers. 24/7 service across Southampton and Hampshire.',
    introduction: "Southampton's port city location and mix of properties from period terraces to modern waterfront developments all need reliable heating. We have been serving Southampton homes for years, understanding both the maritime climate challenges and the variety of housing stock. Our engineers know Southampton well and respond quickly when your boiler lets you down.",
    whyChooseUs: {
      title: 'Why Southampton Residents Trust Us',
      points: [
        {
          heading: 'Southampton Property Knowledge',
          description: "From Portswood terraces to Ocean Village apartments, we have worked across Southampton's diverse property types. This experience ensures efficient service."
        },
        {
          heading: 'Quick Local Response',
          description: 'Engineers based in Southampton and Hampshire reach most areas within an hour, whether you are in the city or surrounding areas.'
        },
        {
          heading: 'Transparent Pricing',
          description: 'Clear quotes before work starts, no hidden charges, fair pricing throughout. You know exactly what you are paying for.'
        }
      ]
    },
    localKnowledge: "Southampton's maritime location creates specific heating challenges - coastal humidity and salt air can affect systems. We have upgraded heating in Victorian terraces, maintained systems in student areas around the universities, and serviced modern installations in waterfront developments. This breadth of experience means we can handle whatever issue your Southampton property faces.",
    servicesIntro: "From the city centre to Shirley, Woolston to Bassett, our Southampton team provides",
    commonIssues: {
      title: 'Southampton Boiler Problems We Solve',
      issues: [
        {
          problem: 'Pressure Issues',
          solution: 'Losing pressure indicates leaks or valve problems. We locate the source using professional detection and provide lasting fixes.'
        },
        {
          problem: 'Thermostat Faults',
          solution: 'Temperature control problems can be wiring, positioning, or faulty components. We diagnose and fix or upgrade to modern controls.'
        },
        {
          problem: 'Hot Water Problems',
          solution: 'Intermittent or no hot water usually indicates diverter valve or heat exchanger issues. We diagnose and repair effectively.'
        },
        {
          problem: 'Error Codes',
          solution: 'Modern boilers display confusing codes. We decode them quickly and fix the underlying problem efficiently.'
        }
      ]
    },
    emergencySection: {
      title: 'Southampton 24/7 Emergency Service',
      description: "Boiler breakdowns do not keep office hours. Our emergency service operates around the clock, every day of the year, ensuring Southampton homes get help when they need it.",
      stats: [
        {
          value: '60-90 min',
          label: 'Response Time'
        },
        {
          value: 'All Hours',
          label: '24/7 Service'
        },
        {
          value: '100%',
          label: 'Gas Safe'
        }
      ]
    },
    testimonialHighlight: "Boiler stopped working Friday evening before a family weekend. Called these guys, engineer came to our Thornhill house Saturday morning, diagnosed the problem, and had it fixed by lunchtime. Professional and efficient.",
    closingStatement: "Southampton homes deserve reliable heating services. From emergency repairs to new installations and annual servicing, our team delivers the professional expertise to keep your Southampton home comfortable year-round."
  },

  portsmouth: {
    name: 'Portsmouth',
    slug: 'portsmouth',
    region: 'Hampshire',
    heroTitle: 'Emergency Boiler Repair Portsmouth - Reliable Hampshire Heating Service',
    heroDescription: 'Portsmouth emergency boiler repairs available 24/7. Gas Safe engineers covering Portsmouth, Southsea, and surrounding areas.',
    introduction: "Portsmouth's island location and naval heritage comes with varied housing from Victorian terraces in Southsea to modern marina developments. We have been serving Portsmouth homes for years, understanding both the coastal climate challenges and the specific needs of different property types. When your boiler breaks down, our local engineers respond quickly to get your heating working again.",
    whyChooseUs: {
      title: 'Why Portsmouth Trusts Us',
      points: [
        {
          heading: 'Portsmouth Experience',
          description: "We know Portsmouth properties - period terraces, naval housing, modern apartments, and everything between. Years of local work means effective service."
        },
        {
          heading: 'Fast Island Coverage',
          description: 'Based locally, we navigate Portsmouth efficiently and reach most callouts within an hour, from the city to Southsea and beyond.'
        },
        {
          heading: 'Honest Service',
          description: 'Clear explanations, transparent quotes, and fair prices. No hidden charges or surprise fees - just quality work at honest rates.'
        }
      ]
    },
    localKnowledge: "Portsmouth's coastal location means salt air and humidity affect heating systems differently than inland properties. We have dealt with corrosion issues, upgraded systems in older Southsea properties, and maintained modern installations across the city. Whether your home faces the Solent winds or sits in a sheltered location, we understand what your heating needs.",
    servicesIntro: "Covering Portsmouth, Southsea, Cosham, and surrounding areas, we provide",
    commonIssues: {
      title: 'Portsmouth Heating Issues We Fix',
      issues: [
        {
          problem: 'Corrosion Problems',
          solution: 'Coastal location accelerates corrosion. We identify affected components and advise on repairs or replacements to ensure reliable operation.'
        },
        {
          problem: 'Boiler Pressure Loss',
          solution: 'Dropping pressure usually indicates leaks. We use professional detection to find and repair the source properly.'
        },
        {
          problem: 'Ignition Failures',
          solution: 'Boiler will not fire up? Could be electrode, gas valve, or PCB issues. We diagnose and fix efficiently.'
        },
        {
          problem: 'Radiator Issues',
          solution: 'Cold spots or leaking radiators are common. We repair, replace, or upgrade to ensure even heating throughout your home.'
        }
      ]
    },
    emergencySection: {
      title: 'Portsmouth Emergency Heating',
      description: "When Portsmouth homes lose heating, we respond fast. Our 24-hour emergency service operates every day, ensuring you are never left without heating for long.",
      stats: [
        {
          value: 'Under 90 min',
          label: 'Target Response'
        },
        {
          value: '365 Days',
          label: '24/7 Available'
        },
        {
          value: 'Qualified',
          label: 'Gas Safe Team'
        }
      ]
    },
    testimonialHighlight: "Heating went off on New Year's Day with family visiting at our Southsea house. These guys came out on a bank holiday, found a faulty pump, and had a replacement fitted within hours. Saved the day.",
    closingStatement: "Portsmouth homes need heating engineers who understand coastal properties and local weather. From emergency breakdowns to planned installations, our team delivers the expertise Portsmouth deserves. Keep your home warm - contact us today."
  },

  reading: {
    name: 'Reading',
    slug: 'reading',
    region: 'Berkshire',
    heroTitle: 'Emergency Boiler Repair Reading - Fast Berkshire Heating Engineers',
    heroDescription: 'Reading emergency boiler repairs by Gas Safe registered engineers. 24/7 service across Reading and Berkshire with rapid response.',
    introduction: "Reading's mix of Victorian terraces, suburban family homes, and modern town centre developments all need heating that works reliably. We have been serving Reading and Berkshire for years, understanding the variety of properties and their specific heating requirements. Our engineers know the area well and respond quickly when your boiler breaks down.",
    whyChooseUs: {
      title: 'Why Reading Chooses Our Service',
      points: [
        {
          heading: 'Reading Property Experience',
          description: "From Victorian terraces in Caversham to modern apartments in the Oracle area, we have worked across Reading's full range of properties."
        },
        {
          heading: 'Rapid Response Times',
          description: 'Engineers based in Reading and Berkshire reach most callouts within an hour, whether you are in the town or surrounding areas.'
        },
        {
          heading: 'Straightforward Pricing',
          description: 'We provide clear quotes before starting work, with no hidden fees or surprises. Fair pricing for professional service.'
        }
      ]
    },
    localKnowledge: "Reading's growth means diverse housing stock. We have upgraded heating in period properties around the town centre, maintained systems in expanding suburbs, and serviced modern installations in new developments. This experience with Reading's varied properties ensures we can handle any heating issue efficiently.",
    servicesIntro: "From Caversham to Earley, Tilehurst to Woodley, our Reading team provides",
    commonIssues: {
      title: 'Common Reading Boiler Issues',
      issues: [
        {
          problem: 'Pressure Loss',
          solution: 'Losing pressure indicates leaks somewhere in the system. We locate and repair the source, not just top up temporarily.'
        },
        {
          problem: 'Boiler Not Starting',
          solution: 'Could be ignition, electrical, or gas supply issues. We diagnose the cause and carry parts to fix most problems first visit.'
        },
        {
          problem: 'Noisy Operation',
          solution: 'Banging, whistling, or gurgling sounds indicate various faults. We identify the specific cause and resolve it properly.'
        },
        {
          problem: 'Inconsistent Heating',
          solution: 'Some rooms cold while others are hot? Usually a system balancing or pump issue. We diagnose and correct effectively.'
        }
      ]
    },
    emergencySection: {
      title: 'Reading 24/7 Emergency Service',
      description: "When your Reading home loses heating, our emergency service responds quickly. Operating around the clock every day of the year, we ensure you get help when you need it.",
      stats: [
        {
          value: '60 min',
          label: 'Typical Response'
        },
        {
          value: '24/7',
          label: 'Always Available'
        },
        {
          value: 'Gas Safe',
          label: 'Certified Engineers'
        }
      ]
    },
    testimonialHighlight: "Our boiler failed Sunday morning before a cold week. Called these guys, engineer was at our Earley house within the hour, diagnosed a PCB fault, and had it replaced same day. Excellent prompt service.",
    closingStatement: "Reading homes deserve reliable heating and responsive service. From emergency repairs to new installations and regular maintenance, our team provides the professional expertise to keep your Reading home warm and comfortable."
  },

  oxford: {
    name: 'Oxford',
    slug: 'oxford',
    region: 'Oxfordshire',
    heroTitle: 'Emergency Boiler Repair Oxford - Reliable Oxfordshire Heating Engineers',
    heroDescription: 'Oxford emergency boiler repairs available 24/7. Gas Safe engineers serving Oxford and Oxfordshire with fast response.',
    introduction: "Oxford's beautiful historic buildings and diverse housing stock from period cottages to modern developments all need heating that works through Oxfordshire weather. We have been serving Oxford homes for years, understanding both the sensitivity required for listed buildings and the needs of modern properties. Our engineers know Oxford well and respond quickly when heating fails.",
    whyChooseUs: {
      title: 'Why Oxford Residents Choose Us',
      points: [
        {
          heading: 'Oxford Property Specialists',
          description: "Oxford's unique mix of historic and modern properties needs specialist knowledge. We have worked on listed buildings, student housing, and family homes."
        },
        {
          heading: 'Fast Local Response',
          description: 'Engineers based in Oxford and Oxfordshire navigate the city efficiently, reaching most callouts within an hour.'
        },
        {
          heading: 'Professional Service',
          description: 'Clear communication, transparent pricing, and quality workmanship. We explain what needs doing and deliver professional results.'
        }
      ]
    },
    localKnowledge: "Oxford's housing includes challenging historic properties that need sensitive handling alongside modern homes requiring different expertise. We have upgraded heating in listed buildings while respecting conservation requirements, maintained systems in student areas seeing heavy use, and serviced cutting-edge installations. This versatility means we handle any Oxford heating issue effectively.",
    servicesIntro: "From the city centre to Headington, Summertown to Cowley, our Oxford team provides",
    commonIssues: {
      title: 'Oxford Heating Problems We Solve',
      issues: [
        {
          problem: 'Listed Building Challenges',
          solution: 'Historic properties need sensitive heating upgrades. We work within conservation requirements to improve efficiency while respecting original features.'
        },
        {
          problem: 'Pressure Issues',
          solution: 'Older Oxford properties often have complex pipework. We trace leaks professionally and repair them properly.'
        },
        {
          problem: 'Boiler Lockout',
          solution: 'Modern boilers shut down for safety. We diagnose the cause quickly - from flue problems to component faults - and restore operation.'
        },
        {
          problem: 'Inadequate Heat Output',
          solution: 'Older boilers or undersized systems struggle with demand. We assess if upgrading to a modern efficient boiler makes sense.'
        }
      ]
    },
    emergencySection: {
      title: 'Oxford Emergency Heating Service',
      description: "When Oxford homes lose heating, we respond fast. Our 24-hour emergency service operates every day, ensuring you get expert help whenever your boiler breaks down.",
      stats: [
        {
          value: '60-90 min',
          label: 'Response Time'
        },
        {
          value: 'Every Day',
          label: '24/7 Service'
        },
        {
          value: '100%',
          label: 'Gas Safe'
        }
      ]
    },
    testimonialHighlight: "Boiler died on the coldest night of winter at our Jericho house. Called at 11pm, engineer arrived by midnight, diagnosed the problem, and had us warm again within the hour. Outstanding emergency service.",
    closingStatement: "Oxford properties from historic buildings to modern homes deserve heating engineers who understand their unique needs. From emergency repairs to sensitive upgrades and new installations, our team delivers the expertise Oxford deserves. Keep your home warm - get in touch today."
  }
}

export const ALL_CITY_CONTENT = {
  ...CITY_CONTENT,
  ...ADDITIONAL_CITIES
}

export function getCityContent(slug: string): CityContent | undefined {
  return ALL_CITY_CONTENT[slug]
}

export function getCityByName(name: string): CityContent | undefined {
  return Object.values(ALL_CITY_CONTENT).find(
    city => city.name.toLowerCase() === name.toLowerCase()
  )
}
