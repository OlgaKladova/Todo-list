import { useCallback, useContext, useEffect, useState } from "react";
import { Filters } from "../Filters/Filters"
import { List } from "../List/List"
import { TaskContext, type TTask } from "../TaskContext";
import styles from "./SectionWithTasks.module.css";

export function SectionWithTasks() {
    const { tasks } = useContext(TaskContext);
    const [count, setCount] = useState(0);
    const [filteredTasks, setFilteredTasks] = useState([] as TTask[]);
    const [selectedFilter, setSelectedFilter] = useState('Все');

    const selectTasks = useCallback((value: string) => {
        switch (value) {
            case 'Все': return setFilteredTasks(tasks);
            case 'Активные': return setFilteredTasks(tasks.filter(task => !task.status));
            case 'Выполненные': return setFilteredTasks(tasks.filter(task => task.status));
            default: return;
        }
    }, [tasks]);
    
    const getTaskWord = (count: number) => {
        if (count % 10 === 1 && count % 100 !== 11) {
            return 'задача';
        } else if (count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 10 || count % 100 >= 20)) {
            return 'задачи';
        } else {
            return 'задач';
        }
    };

    const handleFilterClick = (value: string) => {
        setSelectedFilter(value);
        localStorage.setItem('selectedFilter', value);
        selectTasks(value);
    }

    useEffect(() => {
        const storedFilter = localStorage.getItem('selectedFilter') || 'Все';
        setSelectedFilter(storedFilter);
        selectTasks(storedFilter);
    }, [selectTasks]);

    useEffect(() => {
        setCount(tasks.filter(task => !task.status).length);
    }, [tasks]);

    if (!tasks) return null;

    return (
        <div className={styles.section}>
            <List tasks={filteredTasks}/>
            <div className={styles.section_footer}>
                <p>Осталось {count} {getTaskWord(count)}</p>
                <Filters onClick={handleFilterClick} selectedFilter={selectedFilter}/>
            </div>
        </div>
    )
}