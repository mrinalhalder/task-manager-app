import {
    ArrangeDataIntoBtm,
    ArrangeDataIntoTop,
} from "./helper/ArrangeData.js";

export function getCompletedValue(id) {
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

    return newTask;
}

export function getStarValue(id) {
    const newTask = onAddTask.map((task) => {
        if (task.id == id) {
            return { ...task, isStarred: !task.isStarred };
        }

        return task;
    });

    setOnAddTask(newTask);
}

