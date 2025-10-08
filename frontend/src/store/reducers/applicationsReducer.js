const initialState = {
	applications: [],
	currentApplication: null,
	loading: false,
	error: null,
	pagination: {
		current: 1,
		pages: 1,
		total: 0,
	},
	filters: {
		search: '',
		sort: '-createdAt',
	},
};

export const applicationsReducer = (state = initialState, action) => {
	switch (action.type) {
		case 'APPLICATIONS_REQUEST':
			return {
				...state,
				loading: true,
				error: null,
			};
		case 'APPLICATIONS_SUCCESS':
			return {
				...state,
				loading: false,
				applications: action.payload.data,
				pagination: action.payload.pagination,
				error: null,
			};
		case 'APPLICATIONS_FAILURE':
			return {
				...state,
				loading: false,
				applications: [],
				error: action.payload,
			};
		case 'CREATE_APPLICATION_REQUEST':
			return {
				...state,
				loading: true,
				error: null,
			};
		case 'CREATE_APPLICATION_SUCCESS':
			return {
				...state,
				loading: false,
				applications: [action.payload, ...state.applications],
				error: null,
			};
		case 'CREATE_APPLICATION_FAILURE':
			return {
				...state,
				loading: false,
				error: action.payload,
			};
		case 'SET_FILTERS':
			return {
				...state,
				filters: {
					...state.filters,
					...action.payload,
				},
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
