import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ExternalLink } from 'lucide-react';
import type { Instructor } from '@/types/types';

interface InstructorCardProps {
  instructor: Instructor;
  showFullBio?: boolean;
}

export default function InstructorCard({ instructor, showFullBio = false }: InstructorCardProps) {
  const initials = instructor.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  return (
    <Card className="group h-full transition-all duration-300 hover:shadow-lg neon-glow-hover border-border">
      <CardHeader className="text-center">
        <div className="mb-4 flex justify-center">
          <Avatar className="h-24 w-24">
            <AvatarImage src={instructor.photo_url} alt={instructor.name} />
            <AvatarFallback className="text-2xl">{initials}</AvatarFallback>
          </Avatar>
        </div>
        <CardTitle className="text-xl">{instructor.name}</CardTitle>
        <CardDescription className="text-sm font-medium text-primary">{instructor.title}</CardDescription>
        <CardDescription className="text-xs">{instructor.expertise}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className={`text-sm text-muted-foreground ${!showFullBio && 'line-clamp-3'}`}>{instructor.bio}</p>
        {instructor.linkedin_url && (
          <a
            href={instructor.linkedin_url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center text-sm text-primary hover:underline"
          >
            LinkedIn Profile
            <ExternalLink className="ml-1 h-3 w-3" />
          </a>
        )}
      </CardContent>
    </Card>
  );
}
