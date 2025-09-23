import { Task } from "../Task/Task";
import type { TTask } from "../TaskContext";
import styles from "./List.module.css";

export function List({tasks}: {tasks: TTask[]}) {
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