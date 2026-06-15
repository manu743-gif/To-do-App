import * as taskModel from '../models/taskModel.js';

const priorities = new Set(['low', 'medium', 'high']);
const editableFields = ['title', 'description', 'completed', 'priority'];

const validateTask = (body, { partial = false } = {}) => {
  const errors = [];
  const task = {};

  if (!partial || body.title !== undefined) {
    if (typeof body.title !== 'string' || !body.title.trim()) {
      errors.push('Title is required and must be a non-empty string.');
    } else {
      task.title = body.title.trim();
    }
  }

  if (!partial || body.description !== undefined) {
    if (body.description !== undefined && typeof body.description !== 'string') {
      errors.push('Description must be a string.');
    } else {
      task.description = body.description?.trim() ?? '';
    }
  }

  if (!partial || body.completed !== undefined) {
    if (body.completed !== undefined && typeof body.completed !== 'boolean') {
      errors.push('Completed must be a boolean.');
    } else {
      task.completed = body.completed ?? false;
    }
  }

  if (!partial || body.priority !== undefined) {
    const priority = body.priority ?? 'medium';
    if (!priorities.has(priority)) {
      errors.push('Priority must be low, medium, or high.');
    } else {
      task.priority = priority;
    }
  }

  const unknownFields = Object.keys(body).filter(
    (field) => !editableFields.includes(field),
  );
  if (unknownFields.length > 0) {
    errors.push(`Unknown fields: ${unknownFields.join(', ')}.`);
  }

  if (partial && Object.keys(task).length === 0 && errors.length === 0) {
    errors.push('Provide at least one task field to update.');
  }

  return { errors, task };
};

export const getTasks = (req, res) => {
  res.status(200).json({ tasks: taskModel.findAll() });
};

export const getTask = (req, res) => {
  const task = taskModel.findById(req.params.id);

  if (!task) {
    return res.status(404).json({ message: 'Task not found.' });
  }

  return res.status(200).json({ task });
};

export const createTask = (req, res) => {
  const { errors, task: taskData } = validateTask(req.body);

  if (errors.length > 0) {
    return res.status(400).json({ message: 'Invalid task data.', errors });
  }

  const task = taskModel.create(taskData);
  return res.status(201).json({ task });
};

export const updateTask = (req, res) => {
  if (!taskModel.findById(req.params.id)) {
    return res.status(404).json({ message: 'Task not found.' });
  }

  const { errors, task: changes } = validateTask(req.body, { partial: true });

  if (errors.length > 0) {
    return res.status(400).json({ message: 'Invalid task data.', errors });
  }

  const task = taskModel.update(req.params.id, changes);
  return res.status(200).json({ task });
};

export const deleteTask = (req, res) => {
  const task = taskModel.remove(req.params.id);

  if (!task) {
    return res.status(404).json({ message: 'Task not found.' });
  }

  return res.status(200).json({ message: 'Task deleted successfully.', task });
};
