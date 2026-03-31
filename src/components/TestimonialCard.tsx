import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Testimonial } from '@/types/types';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const initials = testimonial.student_name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  return (
    <Card className="h-full border-border">
      <CardContent className="pt-6">
        <div className="mb-4 flex items-center space-x-4">
          <Avatar className="h-12 w-12">
            <AvatarImage src={testimonial.photo_url} alt={testimonial.student_name} />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">{testimonial.student_name}</p>
            <p className="text-sm text-muted-foreground">{testimonial.program}</p>
          </div>
        </div>
        <p className="text-sm italic text-muted-foreground">"{testimonial.quote}"</p>
      </CardContent>
    </Card>
  );
}
