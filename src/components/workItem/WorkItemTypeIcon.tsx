import { TYPE_CONFIG } from '@/lib/constants';
import type { WorkItemType } from '@/types';

interface WorkItemTypeIconProps {
  type: WorkItemType;
  size?: number;
}

export function WorkItemTypeIcon({ type, size = 14 }: WorkItemTypeIconProps) {
  const { color } = TYPE_CONFIG[type];

  const icons: Record<WorkItemType, React.ReactNode> = {
    epic: (
      <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
        <path d="M7 1l1.8 3.6L13 5.5l-3 2.9.7 4.1L7 10.4l-3.7 2.1.7-4.1L1 5.5l4.2-.9L7 1z" fill={color}/>
      </svg>
    ),
    feature: (
      <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
        <rect x="1" y="1" width="12" height="12" rx="2" fill={color}/>
        <path d="M4 7h6M7 4v6" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    story: (
      <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
        <rect x="1" y="1" width="12" height="12" rx="2" fill={color}/>
        <path d="M4 5h6M4 7h6M4 9h3" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
    task: (
      <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
        <rect x="1" y="1" width="12" height="12" rx="2" fill={color}/>
        <path d="M4.5 7l2 2L9.5 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    bug: (
      <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
        <circle cx="7" cy="7" r="5" fill={color}/>
        <path d="M7 4.5v3l1.5 1.5" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  };

  return <span className="inline-flex shrink-0">{icons[type]}</span>;
}
