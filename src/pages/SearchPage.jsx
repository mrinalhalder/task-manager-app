import React, { useState } from 'react';
import AllTask from "../components/AllTask.jsx";

const SearchPage = ({
    taskList,
    getID,
    getStarID,
    getDeleteID,
    getEditDetails,
}) => {
    const [value, setValue] = useState("");
    const normalizeText = (str = "") =>
        str
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim();

    const normalizeQueary = normalizeText(value);
    const filteredTask = normalizeQueary
        ? taskList.filter((task) =>
              normalizeText(task.title).includes(normalizeQueary),
          )
        : [];

    return (
        <>
            <div className="w-full max-w-xl mx-auto space-y-4">
                <form
                    className="flex items-center gap-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-2 shadow-sm transition-all duration-200 focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-500/10"
                    onSubmit={(e) => e.preventDefault()}
                >
                    <input
                        type="search"
                        placeholder="Search tasks..."
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        enterKeyHint="search"
                        className="flex-1 bg-transparent px-3 py-2 text-sm sm:text-base text-zinc-800 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none"
                    />
                    <button
                        type="submit"
                        aria-label="Search task"
                        className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-semibold text-lg shadow-sm transition-all duration-150 cursor-pointer shrink-0"
                    >
                        🔍
                    </button>
                </form>

                {/* Empty / Prompt / Result Card */}
                <div className="rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/60 px-6 py-10 text-center">
                    {!normalizeQueary ? (
                        <div>
                            <p className="text-sm sm:text-base font-medium text-zinc-700 dark:text-zinc-300">
                                Type a keyword to search...
                            </p>
                        </div>
                    ) : filteredTask.length === 0 ? (
                        <div>
                            <p className="text-sm sm:text-base font-medium text-zinc-700 dark:text-zinc-300">
                                No tasks match {value.trim()}
                            </p>
                            <p className="mt-1 text-xs sm:text-sm text-zinc-500">
                                Try another keyword to find your task.
                            </p>
                        </div>
                    ) : (
                        <AllTask
                            taskList={filteredTask}
                            getID={getID}
                            getDeleteID={getDeleteID}
                            getStarID={getStarID}
                            getEditDetails={getEditDetails}
                        />
                    )}
                </div>
            </div>
        </>
    );
};

export default SearchPage;
