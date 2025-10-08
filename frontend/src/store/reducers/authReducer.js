const initialState = {
	token: localStorage.getItem('token'),
	user: null,
	isAuthenticated: false,
	loading: false,
	error: null,
};

export const authReducer = (state = initialState, action) => {
	switch (action.type) {
		case 'LOGIN_REQUEST':
			return {
				...state,
				loading: true,
				error: null,
			};
		case 'LOGIN_SUCCESS':
			return {
				...state,
				loading: false,
				token: action.payload.token,
				user: action.payload.user,
				isAuthenticated: true,
				error: null,
			};
		case 'LOGIN_FAILURE':
			return {
				...state,
				loading: false,
				token: null,
				user: null,
				isAuthenticated: false,
				error: action.payload,
			};
		case 'LOGOUT':
			return {
				...state,
				token: null,
				user: null,
				isAuthenticated: false,
				error: null,
			};
		case 'CLEAR_ERROR':
			return {
				...state,
				error: null,
			};
		default:
			return state;
	}
};
