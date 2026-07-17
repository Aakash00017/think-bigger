import { cn } from '../../lib/cn';

export function GradientBackground({ className }) {
  return (
    <div className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)} aria-hidden="true">
      <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-accent-blue/20 blur-[120px] animate-float" />
      <div
        className="absolute top-1/3 right-0 h-80 w-80 rounded-full bg-accent-violet/20 blur-[120px] animate-float"
        style={{ animationDelay: '2s' }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-accent-blue/10 blur-[100px] animate-float"
        style={{ animationDelay: '4s' }}
      />
    </div>
  );
}
