const initialState = {
	loading: false,
	notification: null,
};

export const uiReducer = (state = initialState, action) => {
	switch (action.type) {
		case 'SHOW_LOADING':
			return {
				...state,
				loading: true,
			};
		case 'HIDE_LOADING':
			return {
				...state,
				loading: false,
			};
		case 'SHOW_NOTIFICATION':
			return {
				...state,
				notification: action.payload,
			};
		case 'HIDE_NOTIFICATION':
			return {
				...state,
				notification: null,
			};
		default:
			return state;
	}
};
