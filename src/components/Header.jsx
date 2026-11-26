import React from 'react';

const Header = () => {
    const navItems = [
        "All",
        "Pending",
        "Complete",
        "Star",
        "Search",
        "Make Notes",
    ];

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

            <nav aria-label="Task filters and views" className="mt-6">
                <ul className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-white/80 dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-zinc-800/80 shadow-sm">
                    {navItems.map((item, index) => {
                        const isActive = index === 0;

                        return (
                            <li key={item}>
                                <button
                                    type="button"
                                    className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-150 cursor-pointer ${
                                        isActive
                                            ? "bg-indigo-600 text-white shadow-sm shadow-indigo-600/20"
                                            : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800/80"
                                    }`}
                                >
                                    {item}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </header>
    );
};

export default Header;
