export const SITE = {
  name: 'LendPro',
  tagline: 'Mortgages Made Fast & Easy',
  description: 'Fast approvals, low rates, no-hassle quotes.',
  phone: '(555) 123-4567',
  email: 'info@lendpro.com',
  location: 'Sacramento, California',
  formUrl: import.meta.env.VITE_GOOGLE_FORM_URL || 'https://forms.google.com/your-form',
  disclaimers: {
    rates: 'Rates are approximate and subject to change.',
    calculator: 'This calculator is for informational purposes only.'
  },
  services: [
    {
      id: 1,
      title: 'First Time Buyers',
      description: 'Buying your first home is exciting. Let us help you choose the right loan.'
    },
    {
      id: 2,
      title: 'FHA Home Loans',
      description: 'Great financing for borrowers with less money to put down.'
    },
    {
      id: 3,
      title: 'Mortgage Refinancing',
      description: 'Take advantage of historic low rates and save money monthly.'
    },
    {
      id: 4,
      title: 'Loans for Veterans',
      description: 'Helping those who served become homeowners.'
    }
  ]
};