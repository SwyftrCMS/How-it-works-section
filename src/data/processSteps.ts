export interface ProcessStep {
  id: number;
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt: string;
}

export interface IndustryItem {
  id: string;
  label: string;
}

export const INDUSTRIES: IndustryItem[] = [
  { id: 'construction', label: 'Construction' },
  { id: 'accounting', label: 'Accounting' },
  { id: 'it', label: 'IT' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'rental', label: 'Rental / Hiring' },
  { id: 'logistics', label: 'Logistics' },
];

export const STEP_1_WEBCAM_IMAGE =
  '/src/assets/images/photo_step_1_webcam_square_1797248105184.jpg';

export const PROCESS_HEADER = {
  title: 'How we work',
  subtitle: 'Five easy steps',
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 1,
    title: '1. Start with a 10-minute chat',
    description:
      'Tell us about your business and what you’d like help with. You don’t need to know exactly what to ask for. If we can help, we’ll arrange a time to talk through the details.',
    imageSrc: '/src/assets/images/photo_step_1_laptop_back_v4_1797248104035.jpg',
    imageAlt:
      'Man at a sunlit Australian cafe on a video call with the back of his laptop facing the camera',
  },
  {
    id: 2,
    title: '2. Work out what you need',
    description:
      'We’ll talk through what you want to achieve, your budget and when you need it. We’ll explain which of our packages would suit you or what we’d recommend building specifically for your business.',
    imageAlt:
      'Interactive planning blueprint showing scope, milestones, and deliverables coming together',
  },
  {
    id: 3,
    title: '3. Review your quote and get started',
    description:
      'You’ll receive a quote and a service agreement setting out what we’ll build, how much it will cost, the expected timeline and which revisions are included. If you’re happy to go ahead, sign the agreement and pay 50% upfront. Once we’ve received both, we’ll start detailed planning and development.',
    imageSrc: '/src/assets/images/photo_step_3_ipad_v2_1797246486745.jpg',
    imageAlt:
      'Construction and engineering manager signing a PDF quote and service agreement on an iPad',
  },
  {
    id: 4,
    title: '4. Try it before launch',
    description:
      'Once we’ve built and tested your project, you’ll get to try it and give us feedback. We’ll complete the revisions included in your agreement. The remaining 50% is due once that work is complete and before we go live.',
    imageSrc: '/src/assets/images/photo_step_4_cleanwall_v4_1797247043255.jpg',
    imageAlt:
      'Rental team testing a web application prototype together on a laptop and tablet',
  },
  {
    id: 5,
    title: '5. Go live and choose your support',
    description:
      'We’ll launch your project so your team or customers can start using it. We’ll take care of any follow-up revisions covered by your agreement. If you’d like ongoing help after launch, you can choose a support package.',
    imageSrc: '/src/assets/images/photo_step_5_studio_v4_1797247044152.jpg',
    imageAlt:
      'Civil engineering team working on their newly launched system in a tidy boutique studio',
  },
];
