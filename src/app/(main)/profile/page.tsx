import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { profileData } from '@/lib/data';
import { CheckCircle2, CircleDot, Circle } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ProfileStatus } from '@/lib/data';

function StatusIcon({ status }: { status: ProfileStatus['status'] }) {
    switch (status) {
        case 'completed':
            return <CheckCircle2 className="h-6 w-6 text-green-500 bg-background" />;
        case 'current':
            return <CircleDot className="h-6 w-6 text-primary bg-background" />;
        case 'pending':
            return <Circle className="h-6 w-6 text-muted-foreground bg-background" />;
    }
}

function StatusTracker() {
  const { applicationStatus: steps } = profileData;

  return (
    <div className="relative pl-6">
      {steps.map((step, index) => (
        <div key={step.id} className="relative pb-10">
          {index < steps.length - 1 && (
            <div
              className="absolute -left-px top-5 h-full w-0.5"
              style={{
                left: '0.6875rem',
                backgroundColor: step.status === 'completed' && steps[index + 1].status !== 'pending' ? 'hsl(var(--primary))' : 'hsl(var(--border))'
              }}
            />
          )}
          <div className="absolute top-2" style={{ left: '-0.1rem' }}>
            <StatusIcon status={step.status} />
          </div>
          <div className="ml-8">
            <p className={cn(
              "font-semibold",
              step.status === 'current' && 'text-primary'
            )}>
              {step.title}
            </p>
            <p className="text-sm text-muted-foreground">{step.date}</p>
            <p className="text-sm mt-1">{step.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}


export default function ProfilePage() {
  const { user } = profileData;

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center gap-4 pt-4">
        <Avatar className="h-24 w-24 border-2 border-primary">
          <AvatarImage src={user.avatarUrl} alt={user.name} />
          <AvatarFallback className="text-3xl">
            {user.name.split(' ').map((n) => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <div className="text-center">
          <h2 className="text-2xl font-bold">{user.name}</h2>
          <p className="text-muted-foreground">Immigration Applicant</p>
        </div>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Application Status</CardTitle>
        </CardHeader>
        <CardContent>
          <StatusTracker />
        </CardContent>
      </Card>
    </div>
  );
}
