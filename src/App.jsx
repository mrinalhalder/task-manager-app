import React from 'react';
import useLocalStore from "./hooks/useLocalStorage.js";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import NavBar from "./components/NavBar.jsx";
import addNewTask from "./helper/addNewTask.js";
import { Route, Routes } from 'react-router-dom';
import {
    getCompletedValue,
    getStarValue,
    getDeletedValue,
} from "./helper/taskActions.js";
import HomePage from "./pages/HomePage.jsx";
import StarredPage from "./pages/StarredPage.jsx";
import CompletedPage from "./pages/CompletedPage.jsx";
import PendingPage from "./pages/PendingPage.jsx";
import SearchPage from "./pages/SearchPage.jsx";
import NotePage from "./pages/NotePage.jsx";

function App() {
    const [onAddTask, setOnAddTask] = useLocalStore("task", []);

    const addTask = function (id) {
        const newTask = addNewTask(id);
        setOnAddTask((prev) => [...prev, newTask]);
    };

    const handleToggleComplete = function (id) {
        const newTasks = getCompletedValue(id, onAddTask);
        setOnAddTask(newTasks);
    };

    const handleStarActive = function (id) {
        const newTasks = getStarValue(id, onAddTask);
        setOnAddTask(newTasks);
    };

    const halderDeletedTask = function (id) {
        const newTasks = getDeletedValue(id, onAddTask);
        setOnAddTask(newTasks);
    };

    const handleEditDetails = function (id, newTitle) {
        const newTasks = onAddTask.map((task) => {
            if (task.id === id && task.title.trim().length !== 0) {
                task.title = newTitle.trim();
            }

            return task;
        });

        setOnAddTask(newTasks);
    };

    const completedTask = onAddTask.filter((task) => task.isCompleted === true);
    const pendingTask = onAddTask.filter((task) => task.isCompleted === false);

    const completedCount = completedTask.length;
    const pendingCount = pendingTask.length;

    return (
        <div className="dark min-h-screen w-full flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 pt-10 sm:pt-16 px-4 transition-colors duration-200">
            <div className="flex-1 flex flex-col w-full max-w-xl mx-auto">
                <Header />
                <NavBar />

                <main className="space-y-6 pt-4">
                    <Routes>
                        <Route
                            path="/"
                            element={
                                <HomePage
                                    taskList={onAddTask}
                                    onAddTask={addTask}
                                    getID={handleToggleComplete}
                                    getStarID={handleStarActive}
                                    getDeleteID={halderDeletedTask}
                                    getEditDetails={handleEditDetails}
                                />
                            }
                        />
                        <Route
                            path="/starred"
                            element={
                                <StarredPage
                                    taskList={onAddTask.filter(
                                        (task) => task.isStarred,
                                    )}
                                    getID={handleToggleComplete}
                                    getStarID={handleStarActive}
                                    getDeleteID={halderDeletedTask}
                                    getEditDetails={handleEditDetails}
                                />
                            }
                        />
                        <Route
                            path="/pending"
                            element={
                                <PendingPage
                                    taskList={onAddTask.filter(
                                        (task) => !task.isCompleted,
                                    )}
                                    getID={handleToggleComplete}
                                    getStarID={handleStarActive}
                                    getDeleteID={halderDeletedTask}
                                    getEditDetails={handleEditDetails}
                                />
                            }
                        />
                        <Route
                            path="/completed"
                            element={
                                <CompletedPage
                                    taskList={onAddTask.filter(
                                        (task) => task.isCompleted,
                                    )}
                                    getID={handleToggleComplete}
                                    getStarID={handleStarActive}
                                    getDeleteID={halderDeletedTask}
                                    getEditDetails={handleEditDetails}
                                />
                            }
                        />
                        <Route
                            path="/search"
                            element={
                                <SearchPage
                                    taskList={onAddTask}
                                    getID={handleToggleComplete}
                                    getStarID={handleStarActive}
                                    getDeleteID={halderDeletedTask}
                                    getEditDetails={handleEditDetails}
                                />
                            }
                        />
                        <Route
                            path="/note"
                            element={
                                <NotePage
                                    taskList={onAddTask}
                                    getID={handleToggleComplete}
                                    getStarID={handleStarActive}
                                    getDeleteID={halderDeletedTask}
                                    getEditDetails={handleEditDetails}
                                />
                            }
                        />
                    </Routes>
                </main>

                <Footer
                    pendingCount={pendingCount}
                    completedCount={completedCount}
                />
            </div>
        </div>
    );
}

export default App;
