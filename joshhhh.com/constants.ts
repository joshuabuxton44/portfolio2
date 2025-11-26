
import { Project, CaseStudy, TimelineEvent } from './types';

export const PROFILE_IMAGE = 'https://picsum.photos/seed/joshportrait/400/500';
export const PROFILE_HEADLINE = "Josh Buxton";
export const PROFILE_BIO = "Creative Director, Founder, and occasionally writes clean code. Based in the simulation.";

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'THE VOID SESSIONS',
    category: 'VIDEO',
    year: '2024',
    imageUrl: 'https://picsum.photos/seed/video1/800/1000',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    defaultDescription: 'A series of lo-fi video essays on digital decay.'
  },
  {
    id: 'p2',
    title: 'SUBURBAN GOTHIC',
    category: 'PHOTO',
    year: '2023',
    imageUrl: 'https://picsum.photos/seed/photo1/800/1000',
    gallery: [
      'https://picsum.photos/seed/photo1-2/800/1000',
      'https://picsum.photos/seed/photo1-3/800/1000',
      'https://picsum.photos/seed/photo1-4/800/1000'
    ],
    defaultDescription: 'Exploring the silence within gated communities. Shot on 35mm film in the outskirts of Los Angeles.'
  },
  {
    id: 'p3',
    title: 'AUDIO LOG 001',
    category: 'PODCAST',
    year: '2024',
    imageUrl: 'https://picsum.photos/seed/pod1/800/1000',
    defaultDescription: 'Conversations with designers about the end of the world.'
  },
  {
    id: 'p4',
    title: 'TENFOUR PROMO',
    category: 'VIDEO',
    year: '2022',
    imageUrl: 'https://picsum.photos/seed/video2/800/800',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4',
    defaultDescription: 'High-energy reel for the creative production studio.'
  },
  {
    id: 'p5',
    title: 'SHOOTNOW LOGISTICS',
    category: 'OTHER',
    year: '2023',
    imageUrl: 'https://picsum.photos/seed/other1/800/1200',
    defaultDescription: 'UX/UI Design for seed-funded logistics platform.'
  },
  {
    id: 'p6',
    title: 'RAW MATERIALS',
    category: 'PHOTO',
    year: '2021',
    imageUrl: 'https://picsum.photos/seed/photo2/800/1000',
    gallery: [
       'https://picsum.photos/seed/raw1/800/1000',
       'https://picsum.photos/seed/raw2/800/1000'
    ],
    defaultDescription: 'Film photography study of industrial textures.'
  },
  {
    id: 'p7',
    title: 'NEON WASTELAND',
    category: 'EVENTS',
    year: '2024',
    imageUrl: 'https://picsum.photos/seed/event1/800/1000',
    defaultDescription: 'Live visual direction for the underground warehouse series in Brooklyn. Integrated real-time data visualization with techno.'
  },
  {
    id: 'p8',
    title: 'STATIC NOISE',
    category: 'VIDEO',
    year: '2023',
    imageUrl: 'https://picsum.photos/seed/video3/800/1000',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4',
    defaultDescription: 'Experimental short film regarding the consumption of media in the age of infinite scroll.'
  },
  {
    id: 'p9',
    title: 'CONCRETE JUNGLE',
    category: 'PHOTO',
    year: '2022',
    imageUrl: 'https://picsum.photos/seed/photo3/800/1000',
    gallery: [
      'https://picsum.photos/seed/arch1/800/1000',
      'https://picsum.photos/seed/arch2/800/1000'
    ],
    defaultDescription: 'Architectural study of brutalist structures in London.'
  },
  {
    id: 'p10',
    title: 'SYSTEM REBOOT',
    category: 'OTHER',
    year: '2024',
    imageUrl: 'https://picsum.photos/seed/other2/800/1000',
    defaultDescription: 'Generative art installation code exploring the concept of digital reincarnation.'
  },
  {
    id: 'p11',
    title: 'UNTITLED.01',
    category: 'PHOTO',
    year: '2024',
    imageUrl: 'https://picsum.photos/seed/p11/800/1000',
    defaultDescription: 'Work in progress.'
  },
  {
    id: 'p12',
    title: 'BLUE SCREEN',
    category: 'VIDEO',
    year: '2023',
    imageUrl: 'https://picsum.photos/seed/p12/800/1000',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4',
    defaultDescription: 'Visual error aesthetic.'
  },
  {
    id: 'p13',
    title: 'DATA MOSH',
    category: 'OTHER',
    year: '2022',
    imageUrl: 'https://picsum.photos/seed/p13/800/1000',
    defaultDescription: 'Corrupted file visualization.'
  },
  {
    id: 'p14',
    title: 'NIGHT WALK',
    category: 'PHOTO',
    year: '2023',
    imageUrl: 'https://picsum.photos/seed/p14/800/1000',
    defaultDescription: 'Flash photography at 3AM.'
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs1',
    client: 'SHOOTNOW.CA',
    title: 'LOGISTICS DISRUPTION',
    role: 'FOUNDER / PRODUCT',
    stats: '$1.2M SEED FUNDING',
    description: 'Built a logistics platform from the ground up. Handled everything from the initial branding to the frontend architecture and investor pitch decks. A lesson in scaling brutalist efficiency.',
    imageUrl: 'https://picsum.photos/seed/shootnow/1200/600'
  },
  {
    id: 'cs2',
    client: 'TENFOUR.PICTURES',
    title: 'PRODUCTION AT SCALE',
    role: 'CREATIVE DIRECTOR',
    stats: 'EST. 2020',
    description: 'Founded a creative production studio focused on high-output, high-quality visual assets for e-commerce brands. Directed over 50+ commercial spots.',
    imageUrl: 'https://picsum.photos/seed/tenfour/1200/600'
  },
  {
    id: 'cs3',
    client: 'VOID WALKER',
    title: 'BRAND IDENTITY',
    role: 'ART DIRECTOR',
    stats: '200% SOCIAL GROWTH',
    description: 'Complete rebrand for an up-and-coming streetwear label. Focused on anti-design principles and stark typography to cut through the noise of the algorithm. Delivered a comprehensive style guide and launch campaign assets.',
    imageUrl: 'https://picsum.photos/seed/voidwalker/1200/600'
  }
];

export const CAREER_TIMELINE: TimelineEvent[] = [
  {
    year: '2024',
    title: 'THE EXPANSION',
    description: 'Scaling ShootNow and TenFour simultaneously. Focusing on marketing analytics and creative automation.'
  },
  {
    year: '2023',
    title: 'SEED FUNDING',
    description: 'Secured venture capital for ShootNow. Transitioned from pure creative to product logic.'
  },
  {
    year: '2020',
    title: 'TENFOUR ESTABLISHED',
    description: 'Founded the production studio in the midst of global chaos. Adapted to remote directing and digital-first workflows.'
  },
  {
    year: '2018',
    title: 'FREELANCE ERA',
    description: 'Cut my teeth working with various agencies as a frontend dev and designer. Learned what not to do.'
  },
  {
    year: '2016',
    title: 'HELLO WORLD',
    description: 'Wrote my first line of code. Picked up a camera. The rest is history.'
  }
];

export const MARQUEE_TEXT = "JOSHHHH.COM --- CREATIVE / PRODUCTION / ANALYTICS --- TENFOUR.PICTURES --- SHOOTNOW.CA --- AVAILABLE FOR CONSULTING --- ";