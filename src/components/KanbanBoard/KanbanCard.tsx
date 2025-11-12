import React from 'react';
import { KanbanTask } from './KanbanBoard.types';
import clsx from 'clsx';

interface Props {
  task: KanbanTask;
  onOpen: (taskId: string) => void;
  onDelete: (taskId: string) => void;
  onEdit: (taskId: string, newTitle: string) => void;
}

export const KanbanCard: React.FC<Props> = ({ task, onOpen, onDelete, onEdit }) => {
  const priorityColors: Record<string,string> = {
    low: 'border-l-4 border-blue-500',
    medium: 'border-l-4 border-yellow-500',
    high: 'border-l-4 border-orange-500',
    urgent: 'border-l-4 border-red-500'
  };
  return (
    <div role="button" tabIndex={0} aria-label={`${task.title}. Status: ${task.status}.`} className={clsx('bg-white border rounded-lg p-3 shadow-sm hover:shadow-md transition-shadow', priorityColors[task.priority ?? 'medium'])}>
      <div className="flex items-start justify-between mb-2">
        <h4 className="font-medium text-sm text-neutral-900">{task.title}</h4>
        {task.priority && <span className="text-xs px-2 py-0.5 rounded bg-neutral-100">{task.priority}</span>}
      </div>
      {task.description && <p className="text-xs text-neutral-600 mb-2">{task.description}</p>}
      <div className="flex items-center justify-between">
        <div className="flex gap-1">{task.tags?.slice(0,3).map(t=> <span key={t} className='text-xs bg-neutral-100 px-2 py-0.5 rounded'>{t}</span>)}</div>
        <div className="flex gap-2 items-center">
          <button onClick={() => {
            const newTitle = prompt('Edit task title:', task.title);
            if (newTitle && newTitle.trim()) onEdit(task.id, newTitle.trim());
          }} className="text-xs underline">Edit</button>
          <button onClick={() => onDelete(task.id)} className="text-xs text-red-600">Delete</button>
        </div>
      </div>
    </div>
  );
};
