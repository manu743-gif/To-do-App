import React from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import TaskItem from './TaskItem';
import { Layers } from 'lucide-react';

const TaskList = ({
    tasks,
    toggleTask,
    deleteTask,
    editTask,
    isLoading,
    disabled,
}) => {
    return (
        <div className="mt-8">
            {isLoading ? (
                <div
                    role="status"
                    className="flex items-center justify-center gap-3 py-16 text-slate-500"
                >
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                    <span>Loading tasks...</span>
                </div>
            ) : tasks.length === 0 ? (
                <Motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col items-center justify-center py-16 px-4 text-center text-slate-400"
                >
                    <div className="w-16 h-16 mb-4 bg-slate-100 rounded-full flex items-center justify-center">
                        <Layers className="w-8 h-8 text-slate-300" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-lg font-medium text-slate-600 mb-1">No tasks found</h3>
                    <p className="text-sm">You are all caught up! Enjoy your day.</p>
                </Motion.div>
            ) : (
                <Motion.div layout className="space-y-3">
                    <AnimatePresence mode="popLayout">
                        {tasks.map(task => (
                            <TaskItem
                                key={task.id}
                                task={task}
                                toggleTask={toggleTask}
                                deleteTask={deleteTask}
                                editTask={editTask}
                                disabled={disabled}
                            />
                        ))}
                    </AnimatePresence>
                </Motion.div>
            )}
        </div>
    );
};

export default TaskList;
