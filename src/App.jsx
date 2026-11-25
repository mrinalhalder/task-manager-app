import React from 'react';
import AddTask from "./components/AddTask.jsx";
import useLocalStore from "./hooks/useLocalStorage.js";
import AllTask from "./components/AllTask.jsx";
import Header from "./components/Header.jsx";

function App() {
    const [onAddTask, setOnAddTask] = useLocalStore("task", []);

    const addTask = (title) => {
        const newTask = {
            id: Date.now(),
            title,
            isCompleted: false,
        };

        setOnAddTask((prev) => [...prev, newTask]);
    };

    const getCompletedValue = (id) => {
        const allTask = [...onAddTask];

        const newTask = allTask.map((task) => {
            if (task.id === id) {
                const newObj = { ...task, isCompleted: !task.isCompleted };

                return newObj;
            } else {
                return task;
            }
        });

        setOnAddTask(newTask);
    };

    console.log(onAddTask);

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 py-10 sm:py-16 px-4 transition-colors duration-200">
            <div className="max-w-xl mx-auto">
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
                        />
                    </div>
                </main>
            </div>
        </div>
    );
}

export default App;
