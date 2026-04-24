import JobCard from './JobCard.jsx';
import { useJobs } from "./context/UseJobs.js";
import { useNavigate } from 'react-router-dom';
import Dashboard from './Dashboard.jsx';
import { useAuth } from './context/AuthContext.jsx';

function JobList() {
    const navigate = useNavigate();
    const { jobs } = useJobs();
    const { signOut } = useAuth();
    return (
        <div className="min-h-screen bg-gray-950 px-6 py-8">

            <div className="max-w-5xl mx-auto mt-5">

                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-white">Job Tracker</h1>
                    <div className="flex gap-2">
                        <button onClick={() => navigate('/add')} className="px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white text-sm rounded-lg">+ Add Job</button>
                        <button className="px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white text-sm rounded-lg" onClick={signOut}>Sign out</button>
                    </div>
                </div>

                <Dashboard />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                    {jobs.map((job) => <JobCard job={job} key={job._id} />)}
                </div>
            </div>
        </div>
    )
}

export default JobList;