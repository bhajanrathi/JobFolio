import { useState, createContext, useContext, useEffect } from "react";
import { getAllJobs, postJob, getJob, updateJob, deleteJob } from "../api/api.js";
import { useAuth } from './AuthContext.jsx'

export const JobContext = createContext();

export function JobContextProvider({ children }) {
    const [loading, setLoading] = useState(false);
    const [jobs, setJobs] = useState([]);
    const [job, setJob] = useState({});
    const [error, setError] = useState();
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('All');

    const { token } = useAuth();

    const fetchAllJobs = async () => {
        setLoading(true);
        try {
            const data = (await getAllJobs()).data;
            setJobs(data);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    const fetchJobById = async (id) => {
        setLoading(true);
        try {
            const data = (await getJob(id)).data;
            setJob(data);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    const createJob = async (jobData) => {
        setLoading(true);
        try {
            const newJob = (await postJob(jobData)).data;
            setJobs(prev => [...prev, newJob]);
            return newJob;
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    const editJob = async (id, updatedData) => {
        setLoading(true);
        try {
            const updatedJob = (await updateJob(id, updatedData)).data;
            setJob(updatedJob);
            setJobs(prev => prev.map(j => j._id === id ? updatedJob : j));
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    const removeJob = async (id) => {
        setLoading(true);
        try {
            await deleteJob(id);
            setJobs(prev => prev.filter(j => j._id !== id));
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    const clearError = () => setError(null);

    const searchedJobs = jobs.filter(job => job.company.toLowerCase().includes(search.toLowerCase()) || job.role.toLowerCase().includes(search.toLowerCase()));

    const filteredJobs = searchedJobs.filter(job => (status === 'All' || job.status === status));

    useEffect(() => {
        if (token) fetchAllJobs();
        else setJobs([]);
    }, [token]);

    return (
        <JobContext.Provider value={{ loading, jobs, job, error, fetchAllJobs, fetchJobById, createJob, editJob, removeJob, clearError, search, setSearch, filteredJobs, status, setStatus, searchedJobs }}>
            {children}
        </JobContext.Provider>
    )
}



/*



*/