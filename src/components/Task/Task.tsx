import styles from "./Task.module.css";
import { TaskContext, type TTask } from "../TaskContext";
import { useContext, useState } from "react";

export function Task({...task}: TTask) {
    const { tasks, setTasks } = useContext(TaskContext);
    const [taskValue, setTask] = useState(task.value);
    const handleTaskDelete = (event: React.MouseEvent) => {
        event.preventDefault();
        const newTasks = tasks.filter(t => t.id !== task.id);
        setTasks(newTasks);
        console.log('delete', tasks);
        localStorage.setItem('tasks', JSON.stringify(newTasks));
    }

    const handleTaskEdit = (event: React.MouseEvent) => {
        event.preventDefault();

        console.log('edit');
    }

    return (
        <form className={styles.task}>
            <input 
                className={styles.checkbox}
                type='checkbox' 
                onChange={() => task.status = !task.status} 
                checked={task.status === true}>
            </input>
            <input 
                className={styles.text}
                type="text" 
                value={task.value} 
                onChange={(event) => setTask(event.target.value)}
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