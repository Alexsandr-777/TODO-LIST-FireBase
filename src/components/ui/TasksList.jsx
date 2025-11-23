import React from 'react';
import styles from './TodoList.module.css';

const TasksList = ({ filterTasks, selectedTasks, onChangeCheckbox }) => {
	return (
		<ul className={styles.tasksList}>
			{filterTasks.map(({ id, title, completed }) => (
				<li key={id} className={completed ? styles.completedTask : ''}>
					<span>{title}</span>
					<input
						type="checkbox"
						checked={selectedTasks.includes(id)}
						onChange={() => onChangeCheckbox(id)}
					/>
				</li>
			))}
		</ul>
	);
};

export default TasksList;
