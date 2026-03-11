import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/cn';
import { Avatar } from '@/components/ui/Avatar';
import { useUserStore } from '@/stores/userStore';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: HomeIcon },
  { to: '/backlog',   label: 'Backlog',    icon: ListIcon },
  { to: '/board',     label: 'Board',      icon: BoardIcon },
  { to: '/sprints',   label: 'Sprints',    icon: SprintIcon },
  { to: '/reports',   label: 'Reports',    icon: ChartIcon },
];

export function Sidebar() {
  const { users, currentUserId } = useUserStore();
  const currentUser = users[currentUserId];

  return (
    <aside className="flex h-full w-56 flex-col border-r border-[--color-border] bg-[--color-bg-surface]">
      {/* Logo */}
      <div className="flex h-14 items-center gap-2 px-4 border-b border-[--color-border]">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[--color-accent]">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 13L8 3l5 10H3z" fill="white"/>
          </svg>
        </div>
        <span className="font-semibold text-[--color-text-primary]">Raizen</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-2 px-2">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors mb-0.5',
                isActive
                  ? 'bg-[--color-accent-subtle] text-[--color-accent-text] font-medium'
                  : 'text-[--color-text-muted] hover:bg-[--color-bg-elevated] hover:text-[--color-text-primary]'
              )
            }
          >
            <Icon />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Current user */}
      {currentUser && (
        <div className="border-t border-[--color-border] p-4 flex items-center gap-2">
          <Avatar name={currentUser.name} color={currentUser.color} size="sm" />
          <div className="min-w-0">
            <p className="text-xs font-medium text-[--color-text-primary] truncate">{currentUser.name}</p>
            <p className="text-xs text-[--color-text-muted] truncate">{currentUser.email}</p>
          </div>
        </div>
      )}
    </aside>
  );
}

function HomeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2 6.5L8 2l6 4.5V14H10v-4H6v4H2V6.5z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round"/>
    </svg>
  );
}

function ListIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2 4h12M2 8h12M2 12h8" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/>
    </svg>
  );
}

function BoardIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <rect x="2" y="2" width="4" height="12" rx="1" stroke="currentColor" strokeWidth="1.25"/>
      <rect x="8" y="2" width="4" height="8" rx="1" stroke="currentColor" strokeWidth="1.25"/>
    </svg>
  );
}

function SprintIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M13 8A5 5 0 1 1 8 3" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/>
      <path d="M8 1v4l3-2-3-2z" fill="currentColor"/>
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2 13V9l3-3 3 2 4-5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
