import { createContext } from "react";

export type TTask = {
    id: string;
    value: string;
    status: boolean;
};

export type TTaskContext = {
    tasks: TTask[];
    setTasks: React.Dispatch<React.SetStateAction<TTask[]>>;
};

export const TaskContext = createContext<TTaskContext>({ tasks: [], setTasks: () => {} });