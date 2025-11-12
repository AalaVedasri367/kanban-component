import React from 'react';
import { KanbanColumn as ColType, KanbanTask } from './KanbanBoard.types';
import { KanbanCard } from './KanbanCard';

interface Props {
  column: ColType;
  tasks: KanbanTask[];
  onTaskCreate: (task: any) => void;
  onTaskMove: (taskId: string, from: string, to: string, idx: number) => void;
  onTaskUpdate: (taskId: string, updates: Partial<KanbanTask>) => void;
  onTaskDelete: (taskId: string) => void;
  allColumns: ColType[];
}

export const KanbanColumn: React.FC<Props> = ({ column, tasks, onTaskCreate, onTaskDelete, onTaskUpdate, allColumns }) => {
  return (
    <div role="region" aria-label={`${column.title} column. ${tasks.length} tasks.`} className="bg-neutral-100 rounded-lg p-3 h-full">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-sm">{column.title} <span className="text-xs text-neutral-500">({tasks.length})</span></h3>
      </div>

      <div className="flex flex-col gap-3">
        {tasks.length === 0 && <div className="text-sm text-neutral-500">No tasks</div>}
        {tasks.map(t => <KanbanCard key={t.id} task={t} onOpen={() => {}} onDelete={() => onTaskDelete(t.id)} onEdit={(id, newTitle) => onTaskUpdate(id, { title: newTitle })} />)}
      </div>

      <button className="mt-4 w-full text-sm py-2 bg-white rounded border" onClick={() => {
        const id = 'task-' + Math.random().toString(36).slice(2,9);
        onTaskCreate({ id, title: 'New task', status: column.id, createdAt: new Date().toISOString() });
      }}>Add Task</button>
    </div>
  );
};
