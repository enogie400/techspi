import HomePage from './pages/HomePage';
import ProgramsPage from './pages/ProgramsPage';
import AdmissionsPage from './pages/AdmissionsPage';
import InstructorsPage from './pages/InstructorsPage';
import BlogListPage from './pages/BlogListPage';
import BlogDetailPage from './pages/BlogDetailPage';
import ContactPage from './pages/ContactPage';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Home',
    path: '/',
    element: <HomePage />
  },
  {
    name: 'Programs',
    path: '/programs',
    element: <ProgramsPage />
  },
  {
    name: 'Admissions',
    path: '/admissions',
    element: <AdmissionsPage />
  },
  {
    name: 'Instructors',
    path: '/instructors',
    element: <InstructorsPage />
  },
  {
    name: 'Blog',
    path: '/blog',
    element: <BlogListPage />
  },
  {
    name: 'Blog Detail',
    path: '/blog/:slug',
    element: <BlogDetailPage />,
    visible: false
  },
  {
    name: 'Contact',
    path: '/contact',
    element: <ContactPage />
  }
];

export default routes;
