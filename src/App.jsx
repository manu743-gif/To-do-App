import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import Header from './components/Header';
import AddTask from './components/AddTask';
import TaskList from './components/TaskList';
import Filters from './components/Filters';
import Footer from './components/Footer';
import LoginPage from './components/LoginPage';
import { taskApi } from './services/taskApi';
import { onAuthStateChanged, signOut, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from './firebase';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all'); // all, active, completed
  const [isLoading, setIsLoading] = useState(true);
  const [isMutating, setIsMutating] = useState(false);
  const [error, setError] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const isMutatingRef = useRef(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setCurrentUser(firebaseUser);

      if (!firebaseUser) {
        setTasks([]);
        setFilter('all');
        setError('');
        setIsLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!currentUser) {
      return undefined;
    }

    setIsLoading(true);

    return taskApi.subscribe(
      (nextTasks) => {
        setTasks(nextTasks);
        setError('');
        setIsLoading(false);
      },
      (requestError) => {
        setError(requestError.message);
        setIsLoading(false);
      },
    );
  }, [currentUser]);

  const handleAuthSubmit = async ({ email, password, mode }) => {
    if (!email || !password) {
      throw new Error('Email and password are required.');
    }

    if (mode === 'signup') {
      await createUserWithEmailAndPassword(auth, email, password);
      return;
    }

    await signInWithEmailAndPassword(auth, email, password);
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const runMutation = async (operation) => {
    isMutatingRef.current = true;
    setIsMutating(true);
    setError('');

    try {
      await operation();
      return true;
    } catch (requestError) {
      setError(requestError.message);
      return false;
    } finally {
      isMutatingRef.current = false;
      setIsMutating(false);
    }
  };

  const addTask = (title) =>
    runMutation(async () => {
      const newTask = await taskApi.create({
        title,
        description: '',
        completed: false,
        priority: 'medium',
      });
      setTasks((prev) => [newTask, ...prev]);
    });

  const toggleTask = (id) =>
    runMutation(async () => {
      const currentTask = tasks.find((task) => task.id === id);
      const updatedTask = await taskApi.update(id, {
        completed: !currentTask.completed,
      });
      setTasks((prev) =>
        prev.map((task) => (task.id === id ? updatedTask : task)),
      );
    });

  const deleteTask = (id) =>
    runMutation(async () => {
      await taskApi.remove(id);
      setTasks((prev) => prev.filter((task) => task.id !== id));
    });

  const editTask = (id, newTitle) =>
    runMutation(async () => {
      const updatedTask = await taskApi.update(id, { title: newTitle });
      setTasks((prev) =>
        prev.map((task) => (task.id === id ? updatedTask : task)),
      );
    });

  const clearCompleted = () =>
    runMutation(async () => {
      const completedTasks = tasks.filter((task) => task.completed);
      await Promise.all(completedTasks.map((task) => taskApi.remove(task.id)));
      setTasks((prev) => prev.filter((task) => !task.completed));
    });

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const dismissError = () => {
    setError('');
  };

  return (
    <div className="min-h-screen">
      {!currentUser ? (
        <LoginPage onSubmitAuth={handleAuthSubmit} />
      ) : (
        <div className="min-h-screen p-4 sm:p-8 flex justify-center pb-24">
          <div className="w-full max-w-2xl mt-10">
            <Motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="glass-panel p-6 sm:p-10"
            >
              <Header user={currentUser} onLogout={handleLogout} />
              <AddTask addTask={addTask} disabled={isLoading || isMutating} />

              {error && (
                <div
                  role="alert"
                  className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
                >
                  <span>{error}</span>
                  <div className="flex gap-2">
                    {tasks.length === 0 && (
                      <button
                        type="button"
                        onClick={() => taskApi.getAll().then(setTasks).catch((requestError) => setError(requestError.message))}
                        className="font-semibold hover:text-rose-900"
                      >
                        Retry
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={dismissError}
                      className="font-semibold hover:text-rose-900"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 mb-6">
                <h2 className="text-xl font-semibold text-slate-800 self-start sm:self-auto">Your Tasks</h2>
                <Filters currentFilter={filter} setFilter={setFilter} />
              </div>

              <TaskList
                tasks={filteredTasks}
                toggleTask={toggleTask}
                deleteTask={deleteTask}
                editTask={editTask}
                isLoading={isLoading}
                disabled={isMutating}
              />

              <Footer
                tasks={tasks}
                clearCompleted={clearCompleted}
                disabled={isMutating}
              />
            </Motion.div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
