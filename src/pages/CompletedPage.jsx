import React from 'react';
import AllTask from "../components/AllTask.jsx";

const CompletedPage = ({
    taskList,
    getID,
    getStarID,
    getDeleteID,
    getEditDetails,
}) => {
    return (
        <>
            <AllTask
                taskList={taskList}
                getID={getID}
                getStarID={getStarID}
                getDeleteID={getDeleteID}
                getEditDetails={getEditDetails}
            />
        </>
    );
};

export default CompletedPage;
