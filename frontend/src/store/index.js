import { createStore, combineReducers, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';
import { authReducer } from './reducers/authReducer';
import { applicationsReducer } from './reducers/applicationsReducer';
import { uiReducer } from './reducers/uiReducer';

const rootReducer = combineReducers({
	auth: authReducer,
	applications: applicationsReducer,
	ui: uiReducer,
});

export const store = createStore(rootReducer, applyMiddleware(thunk));
