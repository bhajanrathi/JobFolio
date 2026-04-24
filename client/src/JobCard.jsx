import { useJobs } from "./context/UseJobs.js";
import { useNavigate } from "react-router-dom";
function JobCard({ job }) {
    const navigate = useNavigate();
    const { removeJob } = useJobs();
    let notesPresent = job.notes?.length !== 0 ? true : false;
    let linkPresent = job.link?.length !== 0 ? true : false;

    const statusColors = {
        Applied: 'bg-blue-900 text-blue-400',
        Interview: 'bg-yellow-900 text-yellow-400',
        Offer: 'bg-green-900 text-green-400',
        Rejected: 'bg-red-900 text-red-400',
    }
    return (
        <div className="bg-gray-900 p-5 border border-gray-800 rounded-xl shadow-sm hover:border-violet-500 transition-colors" onClick={() => navigate(`/edit/${job._id}`)}>
            <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-1">{job.company}</h4>
            <h5 className="text-lg text-gray-600 dark:text-gray-300 mb-3">{job.role}</h5>
            <span className={`inline-block px-3 py-1 text-sm rounded-full ${statusColors[job.status]} mb-3`}>{job.status}</span>
            <p className="text-sm text-gray-500 mb-4">{new Date(job.appliedDate).toLocaleDateString()}</p>
            {notesPresent && <p className="text-sm text-gray-500 mb-2">📝 {job.notes}</p>}
            {linkPresent && <a href={job.link} className="text-sm text-blue-500 underline mb-4 block">{job.link}</a>}
            <div className="flex gap-3 mt-4">
                <button className="flex-1 py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-lg text-sm" onClick={() => navigate(`/edit/${job._id}`)}>Edit</button>
                <button className="flex-1 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm" onClick={() => removeJob(job._id)}>Delete</button>
            </div>
        </div>
    )
}

export default JobCard;