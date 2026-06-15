import {
  get,
  limitToLast,
  onValue,
  orderByChild,
  push,
  ref,
  remove,
  set,
  update,
  query,
} from 'firebase/database';
import { auth, db } from '../firebase';

const getTasksRef = () => {
  const userId = auth.currentUser?.uid;

  if (!userId) {
    throw new Error('You must be signed in to manage tasks.');
  }

  return ref(db, `users/${userId}/tasks`);
};

const snapshotToTasks = (snapshot) => {
  const value = snapshot.val() || {};

  return Object.entries(value)
    .map(([id, task]) => ({ id, ...task }))
    .sort((left, right) => (right.createdAt ?? 0) - (left.createdAt ?? 0));
};

// Components call this service instead of knowing Realtime Database paths or data shape.
export const taskApi = {
  async getAll() {
    const tasksSnapshot = await get(query(getTasksRef(), orderByChild('createdAt')));
    return snapshotToTasks(tasksSnapshot);
  },

  async create(task) {
    const taskRef = push(getTasksRef());
    const taskData = {
      title: task.title,
      description: task.description ?? '',
      completed: task.completed ?? false,
      priority: task.priority ?? 'medium',
      createdAt: Date.now(),
    };

    await set(taskRef, taskData);

    return {
      id: taskRef.key,
      ...taskData,
    };
  },

  async update(id, changes) {
    const taskRef = ref(db, `users/${auth.currentUser?.uid}/tasks/${id}`);
    await update(taskRef, changes);

    const snapshot = await get(taskRef);

    return {
      id,
      ...(snapshot.val() || {}),
    };
  },

  async remove(id) {
    await remove(ref(db, `users/${auth.currentUser?.uid}/tasks/${id}`));
  },

  subscribe(onTasks, onError) {
    const tasksRef = query(getTasksRef(), orderByChild('createdAt'), limitToLast(200));

    return onValue(
      tasksRef,
      (snapshot) => {
        onTasks(snapshotToTasks(snapshot));
      },
      (error) => {
        onError?.(error);
      },
    );
  },
};
