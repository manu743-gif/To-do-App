import React from 'react';
import { motion as Motion } from 'framer-motion';

const filterOptions = [
    { id: 'all', label: 'All' },
    { id: 'active', label: 'Active' },
    { id: 'completed', label: 'Completed' },
];

const Filters = ({ currentFilter, setFilter }) => {
    return (
        <div className="flex bg-slate-100 p-1.5 rounded-2xl gap-1 w-full sm:w-auto">
            {filterOptions.map((option) => {
                const isActive = currentFilter === option.id;
                return (
                    <button
                        key={option.id}
                        onClick={() => setFilter(option.id)}
                        className={`relative px-4 py-2 text-sm font-semibold rounded-xl flex-1 sm:flex-none transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary ${isActive ? 'text-primary' : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        {isActive && (
                            <Motion.div
                                layoutId="activeFilter"
                                className="absolute inset-0 bg-white rounded-xl shadow-sm"
                                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                            />
                        )}
                        <span className="relative z-10">{option.label}</span>
                    </button>
                );
            })}
        </div>
    );
};

export default Filters;
