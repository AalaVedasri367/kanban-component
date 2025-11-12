import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { KanbanBoard } from './KanbanBoard';
import { sampleColumns, sampleTasks } from './sampleData';

const meta: Meta<typeof KanbanBoard> = { title: 'Components/KanbanBoard', component: KanbanBoard };
export default meta;
type Story = StoryObj<typeof KanbanBoard>;

export const Default: Story = {
  args: { columns: sampleColumns, tasks: sampleTasks, onTaskMove: () => {}, onTaskCreate: () => {}, onTaskUpdate: () => {}, onTaskDelete: () => {} }
};
