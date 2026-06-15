import React, { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Trash2, Edit2, Check, X } from 'lucide-react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const TaskItem = ({ task, toggleTask, deleteTask, editTask, disabled }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(task.title);

    const handleEditSubmit = (e) => {
        e.preventDefault();
        if (editTitle.trim() && editTitle !== task.title) {
            editTask(task.id, editTitle.trim());
        } else {
            setEditTitle(task.title);
        }
        setIsEditing(false);
    };

    return (
        <Motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -100, transition: { duration: 0.2 } }}
            whileHover={{ scale: 1.01 }}
            className="group bg-white border border-slate-100 p-4 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 mb-3 flex items-center justify-between gap-4"
        >
            <div className="flex items-center gap-4 flex-1">
                <button
                    onClick={() => toggleTask(task.id)}
                    disabled={disabled}
                    className={cn(
                        "todo-checkbox flex-shrink-0 disabled:cursor-wait disabled:opacity-50",
                        task.completed ? "checked" : ""
                    )}
                    aria-label={task.completed ? "Mark as active" : "Mark as completed"}
                >
                    <Motion.div
                        initial={false}
                        animate={{ scale: task.completed ? 1 : 0, opacity: task.completed ? 1 : 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                        <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                    </Motion.div>
                </button>

                <div className="flex-1 w-full min-w-0">
                    <AnimatePresence mode="wait">
                        {isEditing ? (
                            <Motion.form
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onSubmit={handleEditSubmit}
                                className="flex items-center gap-2"
                            >
                                <input
                                    type="text"
                                    autoFocus
                                    value={editTitle}
                                    onChange={(e) => setEditTitle(e.target.value)}
                                    className="w-full bg-slate-50 border border-primary/30 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-800"
                                />
                                <button type="submit" className="p-1.5 text-accent hover:bg-accent/10 rounded-lg transition-colors">
                                    <Check className="w-4 h-4" />
                                </button>
                                <button type="button" onClick={() => setIsEditing(false)} className="p-1.5 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors">
                                    <X className="w-4 h-4" />
                                </button>
                            </Motion.form>
                        ) : (
                            <Motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => !task.completed && setIsEditing(true)}
                                className={cn(
                                    "text-slate-700 truncate cursor-text transition-all duration-300",
                                    task.completed ? "line-through text-slate-400" : ""
                                )}
                            >
                                {task.title}
                            </Motion.p>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                {!task.completed && !isEditing && (
                    <button
                        onClick={() => setIsEditing(true)}
                        disabled={disabled}
                        className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-xl transition-colors outline-none focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-primary"
                        aria-label="Edit task"
                    >
                        <Edit2 className="w-4 h-4" />
                    </button>
                )}
                <button
                    onClick={() => deleteTask(task.id)}
                    disabled={disabled}
                    className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-colors outline-none focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-rose-400"
                    aria-label="Delete task"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            </div>
        </Motion.div>
    );
};

export default TaskItem;
