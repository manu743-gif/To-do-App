import React from 'react';
import { CheckSquare } from 'lucide-react';

const Header = ({ user, onLogout }) => {
    return (
        <header className="flex items-center justify-between py-6 mb-4">
            <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2.5 rounded-xl">
                    <CheckSquare className="w-7 h-7 text-primary" strokeWidth={2.5} />
                </div>
                <div>
                    <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-600">
                        TaskMaster
                    </h1>
                    <p className="text-sm text-slate-500 font-medium">Organize your day</p>
                </div>
            </div>
            <div className="text-right hidden sm:flex sm:flex-col sm:items-end sm:gap-2">
                <p className="text-sm font-medium text-slate-500">
                    {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                </p>
                {user && (
                    <button
                        type="button"
                        onClick={onLogout}
                        className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400 hover:text-slate-700 transition-colors"
                    >
                        Sign out
                    </button>
                )}
            </div>
        </header>
    );
};

export default Header;
