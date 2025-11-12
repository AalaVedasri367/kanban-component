import React, { useState, useCallback } from 'react';
import { KanbanBoard } from '../components/KanbanBoard/KanbanBoard';
import { sampleColumns, sampleTasks } from '../components/KanbanBoard/sampleData';

export default function App() {
  const [columns, setColumns] = useState(sampleColumns);
  const [tasks, setTasks] = useState(sampleTasks);

  const onTaskCreate = useCallback((columnId, task) => {
    setTasks(prev => ({ ...prev, [task.id]: task }));
    setColumns(prev => prev.map(c => c.id === columnId ? { ...c, taskIds: [...c.taskIds, task.id] } : c));
  }, []);

  const onTaskDelete = useCallback((taskId) => {
    setTasks(prev => {
      const copy = { ...prev };
      delete copy[taskId];
      return copy;
    });
    setColumns(prev => prev.map(c => ({ ...c, taskIds: c.taskIds.filter(id => id !== taskId) })));
  }, []);

  const onTaskMove = useCallback((taskId, fromColumn, toColumn, newIndex) => {
    setColumns(prev => {
      const copy = prev.map(c => ({ ...c, taskIds: [...c.taskIds] }));
      const source = copy.find(c=>c.id===fromColumn)!;
      const dest = copy.find(c=>c.id===toColumn)!;
      source.taskIds = source.taskIds.filter(id=>id!==taskId);
      dest.taskIds.splice(newIndex,0,taskId);
      return copy;
    });
    setTasks(prev => ({ ...prev, [taskId]: { ...prev[taskId], status: toColumn } }));
  }, []);

  const onTaskUpdate = useCallback((taskId, updates) => {
    setTasks(prev => ({ ...prev, [taskId]: { ...prev[taskId], ...updates } }));
  }, []);

  return (
    <div className="p-6 min-h-screen">
      <h1 className="text-2xl font-semibold mb-4">Kanban Board — Interactive</h1>
      <KanbanBoard
        columns={columns}
        tasks={tasks}
        onTaskCreate={onTaskCreate}
        onTaskDelete={onTaskDelete}
        onTaskMove={onTaskMove}
        onTaskUpdate={onTaskUpdate}
      />
    </div>
  );
}
