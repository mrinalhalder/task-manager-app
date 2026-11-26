import React from 'react';

const Footer = ({ pendingCount = 0, completedCount = 0 }) => {
    return (
        <footer className="mt-auto min-h-[50px] flex items-center border-t border-zinc-200/80 dark:border-zinc-800/80 text-xs text-zinc-500 dark:text-zinc-400">
            <div className="w-full py-2 flex flex-wrap items-center justify-between gap-2">
                <p>
                    {pendingCount} active • {completedCount} completed
                </p>

                <div className="flex items-center gap-2">
                    <span className="hidden sm:inline text-zinc-400 dark:text-zinc-500">
                        Stored locally
                    </span>
                    <span
                        aria-hidden="true"
                        className="hidden sm:inline text-zinc-300 dark:text-zinc-700"
                    >
                        •
                    </span>
                    <a
                        href="https://github.com/mrinalhalder?tab=followers"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 underline-offset-4 hover:underline transition-colors"
                    >
                        GitHub (@mrinalhalder)
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
