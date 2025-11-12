import React from 'react';
import { KanbanViewProps } from './KanbanBoard.types';
import { KanbanColumn } from './KanbanColumn';

export const KanbanBoard: React.FC<KanbanViewProps> = ({ columns, tasks, onTaskCreate, onTaskMove, onTaskUpdate, onTaskDelete }) => {
  return (
    <div className="w-full overflow-x-auto snap-x snap-mandatory">
      <div className="flex gap-4 px-4 py-6" style={{ minWidth: Math.max(880, columns.length * 320) }}>
        {columns.map(col => (
          <div key={col.id} className="snap-start" style={{ width: 300 }}>
            <KanbanColumn
              column={col}
              tasks={col.taskIds.map(id => tasks[id])}
              onTaskCreate={(t) => onTaskCreate(col.id, t)}
              onTaskMove={onTaskMove}
              onTaskUpdate={onTaskUpdate}
              onTaskDelete={onTaskDelete}
              allColumns={columns}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
