import styles from "./Task.module.css";
import { TaskContext, type TTask } from "../TaskContext";
import { useContext, useEffect, useRef, useState } from "react";

export function Task({...task}: TTask) {
    const { tasks, setTasks } = useContext(TaskContext);
    const [status, setStatus] = useState(task.status);
    const [editing, setEditing] = useState(false);
    const [taskValue, setTaskValue] = useState(task.value);
    const inputRef = useRef<HTMLInputElement>(null);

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
        setEditing(!editing);
    }

    const handleTaskChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        event.preventDefault();
        setTaskValue(event.target.value);
    }

    const handleTaskSave = (event: React.MouseEvent | React.KeyboardEvent) => {
        event.preventDefault();
        if((event as React.KeyboardEvent).key === 'Enter' || (event as React.MouseEvent).type === 'click') {
            const newTasks = tasks.map(t => t.id === task.id ? {...t, value: taskValue} : t);
            setTasks(newTasks);
            localStorage.setItem('tasks', JSON.stringify(newTasks));
            setEditing(!editing);
        }
    }

    useEffect(() => {
        setStatus(task.status);
    }, [task.status]);

    useEffect(() => {
        if(editing && inputRef.current) inputRef.current.focus();
    }, [editing]);

    return (
        <form className={styles.task}>
            <input 
                className={styles.checkbox}
                type='checkbox' 
                onChange={handleTaskStatusChange}
                checked={status}>
            </input>
            <input 
                ref={inputRef}
                className={styles.text + ' ' + (editing ? styles.text_editing : '')}
                type="text" 
                value={taskValue} 
                onChange={handleTaskChange}
                onKeyDown={(e) => e.key === 'Enter' && handleTaskSave(e)}
                disabled = {!editing}
            />
            <button 
                className={editing ? styles.button_save : styles.button_edit} 
                type="button"
                onClick={editing ? handleTaskSave : handleTaskEdit}>
            </button>
            <button 
                className={styles.button_delete} 
                type="button"
                onClick={handleTaskDelete}>
            </button>

        </form>
    )
}