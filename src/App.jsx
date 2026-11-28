import React from 'react';
import AddTask from "./components/AddTask.jsx";
import useLocalStore from "./hooks/useLocalStorage.js";
import AllTask from "./components/AllTask.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import addNewTask from "./helper/addNewTask.js";
import {
    getCompletedValue,
    getStarValue,
    getDeletedValue,
} from "./helper/taskActions.js";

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

    const handelEditTask = function (id, newTitle) {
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
        <div className="min-h-screen w-full flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 pt-10 sm:pt-16 px-4 transition-colors duration-200">
            <div className="flex-1 flex flex-col w-full max-w-xl mx-auto">
                <Header />

                {/* Task Input */}
                <main className="space-y-6">
                    <AddTask onAddTask={addTask} />

                    {/* Task List Area (Ready for your tasks) */}
                    <div className="pt-2">
                        {/* Your TaskList component will go here */}
                        <AllTask
                            taskList={onAddTask}
                            getID={handleToggleComplete}
                            getStarID={handleStarActive}
                            getDeleteID={halderDeletedTask}
                            getEditDetails={handelEditTask}
                        />
                    </div>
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
