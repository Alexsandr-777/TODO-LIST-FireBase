import React from 'react';
import styles from './App.module.css';
import TodoList from './components/ui/TodoList';

const App = () => {
	return (
		<div className={styles.wrapper}>
			<TodoList />
		</div>
	);
};

export default App;
