import React from 'react';
import styles from './TodoList.module.css';

const TasksButtonsBar = ({
	deleteTask,
	selectedTasks,
	selectedAll,
	tasks,
	deleteAllTask,
	updateTask,
}) => {
	return (
		<div className={styles.buttonsBar}>
			<button
				onClick={updateTask}
				disabled={selectedTasks.length === 0}
				className={styles.button}
			>
				Выполнить
			</button>
			<button
				onClick={deleteTask}
				disabled={selectedTasks.length === 0}
				className={styles.button}
			>
				Удалить выбранные задачи
			</button>
			<button
				onClick={selectedAll}
				disabled={tasks.length === 0}
				className={styles.button}
			>
				Вабрать все
			</button>
			<button onClick={deleteAllTask} className={styles.button}>
				Удалить все
			</button>
		</div>
	);
};

export default TasksButtonsBar;
