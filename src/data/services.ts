export type ServiceCategory = 'all' | 'daily-living' | 'community-transport' | 'home-independence';

export interface NdisService {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  highlights: string[];
  featured?: boolean;
}

export const CONTACT_INFO = {
  businessName: 'Shingal Community Care',
  legalName: 'Shingal Community Care Pty Ltd',
  phoneDisplay: '0484 062 496',
  phoneHref: 'tel:0484062496',
  primaryEmail: 'admin@shingalcommunitycare.com.au',
  secondaryEmail: 'shingalcare@gmail.com',
  websiteDisplay: 'www.shingalcommunitycare.com',
  location: 'Toowoomba & Near by area, QLD 4350',
  motto: 'Together, we care for a better tomorrow.',
  values: ['Care', 'Respect', 'Dignity', 'Community'] as const,
};

export const NDIS_SERVICES: NdisService[] = [
  {
    id: 'personal-care',
    number: '01',
    title: 'Personal Care & Daily Living',
    category: 'daily-living',
    categoryLabel: 'Daily Living',
    featured: true,
    summary:
      'Respectful, one-on-one assistance with daily personal routines at home so you feel comfortable, safe, and in control of your day.',
    highlights: [
      'Morning and evening showering, dressing, and grooming routines',
      'Meal preparation, nutrition support, and hydration reminders',
      'Medication prompting and mobility assistance around the home',
    ],
  },
  {
    id: 'community-access',
    number: '02',
    title: 'Community Access & Social Participation',
    category: 'community-transport',
    categoryLabel: 'Community & Transport',
    summary:
      'Dedicated support workers to accompany you to local clubs, cultural gatherings, recreation, appointments, and social outings.',
    highlights: [
      'Attending community groups, religious services, and cultural events',
      'Shopping trips, library visits, and fitness or hobby activities',
      'Building confidence in social spaces at your own pace',
    ],
  },
  {
    id: 'assist-travel',
    number: '03',
    title: 'Assist-Travel & Transport',
    category: 'community-transport',
    categoryLabel: 'Community & Transport',
    summary:
      'Reliable, door-to-door transport assistance for medical appointments, work, education, and everyday errands across the Toowoomba region.',
    highlights: [
      'Safe transport to GP, specialist, and allied health appointments',
      'Travel training to help build independence on public transport',
      'Flexible scheduling for regular weekly commitments',
    ],
  },
  {
    id: 'household-tasks',
    number: '04',
    title: 'Household Tasks & Domestic Support',
    category: 'home-independence',
    categoryLabel: 'Home & Independence',
    summary:
      'Practical assistance keeping your home clean, organised, and welcoming while supporting your daily routines.',
    highlights: [
      'General house cleaning, vacuuming, and bathroom upkeep',
      'Laundry, linen changes, and bed making',
      'Grocery planning, unpacking, and kitchen organisation',
    ],
  },
  {
    id: 'independent-living',
    number: '05',
    title: 'Supported Independent Living & Respite',
    category: 'home-independence',
    categoryLabel: 'Home & Independence',
    summary:
      'Tailored ongoing home support and short-term respite care designed to give both participants and family carers peace of mind.',
    highlights: [
      'Consistent support worker matching for continuity of care',
      'Short-term in-home respite so family carers can rest',
      '24/7 flexible roster coverage tailored to your NDIS plan',
    ],
  },
  {
    id: 'capacity-building',
    number: '06',
    title: 'Daily Life Skills & Capacity Building',
    category: 'daily-living',
    categoryLabel: 'Daily Living',
    summary:
      'Practical coaching alongside everyday tasks to help you strengthen independence in cooking, budgeting, and household routines.',
    highlights: [
      'Step-by-step cooking and meal planning skills',
      'Organising weekly schedules, mail, and appointments',
      'Support tailored to your individual NDIS plan goals',
    ],
  },
];

export const ONBOARDING_STEPS = [
  {
    step: '01',
    title: 'Get in Touch',
    description:
      'Call 0484 062 496 or send an enquiry online. You can reach out directly as a participant, family member, or Support Coordinator.',
  },
  {
    step: '02',
    title: 'Meet & Plan Together',
    description:
      'We arrange an informal conversation in Toowoomba or by phone to understand your goals, cultural preferences, and preferred roster.',
  },
  {
    step: '03',
    title: 'Start Your Support',
    description:
      'We match you with consistent, qualified support workers and finalise a clear service agreement with no hidden fees.',
  },
];

export const FUNDING_OPTIONS = [
  {
    title: 'NDIA-Managed',
    subtitle: 'Agency-Managed Plans',
    description:
      'As an NDIS Registered Provider, we claim directly through the NDIA portal on your behalf under standard NDIS Pricing Arrangements.',
  },
  {
    title: 'Plan-Managed',
    subtitle: 'Via Your Plan Manager',
    description:
      'We send clear, itemised invoices straight to your nominated Plan Manager so your budget tracking remains simple and transparent.',
  },
  {
    title: 'Self-Managed',
    subtitle: 'Direct Participant Invoicing',
    description:
      'Full flexibility over your support schedule with straightforward invoices issued directly to you or your nominated representative.',
  },
];
