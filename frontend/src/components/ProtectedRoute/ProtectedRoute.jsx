import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

export const ProtectedRoute = ({ children }) => {
	const { isAuthenticated, loading } = useSelector(state => state.auth);

	if (loading) {
		return <div>Загрузка...</div>;
	}

	return isAuthenticated ? children : <Navigate to='/login' replace />;
};
