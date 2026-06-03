import axios from 'axios';

export const FETCH_FILES_REQUEST = 'FETCH_FILES_REQUEST';
export const FETCH_FILES_SUCCESS = 'FETCH_FILES_SUCCESS';
export const FETCH_FILES_FAILURE = 'FETCH_FILES_FAILURE';

const API_URL = 'http://localhost:3001/files/data';

export const fetchFiles = (fileName = '') => {
  return async (dispatch) => {
    dispatch({ type: FETCH_FILES_REQUEST });
    try {
      // Si viene fileName, agregamos el query param opcional
      const url = fileName ? `${API_URL}?fileName=${fileName}` : API_URL;
      const response = await axios.get(url);
      dispatch({ type: FETCH_FILES_SUCCESS, payload: response.data });
    } catch (error) {
      dispatch({ type: FETCH_FILES_FAILURE, payload: error.message });
    }
  };
};