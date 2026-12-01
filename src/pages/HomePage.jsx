import React from 'react';
import AddTask from "../components/AddTask";
import AllTask from "../components/AllTask";

const HomePage = ({
    taskList,
    onAddTask,
    getID,
    getStarID,
    getDeleteID,
    getEditDetails,
}) => {
    return (
        <>
            <AddTask onAddTask={onAddTask} />

            {/* Task List Area (Ready for your tasks) */}
            <div className="pt-2">
                {/* Your TaskList component will go here */}
                <AllTask
                    taskList={taskList}
                    getID={getID}
                    getStarID={getStarID}
                    getDeleteID={getDeleteID}
                    getEditDetails={getEditDetails}
                />
            </div>
        </>
    );
};

export default HomePage;
