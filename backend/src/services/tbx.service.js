const axios = require('axios');

const API_BASE_URL = 'https://echo-serv.tbxnet.com/v1/secret';
const API_KEY = 'Bearer aSuperSecretKey';

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: { Authorization: API_KEY }
});


const getFilesList = async () => {
  try {
    const response = await client.get('/files');
    return response.data.files || [];
  } catch (error) {
    console.error('Error fetching file list from external API:', error.message);
    return [];
  }
};


const getFileContent = async (fileName) => {
  try {
    const response = await client.get(`/file/${fileName}`);
    return response.data;
  } catch (error) {
    console.warn(`Error downloading file ${fileName}:`, error.message);
    return null;
  }
};

module.exports = {
  getFilesList,
  getFileContent
};