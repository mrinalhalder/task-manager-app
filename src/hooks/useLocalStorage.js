import { useState, useEffect } from "react";

const useLocalStorage = (key, initialValue) => {
    const [data, setData] = useState(() => {
        try {
            const save = localStorage.getItem(key);
            return save !== null ? JSON.parse(save) : initialValue;
        } catch (e) {
            console.error("Failed to read data:", e);
            return initialValue;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(data));
        } catch (e) {
            console.error("Failed to save data:", e);
        }
    }, [key, data]);

    return [data, setData];
};

export default useLocalStorage;
