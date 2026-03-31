import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import type { Program } from '@/types/types';

interface ProgramCardProps {
  program: Program;
  showDetails?: boolean;
}

export default function ProgramCard({ program, showDetails = false }: ProgramCardProps) {
  return (
    <Card className="group h-full transition-all duration-300 hover:shadow-lg neon-glow-hover border-border">
      <CardHeader>
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10 text-4xl">
          {program.icon}
        </div>
        <CardTitle className="text-xl">{program.name}</CardTitle>
        <CardDescription className="line-clamp-2">{program.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {showDetails && (
          <>
            <div>
              <h4 className="mb-2 text-sm font-semibold">Key Topics:</h4>
              <ul className="space-y-1">
                {program.key_topics.map((topic, index) => (
                  <li key={index} className="flex items-center text-sm text-muted-foreground">
                    <span className="mr-2 text-primary">•</span>
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div>
                <span className="font-semibold">Duration:</span>
                <span className="ml-2 text-muted-foreground">{program.duration}</span>
              </div>
            </div>
            <div className="text-sm">
              <span className="font-semibold">Format:</span>
              <span className="ml-2 text-muted-foreground">{program.format}</span>
            </div>
            <Button asChild className="w-full neon-glow-hover">
              <Link to="/admissions">Apply Now</Link>
            </Button>
          </>
        )}
        {!showDetails && (
          <Button asChild variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
            <Link to="/programs">
              View Program
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
