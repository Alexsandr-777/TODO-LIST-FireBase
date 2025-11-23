import { ref, onValue, push, update, remove } from 'firebase/database';
import { db } from '../../../firebase';

export const subscribeTasks = (onData, onError) => {
	const tasksDbRef = ref(db, 'tasks');

	const unsubscribe = onValue(
		tasksDbRef,
		(snapshot) => {
			const loadedTasks = snapshot.val();
			if (!loadedTasks) {
				onData([]);
				return;
			}
			const normalize = Object.entries(loadedTasks).map(([id, task]) => ({
				id,
				title: task.title,
				completed: !!task.completed,
			}));
			onData(normalize);
		},
		(error) => {
			console.error(error);
			onError?.error;
		},
	);
	return unsubscribe;
};

export const createTaskApi = async (title) => {
	const value = title.trim();
	if (!value) return;
	const tasksRef = ref(db, 'tasks');
	const taskData = { title: value, completed: false };
	await push(tasksRef, taskData);
};

export const updateTasksApi = async (selectedId, tasks) => {
	if (selectedId.length === 0) return;

	await Promise.all(
		selectedId.map((id) => {
			const task = tasks.find((t) => t.id === id);
			if (!task) return null;

			const taskRef = ref(db, `tasks/${id}`);
			return update(taskRef, { completed: true }); // или !task.completed
		}),
	);
};

export const deleteSelectedTasksApi = async (selectedId) => {
	if (selectedId.length === 0) return;

	await Promise.all(
		selectedId.map((id) => {
			const taskRef = ref(db, `tasks/${id}`);
			return remove(taskRef);
		}),
	);
};

export const deleteAllTasksApi = async () => {
	const tasksRef = ref(db, 'tasks');
	await remove(tasksRef);
};
