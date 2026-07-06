import { AlertTriangle } from 'lucide-react';
import Button from '@components/ui/Button';

/** Shown in place of content when a fetch fails — never a blank page or raw stack trace. */
export default function ErrorState({ title = 'Something went wrong', message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-danger/20 bg-danger-light/40 px-6 py-16 text-center">
      <div className="grid h-12 w-12 place-items-center rounded-full bg-danger/10 text-danger">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <h3 className="text-base font-bold text-secondary">{title}</h3>
      {message && <p className="max-w-sm text-sm text-secondary/60">{message}</p>}
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry} className="mt-2">
          Try again
        </Button>
      )}
    </div>
  );
}
