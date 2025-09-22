import styles from "./Task.module.css";
import { TaskContext, type TTask } from "../TaskContext";
import { useContext, useEffect, useState } from "react";

export function Task({...task}: TTask) {
    const { tasks, setTasks } = useContext(TaskContext);
    const [status, setStatus] = useState(task.status);

    const handleTaskStatusChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        event.preventDefault();
        task.status = !task.status;
        const newTasks = tasks.map(t => t.id === task.id ? {...t, status: task.status} : t);
        setTasks(newTasks);
        localStorage.setItem('tasks', JSON.stringify(newTasks));
    }
    
    const handleTaskDelete = (event: React.MouseEvent) => {
        event.preventDefault();
        const newTasks = tasks.filter(t => t.id !== task.id);
        setTasks(newTasks);
        localStorage.setItem('tasks', JSON.stringify(newTasks));
    }

    const handleTaskEdit = (event: React.MouseEvent) => {
        event.preventDefault();

        console.log('edit');
    }

    useEffect(() => {
        setStatus(task.status);
    }, [task.status]);

    return (
        <form className={styles.task}>
            <input 
                className={styles.checkbox}
                type='checkbox' 
                onChange={handleTaskStatusChange}
                checked={status}>
            </input>
            <input 
                className={styles.text}
                type="text" 
                value={task.value} 
                onChange={(e) => task.value = e.target.value}
                disabled
            />
            <button 
                className={styles.button_edit} 
                type="button"
                onClick={handleTaskEdit}>
            </button>
            <button 
                className={styles.button_delete} 
                type="button"
                onClick={handleTaskDelete}>
            </button>

        </form>
    )
}