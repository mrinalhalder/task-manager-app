import React from 'react';

const Header = () => {
    const navItems = ["All", "Pending", "Complete", "Star", "Search", "Notes"];

    return (
        <header className="text-center mb-8">
            <span className="inline-block px-3 py-1 mb-3 text-xs font-medium tracking-wider uppercase rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/60">
                Daily Focus
            </span>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-zinc-900 via-zinc-700 to-zinc-900 dark:from-white dark:via-zinc-200 dark:to-zinc-400 bg-clip-text text-transparent">
                My Todo App
            </h1>

            <p className="mt-2 text-sm sm:text-base text-zinc-500 dark:text-zinc-400">
                Take notes and do not forget it
            </p>
        </header>
    );
};

export default Header;
