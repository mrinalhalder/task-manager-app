const addNewTask = (title) => {
    const newTask = {
        id: Date.now(),
        title,
        isCompleted: false,
        isStarred: false,
    };

    return newTask;
  };

export default addNewTask;