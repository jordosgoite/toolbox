import { FETCH_FILES_REQUEST, FETCH_FILES_SUCCESS, FETCH_FILES_FAILURE } from './actions';

const initialState = {
  data: [],
  loading: false,
  error: null
};

export const filesReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_FILES_REQUEST:
      return { ...state, loading: true, error: null };
    case FETCH_FILES_SUCCESS:
      return { ...state, loading: false, data: action.payload };
    case FETCH_FILES_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};