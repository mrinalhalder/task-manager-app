import React, { useState } from 'react';

const AllTask = ({
    taskList,
    getID,
    getStarID,
    getDeleteID,
    getEditDetails,
}) => {
    const [editText, setEditText] = useState("");
    const [editID, setEditID] = useState(null);

    if (!Array.isArray(taskList) || taskList.length === 0) return null;

    return (
        <>
            <div className="w-full max-w-xl mx-auto">
                <ul className="space-y-2.5">
                    {taskList.map((task) => (
                        <li
                            key={task.id}
                            className="flex items-center justify-between gap-2.5 bg-white dark:bg-zinc-900 border border-indigo-300/80 dark:border-indigo-700/70 rounded-2xl px-3.5 py-2.5 shadow-sm transition-colors"
                        >
                            {task.id === editID ? (
                                <div className="flex items-center gap-2 w-full">
                                    <input
                                        type="text"
                                        value={editText}
                                        onChange={(e) =>
                                            setEditText(e.target.value)
                                        }
                                        placeholder="Edit task title..."
                                        autoFocus
                                        className="flex-1 min-w-0 px-3 py-1.5 text-sm rounded-xl bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 border border-zinc-300 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => (
                                            getEditDetails(task.id, editText),
                                            setEditID(null),
                                            setEditText("")
                                        )}
                                        className="px-3 py-1.5 rounded-xl text-xs font-medium bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm transition cursor-pointer shrink-0"
                                    >
                                        Save
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => (
                                            setEditID(null),
                                            setEditText("")
                                        )}
                                        className="px-2.5 py-1.5 rounded-xl text-xs font-medium bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition cursor-pointer shrink-0"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            ) : (
                                <>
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
                                            onClick={() => (
                                                setEditID(task.id),
                                                setEditText(task.title)
                                            )}
                                            className="px-2.5 py-1.5 rounded-xl text-xs font-medium bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/50 dark:hover:bg-amber-900/60 text-amber-700 dark:text-amber-300 border border-amber-200/70 dark:border-amber-800/60 transition cursor-pointer"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            type="button"
                                            className="px-2.5 py-1.5 rounded-xl text-xs font-medium bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/50 dark:hover:bg-rose-900/60 text-rose-600 dark:text-rose-300 border border-rose-200/70 dark:border-rose-800/60 transition cursor-pointer"
                                            onClick={() => getDeleteID(task.id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
};

export default AllTask;
