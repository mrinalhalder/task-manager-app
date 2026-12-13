import React, { useEffect, useState } from 'react';

const NoteCard = ({
    id,
    title,
    content,
    category,
    isPinned,
    editingId,
    createdAt,
    onDeleteId,
    onTogglePin,
    onEditId,
}) => {
    const [isDeleting, setIsDeleting] = useState(false);
    const isEditing = editingId === id;

    useEffect(
        function () {
            if (!isDeleting) return;

            const time = setTimeout(() => {
                onDeleteId(id);
            }, 500);

            return () => clearTimeout(time);
        },
        [isDeleting],
    );

    return (
        <article className="group flex flex-col justify-between bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-indigo-300 dark:hover:border-indigo-700 rounded-2xl p-5 shadow-xs transition-all duration-150">
            <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                    <span className="inline-block px-2.5 py-0.5 text-xs font-medium rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                        {category}
                    </span>

                    <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                        <button
                            type="button"
                            onClick={() => onTogglePin(id)}
                            aria-label="Pin note"
                            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                                isPinned
                                    ? "bg-amber-100 text-amber-600 dark:bg-amber-950/70 dark:text-amber-400"
                                    : "text-zinc-500 hover:text-amber-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                            }`}
                        >
                            📌
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                onEditId(id);
                            }}
                            aria-label="Edit note"
                            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                                isEditing
                                    ? "bg-indigo-600 text-white ring-2 ring-indigo-400/50"
                                    : "text-zinc-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                            }`}
                        >
                            ✏️
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsDeleting((prev) => !prev)}
                            aria-label="Delete note"
                            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                                isDeleting
                                    ? "bg-rose-600 text-white"
                                    : "text-zinc-500 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                            }`}
                        >
                            🗑️
                        </button>
                    </div>
                </div>

                <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 line-clamp-1">
                    {title}
                </h2>

                <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-4 leading-relaxed">
                    {content}
                </p>
            </div>
            <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-400 dark:text-zinc-500">
                <span>{createdAt}</span>
                <span>Note</span>
            </div>
        </article>
    );
};

export default NoteCard;
