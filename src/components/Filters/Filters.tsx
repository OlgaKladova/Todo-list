import styles from "./Filters.module.css";

type TFiltersProps = {
    onClick: (filter: string) => void;
    selectedFilter: string;
}

export function Filters({onClick, selectedFilter}: TFiltersProps) {
    const filters = ['Все', 'Активные', 'Выполненные'];
    return (
        <div className={styles.filters}>
            {filters.map(filter => 
                <span 
                    key={filter}
                    className={filter === selectedFilter ? styles.active : ''}
                    onClick={() => onClick(filter)}
                    >
                    {filter}
                </span>
            )}
        </div>
    )
}