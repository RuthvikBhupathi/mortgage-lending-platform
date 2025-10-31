/**
 * Site Configuration
 * 
 * Centralized configuration for all site content, branding, and settings.
 * Update this file to change company info, services, contact details, etc.
 * Changes here automatically apply throughout the entire application.
 */

export const SITE = {
  // ==========================================
  // BRANDING
  // ==========================================
  name: 'Sridhar Anchoori',
  tagline: 'Mortgages Made Fast & Easy',
  description: 'Fast approvals, low rates, no-hassle quotes.',
  designation: 'Sr. Loan Officer',
  poweredBy: 'Ensure Home Loans',
  
  // ==========================================
  // CONTACT INFORMATION
  // ==========================================
  phone: '(717) 455-0952',
  email: 'sridhar@ensurehomeloans.com',
  location: 'Celina, Texas',
  address: {
    street: '2636 Precocious Ct',
    city: 'Celina',
    state: 'Texas',
    zip: '75009',
    country: 'USA'
  },
  
  // ==========================================
  // SOCIAL MEDIA (Optional)
  // ==========================================
  social: {
    facebook: 'https://facebook.com/yourcompany',
    twitter: 'https://twitter.com/yourcompany',
    linkedin: 'https://linkedin.com/company/yourcompany',
    instagram: 'https://instagram.com/yourcompany',
    whatsapp: 'https://chat.whatsapp.com/L6PkgDzsuBx8stPaAasEsU',
  },
  
  // ==========================================
  // EXTERNAL LINKS & API KEYS
  // ==========================================
  formUrl: import.meta.env.VITE_GOOGLE_FORM_URL || 'https://forms.google.com/your-form',
  googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '', // Add to .env
  applyUrl: 'https://ensurehomeloans.my1003app.com/2740217/register',
  
  // Google Form Entry IDs (Update these with your actual form entry IDs)
  formEntryIds: {
    name: 'entry.310050355',
    phone: 'entry.1597529943',
    email: 'entry.442009807',
    message: 'entry.623385425'
  },
  
  // ==========================================
  // SERVICES
  // ==========================================
  services: [
    {
      id: 1,
      title: 'First Time Buyers',
      description: 'Buying your first home is exciting. Let us help you choose the right loan with the best terms.',
      features: [
        'Low down payment options',
        'First-time buyer programs',
        'Step-by-step guidance',
        'Credit counseling'
      ],
      icon: 'home'
    },
    {
      id: 2,
      title: 'FHA Home Loans',
      description: 'A great way to secure financing for borrowers who have less money to put down on a new house.',
      features: [
        'Low down payment (3.5%)',
        'Flexible credit requirements',
        'Competitive rates',
        'Government-backed security'
      ],
      icon: 'shield'
    },
    {
      id: 3,
      title: 'Mortgage Refinancing',
      description: 'Take advantage of historic low rates and start saving more of your hard-earned money each and every month.',
      features: [
        'Lower monthly payments',
        'Reduce loan term',
        'Cash-out refinancing',
        'No-cost options available'
      ],
      icon: 'refresh'
    },
    {
      id: 4,
      title: 'Loans for Veterans',
      description: 'Helping those who have served or are presently serving in the U.S. Military become homeowners.',
      features: [
        'No down payment required',
        'No PMI required',
        'Competitive rates',
        'Dedicated support'
      ],
      icon: 'star'
    }
  ],
  
  // ==========================================
  // PROCESS STEPS
  // ==========================================
  process: [
    {
      step: 1,
      title: 'Contact Us',
      description: 'Get started by reaching out through our contact form or giving us a call.',
      icon: 'phone'
    },
    {
      step: 2,
      title: 'Needs Analysis',
      description: 'We discuss your goals and determine the best loan options for your situation.',
      icon: 'clipboard'
    },
    {
      step: 3,
      title: 'Verify & Sign',
      description: 'We review all documentation together and get your final approval.',
      icon: 'file-check'
    },
    {
      step: 4,
      title: 'Funding',
      description: 'Your loan is funded and you receive your keys to homeownership.',
      icon: 'check-circle'
    }
  ],
  
  // ==========================================
  // TRUST INDICATORS
  // ==========================================
  trustIndicators: {
    speed: {
      value: 'Fast',
      description: 'Lending Approvals'
    },
    pricing: {
      value: 'Low',
      description: 'Rates & Industry Low Fees'
    },
    satisfaction: {
      value: '98%',
      description: 'Would Recommend Us'
    }
  },
  
  // ==========================================
  // CALCULATOR DEFAULTS
  // ==========================================
  calculator: {
    defaults: {
      loanAmount: 300000,
      downPayment: 60000,
      interestRate: 6.5,
      loanTerm: 30
    },
    ranges: {
      loanAmount: {
        min: 50000,
        max: 1000000,
        step: 10000
      },
      downPayment: {
        min: 0,
        maxPercent: 0.5,
        step: 5000
      },
      interestRate: {
        min: 2,
        max: 12,
        step: 0.1
      },
      loanTerms: [15, 20, 30]
    }
  },
  
  // ==========================================
  // CALL TO ACTION MESSAGES
  // ==========================================
  cta: {
    hero: {
      primary: 'Calculate Now',
      secondary: 'Free Quote'
    },
    contact: {
      headline: 'Goodbye Paperwork. Hello Quick Approval.',
      subheadline: 'Save Your Time & Apply Online. Guaranteed Lowest Rates!',
      buttonText: 'Apply Now'
    }
  },
  
  // ==========================================
  // DISCLAIMERS & LEGAL
  // ==========================================
  disclaimers: {
    rates: 'Rates are approximate and subject to change without notice. Actual rates may vary based on credit score, loan amount, and other factors.',
    calculator: 'This calculator is for informational purposes only and does not constitute a loan offer or commitment.',
    nmls: 'NMLS #2740217',
    ensureHomeLoans: 'Ensure Home Loans',
    license: 'Licensed in Pennsylvania'
  },
  
  // ==========================================
  // BUSINESS HOURS
  // ==========================================
  hours: {
    weekdays: 'Monday - Friday: 9:00 AM - 6:00 PM',
    saturday: 'Saturday: 10:00 AM - 4:00 PM',
    sunday: 'Sunday: Closed',
    timezone: 'Easter Daylight Time (EDT)'
  },
  
  // ==========================================
  // FOOTER LINKS
  // ==========================================
  footerLinks: {
    company: [
      { label: 'About Us', url: '/about' },
      { label: 'Contact', url: '/contact' },
      { label: 'Careers', url: '/careers' }
    ],
    resources: [
      { label: 'FAQ', url: '/faq' },
      { label: 'Blog', url: '/blog' },
      { label: 'Calculators', url: '/calculators' }
    ],
    legal: [
      { label: 'Privacy Policy', url: '/privacy' },
      { label: 'Terms of Service', url: '/terms' },
      { label: 'Accessibility', url: '/accessibility' }
    ]
  },
  
  // ==========================================
  // SEO / META DATA
  // ==========================================
  seo: {
    title: 'Sridhar Anchoori - Sr. Loan Officer | Mortgages Made Fast & Easy',
    description: 'Get fast mortgage approvals with low rates and no-hassle quotes. First-time buyers, FHA loans, refinancing, and VA loans available.',
    keywords: 'mortgage, home loan, refinancing, FHA loan, VA loan, first-time home buyer, mortgage calculator',
    author: 'Sridhar Anchoori',
    ogImage: '/images/og-image.jpg'
  },
  
  // ==========================================
  // TESTIMONIALS (Optional)
  // ==========================================
  testimonials: [
    {
      id: 1,
      name: 'John Smith',
      location: 'Sacramento, CA',
      rating: 5,
      text: 'The team at Bright Right Mortgages made buying my first home incredibly easy. They explained everything clearly and got me a great rate!',
      date: '2024-09-15'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      location: 'San Francisco, CA',
      rating: 5,
      text: 'Refinancing was painless. I saved $300 per month and the whole process took less than 3 weeks.',
      date: '2024-08-22'
    },
    {
      id: 3,
      name: 'Mike Rodriguez',
      location: 'Los Angeles, CA',
      rating: 5,
      text: 'As a veteran, I appreciated their knowledge of VA loans. They made the process smooth and stress-free.',
      date: '2024-07-10'
    }
  ],
  
  // ==========================================
  // FEATURES / BENEFITS
  // ==========================================
  features: [
    {
      title: 'Fast Approvals',
      description: 'Get pre-approved in as little as 24 hours',
      icon: 'zap'
    },
    {
      title: 'Low Rates',
      description: 'Competitive rates and industry-low fees',
      icon: 'trending-down'
    },
    {
      title: 'Expert Guidance',
      description: 'Dedicated loan officers to guide you',
      icon: 'user-check'
    },
    {
      title: 'Digital Process',
      description: 'Apply and track your loan online',
      icon: 'smartphone'
    },
    {
      title: 'Flexible Options',
      description: 'Multiple loan programs to fit your needs',
      icon: 'sliders'
    },
    {
      title: 'Trusted Service',
      description: '98% customer satisfaction rating',
      icon: 'award'
    }
  ]
};

export default SITE;