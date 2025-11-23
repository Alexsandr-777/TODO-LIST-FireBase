import { useEffect, useState } from 'react';
import {
	subscribeTasks,
	createTaskApi,
	updateTasksApi,
	deleteSelectedTasksApi,
	deleteAllTasksApi,
} from '../api/tasksApi';

export const useTodoList = () => {
	const [newTask, setNewTask] = useState('');
	const [tasks, setTasks] = useState([]);
	const [search, setSearch] = useState('');
	const [selectedTasks, setSelectedTasks] = useState([]);
	const [error, setError] = useState(null);
	const [isLoading, setIsLoading] = useState(false);

	const onChange = ({ target }) => {
		setNewTask(target.value);
	};

	const onSubmit = async (event) => {
		event.preventDefault();
		if (!newTask.trim()) return;
		try {
			await createTaskApi(newTask);
			setNewTask('');
		} catch (err) {
			setError(err.message);
		}
	};

	const onChangeSearch = ({ target }) => {
		setSearch(target.value);
	};

	const filterTasks = tasks.filter((task) =>
		task.title.toLowerCase().includes(search.toLowerCase()),
	);

	useEffect(() => {
		setIsLoading(true);
		setError(null);

		const unsubscribe = subscribeTasks(
			(data) => {
				setTasks(data);
				setIsLoading(false);
			},
			(error) => {
				console.error(error);
				(setError('Не удалось загрузить задачи'), setIsLoading(false));
				setIsLoading(false);
			},
		);
		return () => unsubscribe();
	}, []);

	const clearSearch = () => {
		setSearch('');
	};

	const onChangeCheckbox = (id) => {
		setSelectedTasks((prev) => {
			return prev.includes(id)
				? prev.filter((taskId) => taskId !== id)
				: [...prev, id];
		});
	};

	const updateTask = async () => {
		if (selectedTasks.length === 0) return;
		try {
			await updateTasksApi(selectedTasks, tasks);
			setTasks((prev) =>
				prev.map((task) =>
					selectedTasks.includes(task.id) ? { ...task, completed: true } : task,
				),
			);
			setSelectedTasks([]);
		} catch (err) {
			setError(err.message);
		}
	};

	const deleteTask = async () => {
		if (selectedTasks.length === 0) return;
		try {
			await deleteSelectedTasksApi(selectedTasks);
			setSelectedTasks([]);
		} catch (err) {
			setError(err.message);
		}
	};

	const selectedAll = () => {
		if (search && filterTasks.length === 0) return;
		if (filterTasks.length > 0) {
			const filterTaskId = filterTasks.map((task) => task.id);
			return setSelectedTasks(filterTaskId);
		}
		const taskId = tasks.map((task) => task.id);
		setSelectedTasks(taskId);
	};

	const deleteAllTask = async () => {
		if (tasks.length === 0) return;
		try {
			await deleteAllTasksApi();
			setSelectedTasks([]);
		} catch (err) {
			setError(err.message);
		}
	};
	return {
		newTask,
		tasks,
		search,
		selectedTasks,
		error,
		isLoading,
		onChange,
		onSubmit,
		onChangeSearch,
		clearSearch,
		filterTasks,
		onChangeCheckbox,
		updateTask,
		deleteTask,
		selectedAll,
		deleteAllTask,
	};
};
