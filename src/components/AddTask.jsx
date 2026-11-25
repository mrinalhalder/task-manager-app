import React, { useState } from "react";

function AddTask({ onAddTask }) {
    const [value, setValue] = useState("");

    const handelSubmitValue = (e) => {
        e.preventDefault();
        const trimmed = value.trim();
        if (!trimmed) return;

        return onAddTask(trimmed);
        value = "";
    };
    return (
        <div className="w-full max-w-xl mx-auto px-4">
            <form
                className="flex items-center gap-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-2 shadow-sm transition-all duration-200 focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-500/10"
                onSubmit={handelSubmitValue}
            >
                <input
                    type="text"
                    placeholder="Add a new task..."
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    enterKeyHint="done"
                    className="flex-1 bg-transparent px-3 py-2 text-sm sm:text-base text-zinc-800 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none"
                />
                <button
                    type="submit"
                    aria-label="Add task"
                    className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-semibold text-xl shadow-sm transition-all duration-150 cursor-pointer shrink-0"
                >
                    +
                </button>
            </form>
        </div>
    );
}

export default AddTask;
