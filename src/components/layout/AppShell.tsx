import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TooltipProvider } from '@/components/ui/Tooltip';
import { FolderSetup } from '@/components/FolderSetup';
import { useFsStore } from '@/stores/fsStore';
import { loadFromDirectory, setupFsSync } from '@/lib/fsSync';

export function AppShell() {
  const status = useFsStore((s) => s.status);
  const dirHandle = useFsStore((s) => s.dirHandle);

  useEffect(() => {
    if (status === 'ready' && dirHandle) {
      loadFromDirectory(dirHandle).then(() => setupFsSync(dirHandle));
    }
  }, [status, dirHandle]);

  return (
    <TooltipProvider>
      <div className="flex h-screen w-screen overflow-hidden bg-[--color-bg-base]">
        {typeof window.showDirectoryPicker === 'function' && status === 'idle' && <FolderSetup />}
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </TooltipProvider>
  );
}
