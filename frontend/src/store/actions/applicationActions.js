import { debounce } from 'lodash';

const API_URL = 'http://localhost:5000/api';

const getAuthHeaders = () => {
	const token = localStorage.getItem('token');
	return {
		'Content-Type': 'application/json',
		...(token && { Authorization: `Bearer ${token}` }),
	};
};

export const createApplication = applicationData => async dispatch => {
	try {
		dispatch({ type: 'CREATE_APPLICATION_REQUEST' });

		const response = await fetch(`${API_URL}/applications`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(applicationData),
		});

		const data = await response.json();

		if (!response.ok) {
			throw new Error(data.message || 'Ошибка при создании заявки');
		}

		dispatch({
			type: 'CREATE_APPLICATION_SUCCESS',
			payload: data.data,
		});

		dispatch({
			type: 'SHOW_NOTIFICATION',
			payload: { type: 'success', message: 'Заявка успешно отправлена!' },
		});

		return data;
	} catch (error) {
		const message = error.message || 'Ошибка при создании заявки';

		dispatch({
			type: 'CREATE_APPLICATION_FAILURE',
			payload: message,
		});

		dispatch({
			type: 'SHOW_NOTIFICATION',
			payload: { type: 'error', message },
		});

		throw error;
	}
};

export const fetchApplications =
	(params = {}) =>
	async dispatch => {
		try {
			dispatch({ type: 'APPLICATIONS_REQUEST' });

			const queryParams = new URLSearchParams({
				page: params.page || 1,
				limit: params.limit || 10,
				search: params.search || '',
				sort: params.sort || '-createdAt',
			}).toString();

			const response = await fetch(
				`${API_URL}/applications?${queryParams}`,
				{
					method: 'GET',
					headers: getAuthHeaders(),
				}
			);

			const data = await response.json();

			if (!response.ok) {
				throw new Error(data.message || 'Ошибка при загрузке заявок');
			}

			dispatch({
				type: 'APPLICATIONS_SUCCESS',
				payload: data,
			});
		} catch (error) {
			const message = error.message || 'Ошибка при загрузке заявок';

			dispatch({
				type: 'APPLICATIONS_FAILURE',
				payload: message,
			});

			if (error.message.includes('401')) {
				dispatch({ type: 'LOGOUT' });
			}
		}
	};

// Debounced search
export const searchApplications = debounce((search, dispatch) => {
	dispatch(fetchApplications({ search, page: 1 }));
}, 500);

export const setFilters = filters => dispatch => {
	dispatch({
		type: 'SET_FILTERS',
		payload: filters,
	});
	dispatch(fetchApplications({ ...filters, page: 1 }));
};

export const clearError = () => ({
	type: 'CLEAR_ERROR',
});
