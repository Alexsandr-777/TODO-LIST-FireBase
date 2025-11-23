import React from 'react';
import styles from './TodoList.module.css';

const TaskForm = ({ onSubmit, newTask, onChange }) => {
	return (
		<form onSubmit={onSubmit} className={styles.form}>
			<label className={styles.field}>
				<input
					type="text"
					name="newTask"
					value={newTask}
					onChange={onChange}
					placeholder="Новая задача"
					className={styles.inputTask}
				/>
				<button
					className={styles.button}
					type="submit"
					disabled={!newTask.trim()}
				>
					Добавить задачу
				</button>
			</label>
		</form>
	);
};

export default TaskForm;
