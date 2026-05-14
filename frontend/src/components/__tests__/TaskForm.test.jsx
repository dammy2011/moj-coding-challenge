import { describe, expect, jest, test } from '@jest/globals';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import TaskForm from '../TaskForm';

describe('TaskForm', () => {
  test('submits new task data and clears the form after success', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn().mockResolvedValue(true);

    render(<TaskForm onSubmit={onSubmit} editingTask={null} onCancel={jest.fn()} />);

    await user.type(screen.getByLabelText(/title/i), 'Write tests');
    await user.type(screen.getByLabelText(/description/i), 'Cover the task form');
    await user.selectOptions(screen.getByLabelText(/status/i), 'in_progress');
    await user.type(screen.getByLabelText(/due date/i), '2026-05-12T10:30');
    await user.click(screen.getByRole('button', { name: /create task/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        title: 'Write tests',
        description: 'Cover the task form',
        status: 'in_progress',
        due_date: '2026-05-12T10:30'
      });
    });

    expect(screen.getByLabelText(/title/i)).toHaveValue('');
    expect(screen.getByLabelText(/description/i)).toHaveValue('');
    expect(screen.getByLabelText(/status/i)).toHaveValue('incomplete');
    expect(screen.getByLabelText(/due date/i)).toHaveValue('');
  });

  test('keeps form values when create fails', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn().mockResolvedValue(false);

    render(<TaskForm onSubmit={onSubmit} editingTask={null} onCancel={jest.fn()} />);

    await user.type(screen.getByLabelText(/title/i), 'Do not clear me');
    await user.click(screen.getByRole('button', { name: /create task/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });

    expect(screen.getByLabelText(/title/i)).toHaveValue('Do not clear me');
  });

  test('renders editing task values and calls cancel', async () => {
    const user = userEvent.setup();
    const onCancel = jest.fn();
    const editingTask = {
      id: 1,
      title: 'Existing task',
      description: 'Already saved',
      status: 'completed',
      due_date: '2026-05-12T10:30:00.000Z'
    };

    render(<TaskForm onSubmit={jest.fn()} editingTask={editingTask} onCancel={onCancel} />);

    expect(screen.getByRole('heading', { name: /edit task/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/title/i)).toHaveValue('Existing task');
    expect(screen.getByLabelText(/description/i)).toHaveValue('Already saved');
    expect(screen.getByLabelText(/status/i)).toHaveValue('completed');
    expect(screen.getByLabelText(/due date/i)).toHaveValue('2026-05-12T10:30');

    await user.click(screen.getByRole('button', { name: /cancel/i }));

    expect(onCancel).toHaveBeenCalledTimes(1);
  });
});
