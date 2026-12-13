import React, { useState } from 'react';
import NoteCard from "../components/NoteCard.jsx";
import useLocalStorage from "../hooks/useLocalStorage.js";

const NotesPage = () => {
    const [notes, setNotes] = useLocalStorage("notes", []);
    const [isFromOpen, setIsFromOpen] = useState(false);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [selectedCatagory, setSelectedCatagory] = useState("General");
    const [isPinned, setIsPinned] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const sortedNotes = [...notes].sort(
        (a, b) => Number(b.isPinned) - Number(a.isPinned),
    );

    const resetComposer = () => {
        setTitle("");
        setContent("");
        setSelectedCatagory("General");
        setEditingId(null);
        setIsFromOpen(false);
    };

    const saveNotes = () => {
        if (title.trim().length === 0 || content.trim().length === 0) {
            alert("Please add title & content");
            return;
        }
        
        const note = {
            id: Date.now(),
            title: title.trim(),
            content: content.trim(),
            category: selectedCatagory,
            isPinned: isPinned,
            createdAt: new Date().toLocaleDateString(),
        };

        if (editingId !== null) {
            setNotes((prev) =>
                prev.map((note) => {
                    return note.id === editingId
                        ? {
                              ...note,
                              title: title.trim(),
                              content: content.trim(),
                              category: selectedCatagory,
                          }
                        : note;
                }),
            );
            resetComposer();
            setIsFromOpen(true);
        } else {
            setNotes((prev) => [note, ...prev]);
            resetComposer();
        }
    };

    const handelDeleteNote = (id) => {
        setNotes((prev) => prev.filter((note) => note.id !== id));
    };

    const handleTogglePin = (id) => {
        setNotes((prev) =>
            prev.map((note) =>
                note.id === id ? { ...note, isPinned: !note.isPinned } : note,
            ),
        );
    };

    const handleEditNote = (id) => {
        const targetNote = notes.find((note) => note.id === id);
        if (!targetNote) return;

        setTitle(targetNote.title);
        setContent(targetNote.content);
        setSelectedCatagory(targetNote.category);
        setIsFromOpen(true);
        setEditingId(id);
    };

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-200 px-4 py-8">
            <div className="max-w-5xl mx-auto space-y-6">
                {/* Header Section + Light/Dark Toggle */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-5">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                            Notes
                        </h1>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                            {notes.length} notes saved
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        {/* New Note Button */}
                        <button
                            type="button"
                            onClick={() => {
                                setIsFromOpen((prev) => !prev);
                            }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 active:scale-[0.99] text-white shadow-sm transition-all duration-150 cursor-pointer"
                        >
                            <span>+ New Note</span>
                        </button>
                    </div>
                </div>

                {/* Quick Note Composer Box (UI Only) */}
                {isFromOpen && (
                    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Note title..."
                            className="w-full bg-transparent text-base font-semibold text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none"
                        />
                        <textarea
                            rows={3}
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            placeholder="Write your note here..."
                            className="w-full bg-transparent text-sm text-zinc-700 dark:text-zinc-300 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 resize-none focus:outline-none"
                        />
                        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-zinc-100 dark:border-zinc-800">
                            <div className="flex items-center gap-2">
                                <span
                                    onClick={() =>
                                        setSelectedCatagory("General")
                                    }
                                    className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                                        selectedCatagory === "General"
                                            ? "bg-indigo-600 text-white"
                                            : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                                    }`}
                                >
                                    General
                                </span>
                                <span
                                    onClick={() => setSelectedCatagory("Idea")}
                                    className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                                        selectedCatagory === "Idea"
                                            ? "bg-indigo-600 text-white"
                                            : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                                    }`}
                                >
                                    Idea
                                </span>
                                <span
                                    onClick={() => setSelectedCatagory("Study")}
                                    className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                                        selectedCatagory === "Study"
                                            ? "bg-indigo-600 text-white"
                                            : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                                    }`}
                                >
                                    Study
                                </span>
                            </div>

                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={resetComposer}
                                    className="px-3.5 py-1.5 rounded-xl text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    onClick={saveNotes}
                                    className="px-4 py-1.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-xs transition-colors cursor-pointer"
                                >
                                    Save Note
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Notes Grid (UI Only) */}
                {notes.length !== 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {sortedNotes.map((note) => (
                            <NoteCard
                                key={note.id}
                                id={note.id}
                                title={note.title}
                                content={note.content}
                                category={note.category}
                                isPinned={note.isPinned}
                                editingId={editingId}                               createdAt={note.createdAt}
                                onDeleteId={handelDeleteNote}
                                onTogglePin={handleTogglePin}
                                onEditId={handleEditNote}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/60 px-6 py-10 text-center">
                        <p className="text-sm sm:text-base font-medium text-zinc-700 dark:text-zinc-300">
                            No notes yet
                        </p>
                        <p className="mt-1 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                            Create a note above to keep quick ideas and
                            reminders handy.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default NotesPage;

