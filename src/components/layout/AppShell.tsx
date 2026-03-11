import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TooltipProvider } from '@/components/ui/Tooltip';

export function AppShell() {
  return (
    <TooltipProvider>
      <div className="flex h-screen w-screen overflow-hidden bg-[--color-bg-base]">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </TooltipProvider>
  );
}
