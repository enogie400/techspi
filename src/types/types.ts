export interface Program {
  id: string;
  name: string;
  icon: string;
  description: string;
  key_topics: string[];
  duration: string;
  format: string;
  created_at: string;
}

export interface Instructor {
  id: string;
  name: string;
  title: string;
  expertise: string;
  bio: string;
  photo_url: string;
  linkedin_url?: string;
  created_at: string;
}

export interface Testimonial {
  id: string;
  student_name: string;
  program: string;
  quote: string;
  photo_url: string;
  created_at: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  thumbnail_url: string;
  author: string;
  published_at: string;
  created_at: string;
}

export interface Application {
  id?: string;
  full_name: string;
  email: string;
  phone?: string;
  program: string;
  experience_level: string;
  message?: string;
  status?: string;
  created_at?: string;
}

export interface Contact {
  id?: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status?: string;
  created_at?: string;
}
