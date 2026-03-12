import { useFsStore } from '@/stores/fsStore';
import { Button } from '@/components/ui/Button';

export function FolderSetup() {
  const { pick, skip, status, error } = useFsStore();
  const loading = status === 'loading';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[--color-bg-base]">
      <div className="flex flex-col items-center gap-4 rounded-xl border border-[--color-border] bg-[--color-bg-surface] p-10 shadow-lg max-w-sm w-full text-center">
        <div className="text-3xl">📁</div>
        <h1 className="text-lg font-semibold text-[--color-text-primary]">Connect a folder</h1>
        <p className="text-sm text-[--color-text-secondary]">
          Choose a local folder where Raizen will read and write your project data as JSON files.
        </p>
        {error && (
          <p className="text-sm text-red-500">{error}</p>
        )}
        <Button onClick={pick} disabled={loading} className="w-full">
          {loading ? 'Opening…' : 'Choose folder'}
        </Button>
        <button onClick={skip} className="text-xs text-[--color-text-tertiary] hover:text-[--color-text-secondary] cursor-pointer">
          Skip for now
        </button>
      </div>
    </div>
  );
}
