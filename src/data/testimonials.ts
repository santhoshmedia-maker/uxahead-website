export interface Testimonial {
  quote: string
  name: string
  role: string
  company: string
}

export const testimonials: Testimonial[] = [
  {
    quote: 'There are very few people who really understand the User Experience and Santhosh is one of them.',
    name: 'Praful Waghela',
    role: 'Senior Product Manager',
    company: 'Maersk',
  },
  {
    quote: 'A great UX practitioner and a strong performer in pressurised situations who would be an asset to any team.',
    name: 'Nigel Balchin',
    role: 'Head of UX',
    company: 'Lloyds Banking Group',
  },
  {
    quote: 'I enjoyed our collaboration and saw positive outcomes across our product portfolio.',
    name: 'Tom Hance',
    role: 'Product Manager',
    company: 'BP',
  },
]
