const API_URL = 'http://localhost:5000/api';

export const login = (email, password) => async dispatch => {
	try {
		dispatch({ type: 'LOGIN_REQUEST' });

		const response = await fetch(`${API_URL}/auth/login`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				email,
				password,
			}),
		});

		const data = await response.json();

		if (!response.ok) {
			throw new Error(data.message || 'Ошибка авторизации');
		}

		const { token, user } = data;

		localStorage.setItem('token', token);

		dispatch({
			type: 'LOGIN_SUCCESS',
			payload: { token, user },
		});

		dispatch({
			type: 'SHOW_NOTIFICATION',
			payload: { type: 'success', message: 'Успешный вход!' },
		});
	} catch (error) {
		const message = error.message || 'Ошибка авторизации';

		dispatch({
			type: 'LOGIN_FAILURE',
			payload: message,
		});

		dispatch({
			type: 'SHOW_NOTIFICATION',
			payload: { type: 'error', message },
		});
	}
};

export const logout = () => dispatch => {
	localStorage.removeItem('token');
	dispatch({ type: 'LOGOUT' });
	dispatch({
		type: 'SHOW_NOTIFICATION',
		payload: { type: 'success', message: 'Вы вышли из системы' },
	});
};

export const clearError = () => ({
	type: 'CLEAR_ERROR',
});
