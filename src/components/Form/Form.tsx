import { useContext, useState, type ChangeEvent, type SyntheticEvent } from "react";
import styles from "./Form.module.css";
import { faker } from '@faker-js/faker';
import { TaskContext } from "../TaskContext";

export function Form() {
    const {tasks, setTasks} = useContext(TaskContext);
    const [value, setValue] = useState('');
    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        event.preventDefault();
        setValue(event.target.value);
    };
    const handleSubmit = (event: SyntheticEvent) => {
        event.preventDefault();
        const newTasks = [...tasks, { id: faker.string.uuid(), value, status: false }];
        setTasks(newTasks);
        localStorage.setItem('tasks', JSON.stringify(newTasks));
        setValue('');
    }

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <input 
                className={styles.input} 
                type="text" 
                placeholder="Накормить кота" 
                value={value} 
                onChange={handleChange}
            />
            <button className={styles.button} type="submit" disabled={value === ''}>Добавить</button>
        </form>
    )
}