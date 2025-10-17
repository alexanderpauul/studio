import { PlaceHolderImages } from '@/lib/placeholder-images';

const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

export interface User {
  id: string;
  name: string;
  avatarUrl: string;
}

export interface Post {
  id: string;
  userId: string;
  content: string;
  imageUrl?: string;
  imageHint?: string;
  likes: number;
  comments: number;
  createdAt: string;
  category?: 'Dominican' | 'Indian' | 'Nigerian' | 'Mexican';
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface ProfileStatus {
    id: number;
    title: string;
    date: string;
    description: string;
    status: 'completed' | 'current' | 'pending';
}

export const users: User[] = [
  { id: 'u1', name: 'Maria Garcia', avatarUrl: getImage('user-1') },
  { id: 'u2', name: 'John Doe', avatarUrl: getImage('user-2') },
  { id: 'u3', name: 'Aisha Khan', avatarUrl: getImage('user-3') },
  { id: 'u4', name: 'Chinedu Okoro', avatarUrl: getImage('user-4') },
  { id: 'u5', name: 'Sofia Reyes', avatarUrl: getImage('user-5') },
  { id: 'u6', name: 'David Chen', avatarUrl: getImage('user-6') },
];

export const posts: Post[] = [
  {
    id: 'p1',
    userId: 'u1',
    content: "Just got my visa approved! Thanks to this community for all the help and support. The journey was long, but it's finally over. Feeling so grateful and excited for the next chapter in the US!",
    likes: 125,
    comments: 18,
    createdAt: '2h ago',
    category: 'Dominican',
  },
  {
    id: 'p2',
    userId: 'u3',
    content: "Sharing some pictures from our recent community picnic. It was so wonderful to connect with fellow immigrants and share our stories. The food was amazing too! #CommunityLove",
    imageUrl: getImage('post-2'),
    imageHint: "food market",
    likes: 230,
    comments: 45,
    createdAt: '1d ago',
    category: 'Indian',
  },
  {
    id: 'p3',
    userId: 'u4',
    content: "Any tips for finding affordable housing in the Houston area? Moving there next month and would appreciate any leads. Thank you in advance!",
    likes: 78,
    comments: 32,
    createdAt: '3d ago',
    category: 'Nigerian',
  },
  {
    id: 'p4',
    userId: 'u5',
    content: "Celebrating my one-year anniversary of moving to the States! It's been a rollercoaster of a year, but I've learned so much. Here's a photo from my first week here.",
    imageUrl: getImage('post-1'),
    imageHint: "city street",
    likes: 450,
    comments: 88,
    createdAt: '5d ago',
    category: 'Mexican',
  },
  {
    id: 'p5',
    userId: 'u2',
    content: "Has anyone successfully navigated the Green Card process through employment? Looking for advice on the PERM labor certification stage.",
    likes: 92,
    comments: 56,
    createdAt: '6d ago',
  },
];

export const faqs: FAQ[] = [
    {
        id: 'faq1',
        question: 'What types of visas can I apply for?',
        answer: 'There are several types of visas, including tourist visas (B-2), student visas (F-1), work visas (H-1B, L-1), and immigrant visas for permanent residency. The type of visa you should apply for depends on the purpose of your travel to the United States.'
    },
    {
        id: 'faq2',
        question: 'How do I check my application status?',
        answer: 'You can check your application status online through the official U.S. Citizenship and Immigration Services (USCIS) website. You will need your receipt number to track your case.'
    },
    {
        id: 'faq3',
        question: 'What documents are required for a visa interview?',
        answer: 'Required documents typically include your passport, DS-160 confirmation page, application fee payment receipt, and a passport photo. Additional documents may be required based on the visa category, such as financial statements, employment letters, or university acceptance letters.'
    },
    {
        id: 'faq4',
        question: 'How long does the visa application process take?',
        answer: 'Processing times vary significantly depending on the visa type, the country of application, and individual case circumstances. It can range from a few weeks to several months or even years.'
    },
    {
        id: 'faq5',
        question: 'Can I work in the U.S. on a tourist visa?',
        answer: 'No, you are not permitted to engage in employment in the United States while on a tourist visa (B-1/B-2). You must obtain the appropriate work visa to be legally employed.'
    }
];

export const profileData = {
    user: users[0],
    applicationStatus: [
        { id: 1, title: 'Application Submitted', date: 'Jan 15, 2024', description: 'Your application has been received.', status: 'completed' },
        { id: 2, title: 'Biometrics Appointment', date: 'Feb 10, 2024', description: 'Fingerprinting and photo taken.', status: 'completed' },
        { id: 3, title: 'Interview Scheduled', date: 'June 5, 2024', description: 'Your interview is scheduled at the local USCIS office.', status: 'current' },
        { id: 4, title: 'Case Decision', date: 'Pending', description: 'A decision will be made after your interview.', status: 'pending' },
        { id: 5, title: 'Green Card Mailed', date: 'Pending', description: 'Your card will be mailed to your address on file.', status: 'pending' },
    ] as ProfileStatus[]
}
