import { describe, expect, jest, test } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import TaskItem from '../TaskItem';

const baseTask = {
  id: 7,
  title: 'Review pull request',
  description: 'Check the frontend tests',
  status: 'incomplete',
  due_date: null
};

describe('TaskItem', () => {
  test('renders task details', () => {
    render(
      <TaskItem
        task={baseTask}
        onDelete={jest.fn()}
        onToggleStatus={jest.fn()}
        onEdit={jest.fn()}
      />
    );

    expect(screen.getByRole('heading', { name: baseTask.title })).toBeInTheDocument();
    expect(screen.getByText(baseTask.description)).toBeInTheDocument();
    expect(screen.getByText('incomplete')).toBeInTheDocument();
    expect(screen.getByText(/no due date/i)).toBeInTheDocument();
  });

  test('calls action handlers when buttons are clicked', async () => {
    const user = userEvent.setup();
    const onEdit = jest.fn();
    const onToggleStatus = jest.fn();
    const onDelete = jest.fn();

    render(
      <TaskItem
        task={baseTask}
        onDelete={onDelete}
        onToggleStatus={onToggleStatus}
        onEdit={onEdit}
      />
    );

    await user.click(screen.getByRole('button', { name: /edit/i }));
    await user.click(screen.getByRole('button', { name: /complete/i }));
    await user.click(screen.getByRole('button', { name: /delete/i }));

    expect(onEdit).toHaveBeenCalledWith(baseTask);
    expect(onToggleStatus).toHaveBeenCalledWith(baseTask);
    expect(onDelete).toHaveBeenCalledWith(baseTask.id);
  });

  test('shows reopen action for completed tasks', () => {
    render(
      <TaskItem
        task={{ ...baseTask, status: 'completed' }}
        onDelete={jest.fn()}
        onToggleStatus={jest.fn()}
        onEdit={jest.fn()}
      />
    );

    expect(screen.getByRole('button', { name: /reopen/i })).toBeInTheDocument();
  });
});
