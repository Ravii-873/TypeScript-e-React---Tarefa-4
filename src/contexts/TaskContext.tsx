import { createContext } from "react";

export type Task = {
    id: string,
    name: string,
    date: Date,
    checked: boolean
}

export interface RemoveTaskProps {
    id: string
}

export interface AddTaskProps {
    name: string,
    date: Date
}

export interface CheckTaskProps {
    id: string
}


export interface Context {
    list: Task[],
    removeTask: (props: RemoveTaskProps) => void,
    addTask: (props: AddTaskProps) => void,
    checkTask: (props: CheckTaskProps) => void
}

const defaultContext: Context = {
    list: [],
    removeTask: ()=>{},
    addTask: ()=>{},
    checkTask: ()=>{},
}

const TaskContext = createContext<Context>(defaultContext);

export default TaskContext;