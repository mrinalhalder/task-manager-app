import { ArrangeDataIntoBtm, ArrangeDataIntoTop } from "./ArrangeData.js";

export function getCompletedValue(id, allTasks) {
    let target = null;

    let newTask = allTasks.map((task) => {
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
        newTask = ArrangeDataIntoBtm(allTasks, target);
    } else {
        newTask = ArrangeDataIntoTop(allTasks, target);
    }

    return newTask;
}

export function getStarValue(id, allTasks) {
    const newTask = allTasks.map((task) => {
        if (task.id === id) {
            return { ...task, isStarred: !task.isStarred };
        }

        return task;
    });

    return newTask;
}

export function getDeletedValue(id, allTasks) {
    const newTasks = allTasks.filter((item) => item.id !== id);
    return newTasks;
}
