import JobCard from './JobCard.jsx';
import { useJobs } from "./context/UseJobs.js";
import { useNavigate } from 'react-router-dom';
import Dashboard from './Dashboard.jsx';
import { useAuth } from './context/AuthContext.jsx';
import { useState } from 'react';

function JobList() {
    const navigate = useNavigate();
    const { jobs, search, setSearch, filteredJobs, status, setStatus } = useJobs();
    const { signOut } = useAuth();

    return (
        <div className="min-h-screen bg-gray-950 px-6 py-8">

            <div className="max-w-5xl mx-auto mt-5">

                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-white">Job Tracker</h1>
                    <div className="flex items-center gap-1">
                        <input type='text' value={search} placeholder='Search...' className='w-100 px-4 py-2 border-r-0 rounded-l-lg bg-gray-800 text-white focus:outline-none focus:ring-1 focus:ring-violet-600' onChange={(e) => setSearch(e.target.value)} />
                        <select value={status} className='bg-gray-800 border-l border-gray-700 text-white rounded-r-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-violet-600' onChange={(e) => setStatus(e.target.value)}>
                            <option value="All">All</option>
                            <option value="Applied">Applied</option>
                            <option value="Interview">Interview</option>
                            <option value="Offer">Offer</option>
                            <option value="Rejected">Rejected</option>
                        </select>
                    </div>
                    <div className="flex gap-2">
                        <button onClick={() => navigate('/add')} className="px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white text-sm rounded-lg">+ Add Job</button>
                        <button className="px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white text-sm rounded-lg" onClick={signOut}>Sign out</button>
                    </div>
                </div>

                <Dashboard />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                    {filteredJobs.map((job) => <JobCard job={job} key={job._id} />)}
                </div>
            </div>
        </div>
    )
}

export default JobList;