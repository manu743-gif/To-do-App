import { randomUUID } from 'node:crypto';

// This module is the persistence boundary. A Firebase implementation can replace
// these functions later without changing the routes or controller responses.
const tasks = [];

export const findAll = () => [...tasks];

export const findById = (id) => tasks.find((task) => task.id === id);

export const create = ({ title, description, completed, priority }) => {
  const task = {
    id: randomUUID(),
    title,
    description,
    completed,
    priority,
    createdAt: new Date().toISOString(),
  };

  tasks.unshift(task);
  return task;
};

export const update = (id, changes) => {
  const taskIndex = tasks.findIndex((task) => task.id === id);

  if (taskIndex === -1) {
    return null;
  }

  tasks[taskIndex] = { ...tasks[taskIndex], ...changes };
  return tasks[taskIndex];
};

export const remove = (id) => {
  const taskIndex = tasks.findIndex((task) => task.id === id);

  if (taskIndex === -1) {
    return null;
  }

  return tasks.splice(taskIndex, 1)[0];
};
