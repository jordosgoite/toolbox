import { createStore, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import { filesReducer } from './reducer';

const store = createStore(filesReducer, applyMiddleware(thunk));

export default store;