import { readJSON, writeJSON } from '@/lib/fs';
import { useWorkItemStore } from '@/stores/workItemStore';
import { useSprintStore } from '@/stores/sprintStore';
import type { WorkItem, ActivityEvent } from '@/types';
import type { Sprint } from '@/types';

interface WorkItemsFile {
  items: Record<string, WorkItem>;
  activityEvents: ActivityEvent[];
}

interface SprintsFile {
  sprints: Record<string, Sprint>;
  activeSprintId: string | null;
}

function debounce<T extends unknown[]>(fn: (...args: T) => void, ms: number) {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: T) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

export async function loadFromDirectory(dir: FileSystemDirectoryHandle): Promise<void> {
  const [workItemsFile, sprintsFile] = await Promise.all([
    readJSON<WorkItemsFile>(dir, 'workItems.json'),
    readJSON<SprintsFile>(dir, 'sprints.json'),
  ]);

  if (workItemsFile) {
    useWorkItemStore.setState({
      items: workItemsFile.items,
      activityEvents: workItemsFile.activityEvents,
    });
  }

  if (sprintsFile) {
    useSprintStore.setState({
      sprints: sprintsFile.sprints,
      activeSprintId: sprintsFile.activeSprintId,
    });
  }
}

export async function saveAll(dir: FileSystemDirectoryHandle): Promise<void> {
  const { items, activityEvents } = useWorkItemStore.getState();
  const { sprints, activeSprintId } = useSprintStore.getState();

  await Promise.all([
    writeJSON(dir, 'workItems.json', { items, activityEvents }),
    writeJSON(dir, 'sprints.json', { sprints, activeSprintId }),
  ]);
}

let unsubWorkItems: (() => void) | null = null;
let unsubSprints: (() => void) | null = null;

export function setupFsSync(dir: FileSystemDirectoryHandle): void {
  // Tear down any previous subscriptions
  unsubWorkItems?.();
  unsubSprints?.();

  const writeWorkItems = debounce(async () => {
    const { items, activityEvents } = useWorkItemStore.getState();
    await writeJSON(dir, 'workItems.json', { items, activityEvents });
  }, 500);

  const writeSprints = debounce(async () => {
    const { sprints, activeSprintId } = useSprintStore.getState();
    await writeJSON(dir, 'sprints.json', { sprints, activeSprintId });
  }, 500);

  unsubWorkItems = useWorkItemStore.subscribe(writeWorkItems);
  unsubSprints = useSprintStore.subscribe(writeSprints);
}

export function teardownFsSync(): void {
  unsubWorkItems?.();
  unsubSprints?.();
  unsubWorkItems = null;
  unsubSprints = null;
}
