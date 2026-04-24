import axios from 'axios';

const instance = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
})

// Request interceptor to add token
instance.interceptors.request.use(
    (config) => {
        try {
            // Retrieve token from localStorage (or cookies, Redux, etc.)
            const token = localStorage.getItem('authToken');
            if (token) {
                // Add Authorization header
                config.headers['Authorization'] = `Bearer ${ token }`;
            }
        } catch (err) {
            console.error('Error retrieving token:', err);
        }
        return config;
    },
    (error) => {
        // Handle request error
        return Promise.reject(error);
    }
);

export const login = (data) => instance.post('/auth/login', data);
export const register = (data) => instance.post('/auth/register', data);
export const getAllJobs = () => instance.get('/jobs');
export const postJob = (data) => instance.post('/jobs', data);
export const getJob = (id) => instance.get(`/jobs/${id}`);
export const updateJob = (id, data) => instance.put(`/jobs/${id}`, data);
export const deleteJob = (id) => instance.delete(`/jobs/${id}`);
