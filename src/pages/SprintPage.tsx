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
import { SelectRoot, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/Select';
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
  const plannable = sortedSprints.filter((s) => s.state !== 'completed');
  const [planSprintId, setPlanSprintId] = useState<string | null>(
    activeSprint?.id ?? plannable[0]?.id ?? null
  );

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
            <TabsTrigger value="planning" disabled={plannable.length === 0}>
              Planning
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
            {plannable.length > 0 ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-sm text-[--color-text-muted] shrink-0">Planning for:</span>
                  <SelectRoot
                    value={planSprintId ?? ''}
                    onValueChange={(v) => setPlanSprintId(v)}
                  >
                    <SelectTrigger className="w-56">
                      <SelectValue placeholder="Select sprint" />
                    </SelectTrigger>
                    <SelectContent>
                      {plannable.map((s) => (
                        <SelectItem key={s.id} value={s.id}>
                          {s.name}
                          {s.state === 'active' && (
                            <span className="ml-2 text-xs text-[--color-accent]">(active)</span>
                          )}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </SelectRoot>
                </div>
                {planSprintId && (
                  <SprintPlanningPanel
                    sprint={plannable.find((s) => s.id === planSprintId)!}
                    onItemClick={setSelectedItem}
                  />
                )}
              </div>
            ) : (
              <p className="text-sm text-[--color-text-muted] text-center py-8">
                No active or planning sprints found.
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
