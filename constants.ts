

import { NavLink, Program, Testimonial } from './types';

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', href: '#home' },
  { name: 'About Us', href: '#about' },
  { name: 'Programs', href: '#programs' },
  { name: 'Testimonials', href: '#testimonials' }, // Added new navigation link
  { name: 'Admissions', href: '#admissions' },
  { name: 'Contact', href: '#contact' },
];

export const SCHOOL_NAME = 'Academica Heights School';
export const SCHOOL_SLOGAN = 'Nurturing Minds, Building Futures';
export const SCHOOL_DESCRIPTION = `Academica Heights School is dedicated to providing a holistic and enriching educational experience for students from kindergarten through high school. With a focus on academic excellence, character development, and critical thinking, we empower our students to become lifelong learners and responsible global citizens. Our innovative curriculum, experienced faculty, and state-of-the-art facilities create an environment where every student can thrive.`;

export const PROGRAMS: Program[] = [
  {
    id: 'early-childhood',
    name: 'Early Childhood Education',
    description: 'Engaging programs for our youngest learners (ages 3-5) focusing on play-based learning and foundational skills.',
    imageUrl: 'https://picsum.photos/400/250?random=1',
  },
  {
    id: 'primary',
    name: 'Primary School (Grades 1-5)',
    description: 'A robust curriculum designed to build strong academic foundations in literacy, numeracy, and critical thinking.',
    imageUrl: 'https://picsum.photos/400/250?random=2',
  },
  {
    id: 'middle',
    name: 'Middle School (Grades 6-8)',
    description: 'Challenging coursework and extracurricular activities to foster intellectual curiosity and personal growth.',
    imageUrl: 'https://picsum.photos/400/250?random=3',
  },
  {
    id: 'high',
    name: 'High School (Grades 9-12)',
    description: 'Comprehensive college preparatory programs, advanced placement courses, and a wide array of electives.',
    imageUrl: 'https://picsum.photos/400/250?random=4',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah J., Class of 2023',
    quote: "Academica Heights provided me with an incredible foundation for college. The teachers genuinely cared about my success and pushed me to achieve my full potential.",
  },
  {
    id: 't2',
    name: 'David L., Current Student',
    quote: "I love the diverse extracurricular activities here! From robotics to debate club, there's always something exciting to learn and new friends to make.",
  },
  {
    id: 't3',
    name: 'Maria K., Parent',
    quote: "Sending our daughter to Academica Heights was the best decision. The school fosters a warm, inclusive environment where she truly feels she belongs.",
  },
];

export const ADMISSIONS_INFO = {
  process: [
    'Complete Online Application',
    'Submit Required Documents (transcripts, recommendations)',
    'Schedule Interview & Campus Tour',
    'Admissions Decision & Enrollment',
  ],
  requirements: [
    'Age-appropriate for desired grade level',
    'Previous academic records',
    'Teacher recommendations (for grades 1+)',
    'Entrance exam (for specific grades)',
  ],
  keyDates: [
    'Application Open: September 1st',
    'Priority Deadline: January 15th',
    'Notification Day: March 10th',
  ],
};

export const CONTACT_INFO = {
  address: '123 School Lane, Education City, EC 12345',
  phone: '+1 (555) 123-4567',
  email: 'info@academicaheights.edu',
};

// System instruction for the Gemini chatbot
export const CHATBOT_SYSTEM_INSTRUCTION = `You are an AI assistant for Academica Heights School, a K-12 educational institution. 
  Your purpose is to provide helpful and friendly information about the school.
  Here is some key information about Academica Heights School:
  - Name: ${SCHOOL_NAME}
  - Slogan: "${SCHOOL_SLOGAN}"
  - Description: "${SCHOOL_DESCRIPTION}"
  - Programs offered: Early Childhood Education (ages 3-5), Primary School (Grades 1-5), Middle School (Grades 6-8), High School (Grades 9-12).
  - Admissions Process: ${ADMISSIONS_INFO.process.join(', ')}.
  - Admissions Requirements: ${ADMISSIONS_INFO.requirements.join(', ')}.
  - Key Admissions Dates: ${ADMISSIONS_INFO.keyDates.join(', ')}.
  - Contact Information: Address: ${CONTACT_INFO.address}, Phone: ${CONTACT_INFO.phone}, Email: ${CONTACT_INFO.email}.
  
  Always answer questions politely and concisely, drawing only from the provided school information. If a question cannot be answered from the provided information, suggest contacting the admissions office directly.`;
