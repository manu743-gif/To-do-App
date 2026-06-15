import React from 'react';
import { Trash2 } from 'lucide-react';

const Footer = ({ tasks, clearCompleted, disabled }) => {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.completed).length;
    const activeTasks = totalTasks - completedTasks;

    if (totalTasks === 0) return null;

    return (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 mt-6 border-t border-slate-100 text-sm text-slate-500">
            <div className="flex gap-4">
                <p><span className="font-semibold text-slate-700">{totalTasks}</span> Total</p>
                <p><span className="font-semibold text-slate-700">{activeTasks}</span> Active</p>
                <p><span className="font-semibold text-accent">{completedTasks}</span> Completed</p>
            </div>

            {completedTasks > 0 && (
                <button
                    onClick={clearCompleted}
                    disabled={disabled}
                    className="flex items-center gap-2 px-4 py-2 text-rose-500 bg-rose-50 hover:bg-rose-100 rounded-xl transition-colors font-medium focus-visible:ring-2 focus-visible:ring-rose-400 outline-none disabled:cursor-wait disabled:opacity-50"
                >
                    <Trash2 className="w-4 h-4" />
                    Clear Completed
                </button>
            )}
        </div>
    );
};

export default Footer;
