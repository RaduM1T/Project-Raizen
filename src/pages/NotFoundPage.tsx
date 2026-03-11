import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';

export function NotFoundPage() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold text-[--color-text-primary]">404</h1>
      <p className="text-[--color-text-muted]">Page not found</p>
      <Button asChild variant="secondary">
        <Link to="/dashboard">Go to Dashboard</Link>
      </Button>
    </div>
  );
}
