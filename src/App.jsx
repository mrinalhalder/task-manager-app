import React from 'react';
import AddTask from "./components/AddTask.jsx";
import useLocalStore from "./hooks/useLocalStorage.js";
import AllTask from "./components/AllTask.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import {
    ArrangeDataIntoBtm,
    ArrangeDataIntoTop,
} from "./helper/ArrangeData.js";

function App() {
    const [onAddTask, setOnAddTask] = useLocalStore("task", []);

    const addTask = (title) => {
        const newTask = {
            id: Date.now(),
            title,
            isCompleted: false,
            isStarred: false,
        };

        setOnAddTask((prev) => [...prev, newTask]);
    };

    const getCompletedValue = (id) => {
        const allTask = [...onAddTask];
        let target = null;

        let newTask = allTask.map((task) => {
            if (task.id === id) {
                const newObj = { ...task, isCompleted: !task.isCompleted };

                target = newObj;
                return newObj;
            } else {
                return task;
            }
        });

        if (!target) return;

        if (target.isCompleted) {
            newTask = ArrangeDataIntoBtm(allTask, target);
        } else {
            newTask = ArrangeDataIntoTop(allTask, target);
        }

        console.log(newTask);
        setOnAddTask(newTask);
    };

    const getStarValue = (id) => {
        const newTask = onAddTask.map((task) => {
            if (task.id == id) {
                return { ...task, isStarred: !task.isStarred };
            }

            return task;
        });

        setOnAddTask(newTask);
    };

    const completedTask = onAddTask.filter((task) => task.isCompleted === true);
    const pendingTask = onAddTask.filter((task) => task.isCompleted === false);

    const completedCount = completedTask.length;
    const pendingCount = pendingTask.length;

    return (
        <div className="min-h-screen w-full flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 pt-10 sm:pt-16 px-4 transition-colors duration-200">
            <div className="flex-1 flex flex-col w-full max-w-xl mx-auto">
                {/* Header */}
                <Header />

                {/* Task Input */}
                <main className="space-y-6">
                    <AddTask onAddTask={addTask} />

                    {/* Task List Area (Ready for your tasks) */}
                    <div className="pt-2">
                        {/* Your TaskList component will go here */}
                        <AllTask
                            taskList={onAddTask}
                            getID={getCompletedValue}
                            getStarID={getStarValue}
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

