import { useEffect, useState } from 'react';
import InstructorCard from '@/components/InstructorCard';
import { getInstructors } from '@/db/api';
import type { Instructor } from '@/types/types';

export default function InstructorsPage() {
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchInstructors() {
      try {
        const data = await getInstructors();
        setInstructors(data);
      } catch (error) {
        console.error('Error fetching instructors:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchInstructors();
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-background to-primary/5 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Our <span className="gradient-text">Expert Instructors</span>
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              Learn from industry leaders and experienced professionals who are passionate about sharing their knowledge and helping you succeed.
            </p>
          </div>
        </div>
      </section>

      {/* Instructors Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-96 rounded-lg bg-muted animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {instructors.map((instructor) => (
                <InstructorCard key={instructor.id} instructor={instructor} showFullBio />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
