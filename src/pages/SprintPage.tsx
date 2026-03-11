import { useState } from 'react';
import type { WorkItem } from '@/types';
import { PageHeader } from '@/components/layout/PageHeader';
import { SprintCard } from '@/components/sprint/SprintCard';
import { SprintForm } from '@/components/sprint/SprintForm';
import { SprintPlanningPanel } from '@/components/sprint/SprintPlanningPanel';
import { WorkItemDetail } from '@/components/workItem/WorkItemDetail';
import { Button } from '@/components/ui/Button';
import { TabsRoot, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import {
  DialogRoot, DialogContent, DialogHeader, DialogTitle, DialogBody,
} from '@/components/ui/Dialog';
import { useSprintStore } from '@/stores/sprintStore';
import { useWorkItemStore, selectSprintItems } from '@/stores/workItemStore';

export function SprintPage() {
  const [createOpen, setCreateOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<WorkItem | null>(null);
  const { sprints, createSprint } = useSprintStore();
  const store = useWorkItemStore();

  const sortedSprints = Object.values(sprints).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const activeSprint = sortedSprints.find((s) => s.state === 'active');

  return (
    <div className="h-full flex flex-col">
      <PageHeader
        title="Sprints"
        description="Manage development cycles"
        actions={
          <Button size="sm" onClick={() => setCreateOpen(true)}>+ New Sprint</Button>
        }
      />

      <div className="flex-1 overflow-auto p-6">
        <TabsRoot defaultValue="list">
          <TabsList className="mb-6">
            <TabsTrigger value="list">Sprint List</TabsTrigger>
            <TabsTrigger value="planning" disabled={!activeSprint}>
              Planning {activeSprint ? `— ${activeSprint.name}` : '(no active sprint)'}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="list" className="space-y-4">
            {sortedSprints.map((sprint) => (
              <SprintCard
                key={sprint.id}
                sprint={sprint}
                items={selectSprintItems(store, sprint.id)}
              />
            ))}
            {sortedSprints.length === 0 && (
              <p className="text-sm text-[--color-text-muted] text-center py-8">
                No sprints yet. Create your first sprint!
              </p>
            )}
          </TabsContent>

          <TabsContent value="planning">
            {activeSprint ? (
              <SprintPlanningPanel sprint={activeSprint} onItemClick={setSelectedItem} />
            ) : (
              <p className="text-sm text-[--color-text-muted] text-center py-8">
                Activate a sprint to use the planning panel.
              </p>
            )}
          </TabsContent>
        </TabsRoot>
      </div>

      {selectedItem && (
        <WorkItemDetail
          item={selectedItem}
          open={!!selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      )}

      <DialogRoot open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[--color-text-primary]">Create Sprint</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <SprintForm
              onSubmit={(data) => {
                createSprint(data);
                setCreateOpen(false);
              }}
              onCancel={() => setCreateOpen(false)}
            />
          </DialogBody>
        </DialogContent>
      </DialogRoot>
    </div>
  );
}
