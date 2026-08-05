import React, { useState } from "react";
import TaskContext from "./TaskContext";
import type { Task, RemoveTaskProps, AddTaskProps, CheckTaskProps } from "./TaskContext"

interface TaskContextProviderChildren {
    children: React.ReactNode;
}

function TaskContextProvider({ children }: TaskContextProviderChildren) {
    const [list, setList] = useState<Task[]>([]);

    function removeTask({ id }: RemoveTaskProps) {
        const nextListState = list.filter((el) => el.id !== id)
        setList(nextListState);
    }

    function addTask({ name, date }: AddTaskProps) {
        const newTask: Task = {
            id: crypto.randomUUID(),
            name,
            date,
            checked: false
        }

        setList(a => [...a, newTask]);
    }

    function checkTask({ id }: CheckTaskProps) {
        const nextListState = list.map((el) => {
            if(el.id === id)
                return {...el, checked: !el.checked};
            else
                return el;
        })

        setList(nextListState);
    }

    return (
        <TaskContext.Provider value={{list, removeTask, addTask, checkTask}}>{children}</TaskContext.Provider>
    )
}

export default TaskContextProvider;