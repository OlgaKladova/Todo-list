import { Task } from "../Task/Task";
import { TaskContext } from "../TaskContext";
import styles from "./List.module.css";
import { useContext } from "react";

export function List() {
    const { tasks } = useContext(TaskContext);
    console.log('list', tasks);
    if (!tasks) return null;
    const listItems = tasks.map(task => 
        <li key={task.id}>
            <Task {...task}/>
        </li>
    );
    return (
        <ul className={styles.list}>
            {listItems}
        </ul>
    );
}