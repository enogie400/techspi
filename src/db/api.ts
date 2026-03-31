import { supabase } from './supabase';
import type { Program, Instructor, Testimonial, BlogPost, Application, Contact } from '@/types/types';

// Programs
export async function getPrograms(): Promise<Program[]> {
  const { data, error } = await supabase
    .from('programs')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
}

// Instructors
export async function getInstructors(): Promise<Instructor[]> {
  const { data, error } = await supabase
    .from('instructors')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
}

export async function getFeaturedInstructors(limit = 3): Promise<Instructor[]> {
  const { data, error } = await supabase
    .from('instructors')
    .select('*')
    .order('created_at', { ascending: true })
    .limit(limit);

  if (error) throw error;
  return Array.isArray(data) ? data : [];
}

// Testimonials
export async function getTestimonials(): Promise<Testimonial[]> {
  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
}

// Blog Posts
export async function getBlogPosts(category?: string): Promise<BlogPost[]> {
  let query = supabase
    .from('blog_posts')
    .select('*')
    .order('published_at', { ascending: false });

  if (category && category !== 'All') {
    query = query.eq('category', category);
  }

  const { data, error } = await query;

  if (error) throw error;
  return Array.isArray(data) ? data : [];
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function getRelatedBlogPosts(currentSlug: string, category: string, limit = 3): Promise<BlogPost[]> {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('category', category)
    .neq('slug', currentSlug)
    .order('published_at', { ascending: false })
    .limit(limit);

  if (error) throw error;
  return Array.isArray(data) ? data : [];
}

// Applications
export async function submitApplication(application: Application): Promise<void> {
  const applicationData = {
    full_name: application.full_name,
    email: application.email,
    phone: application.phone || null,
    program: application.program,
    experience_level: application.experience_level,
    message: application.message || null,
  };

  const { error } = await supabase
    .from('applications')
    .insert(applicationData);

  if (error) throw error;
}

// Contacts
export async function submitContact(contact: Contact): Promise<void> {
  const contactData = {
    name: contact.name,
    email: contact.email,
    subject: contact.subject,
    message: contact.message,
  };

  const { error } = await supabase
    .from('contacts')
    .insert(contactData);

  if (error) throw error;
}
