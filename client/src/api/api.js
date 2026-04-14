import axios from 'axios';

const instance = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
})

export const getAllJobs = () => instance.get('/jobs');
export const postJob = (data) => instance.post('/jobs', data);
export const getJob = (id) => instance.get(`/jobs/${id}`);
export const updateJob = (id, data) => instance.put(`/jobs/${id}`, data);
export const deleteJob = (id) => instance.delete(`/jobs/${id}`);

