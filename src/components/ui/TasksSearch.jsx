import React from 'react';
import styles from './TodoList.module.css';

const TasksSearch = ({ search, onChangeSearch, clearSearch }) => {
	return (
		<div className={styles.search}>
			<input
				type="text"
				name="searchTask"
				value={search}
				onChange={onChangeSearch}
				placeholder="Поиск задач"
				className={styles.searchTask}
			/>
			<button onClick={clearSearch} className={styles.button}>
				Очистить
			</button>
		</div>
	);
};

export default TasksSearch;
