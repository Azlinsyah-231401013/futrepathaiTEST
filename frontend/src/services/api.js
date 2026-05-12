import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000'
});

export const analyzeCV = (cvText) => {
  return API.post('/analyze', { cvText });
};