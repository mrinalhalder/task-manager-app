import React from 'react';

const AllTask = ({ taskList, getID, getStarID, getDeleteID }) => {
    if (!Array.isArray(taskList) || taskList.length === 0) return null;

    return (
        <>
            <div className="w-full max-w-xl mx-auto">
                <ul className="space-y-2.5">
                    {taskList.map((task) => {
                        return (
                            <li
                                key={task.id}
                                className="flex items-center justify-between gap-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl px-4 py-3 shadow-sm transition-colors hover:border-zinc-300 dark:hover:border-zinc-700"
                            >
                                <div className="flex items-center gap-3 min-w-0 flex-1">
                                    <input
                                        type="checkbox"
                                        checked={task.isCompleted}
                                        onChange={() => getID(task.id)}
                                        id={task.id}
                                        className="w-4 h-4 rounded accent-indigo-600 cursor-pointer shrink-0"
                                    />
                                    <label
                                        htmlFor={task.id}
                                        className={`text-sm sm:text-base text-zinc-800 ${task.isCompleted ? "line-through text-zinc-400 dark:text-zinc-500" : "text-zinc-800 dark:text-zinc-100"} truncate cursor-pointer`}
                                    >
                                        {task.title}
                                    </label>
                                </div>
                                <div className="flex items-center gap-1.5 shrink-0">
                                    <span
                                        onClick={() => getStarID(task.id)}
                                        className={`text-base leading-none cursor-pointer select-none transition-colors ${
                                            task.isStarred
                                                ? "text-amber-400"
                                                : "text-zinc-400 hover:text-amber-400"
                                        }`}
                                    >
                                        {task.isStarred ? "★" : "☆"}
                                    </span>

                                    <button
                                        type="button"
                                        className="px-2.5 py-1.5 rounded-xl text-xs font-medium bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/50 dark:hover:bg-amber-900/60 text-amber-700 dark:text-amber-300 border border-amber-200/70 dark:border-amber-800/60 transition cursor-pointer"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        type=""
                                        className="px-2.5 py-1.5 rounded-xl text-xs font-medium bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/50 dark:hover:bg-rose-900/60 text-rose-600 dark:text-rose-300 border border-rose-200/70 dark:border-rose-800/60 transition cursor-pointer"
                                        onClick={() => getDeleteID(task.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </>
    );
};

export default AllTask;
