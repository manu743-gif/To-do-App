import React, { useState } from 'react';
import { Plus } from 'lucide-react';

const AddTask = ({ addTask, disabled }) => {
    const [title, setTitle] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (title.trim()) {
            const wasAdded = await addTask(title.trim());
            if (wasAdded) {
                setTitle('');
            }
        }
    };

    return (
        <form onSubmit={handleSubmit} className="relative mb-8">
            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What needs to be done?"
                className="w-full bg-white/50 border border-slate-200 text-slate-800 placeholder-slate-400 text-lg rounded-2xl px-6 py-4 pl-6 pr-16 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white transition-all duration-300 shadow-sm"
            />
            <button
                type="submit"
                disabled={!title.trim() || disabled}
                className="absolute right-2 top-2 bottom-2 aspect-square bg-primary hover:bg-primaryHover text-white rounded-xl flex items-center justify-center transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed shadow-md shadow-primary/20"
                aria-label="Add task"
            >
                <Plus className="w-6 h-6" strokeWidth={2.5} />
            </button>
        </form>
    );
};

export default AddTask;
