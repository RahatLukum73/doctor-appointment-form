import { Routes, Route, Navigate } from 'react-router-dom';
import { Form, Login, Table } from './pages';
import { Notification } from './shared/ui/Notification/Notification';

export const App = () => {
	return (
		<>
			<Routes>
				<Route path='/' element={<Form />} />
				<Route path='/login' element={<Login />} />
				<Route path='/table' element={<Table />} />
				<Route path='*' element={<Navigate to='/' replace />} />
			</Routes>
			<Notification />
		</>
	);
};
