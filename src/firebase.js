import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
	apiKey: 'AIzaSyCpb5xXTEVHoTHll1syGW5oImUqLYmOQA8',
	authDomain: 'todolistproject-ba0cc.firebaseapp.com',
	projectId: 'todolistproject-ba0cc',
	storageBucket: 'todolistproject-ba0cc.firebasestorage.app',
	messagingSenderId: '259343697644',
	appId: '1:259343697644:web:6ed3a57d883c39ee9e47c9',
	databaseURL:
		'https://todolistproject-ba0cc-default-rtdb.europe-west1.firebasedatabase.app/',
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
