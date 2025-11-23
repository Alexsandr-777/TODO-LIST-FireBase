import React from 'react';
import styles from './TodoList.module.css';
import { useTodoList } from '../module/index';
import TaskForm from './TaskForm';
import TasksSearch from './TasksSearch';
import TasksList from './TasksList';
import TasksButtonsBar from './TasksButtonsBar';

const TodoList = () => {
	const {
		newTask,
		tasks,
		search,
		selectedTasks,
		onChange,
		onSubmit,
		onChangeSearch,
		filterTasks,
		clearSearch,
		onChangeCheckbox,
		deleteTask,
		selectedAll,
		deleteAllTask,
		updateTask,
	} = useTodoList();

	return (
		<>
			<div className={styles.wrapper}>
				<h1 className={styles.title}>Todo-List</h1>

				{<TaskForm onSubmit={onSubmit} newTask={newTask} onChange={onChange} />}

				{
					<TasksSearch
						search={search}
						onChangeSearch={onChangeSearch}
						clearSearch={clearSearch}
					/>
				}

				{
					<TasksList
						filterTasks={filterTasks}
						onChangeCheckbox={onChangeCheckbox}
						selectedTasks={selectedTasks}
					/>
				}

				{
					<TasksButtonsBar
						updateTask={updateTask}
						deleteTask={deleteTask}
						selectedTasks={selectedTasks}
						selectedAll={selectedAll}
						tasks={tasks}
						deleteAllTask={deleteAllTask}
					/>
				}
			</div>
		</>
	);
};

export default TodoList;
