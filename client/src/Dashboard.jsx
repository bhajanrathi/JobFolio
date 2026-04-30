import { useJobs } from "./context/UseJobs.js";

function Dashboard() {
    const { searchedJobs } = useJobs();
    const applied = searchedJobs.filter((job) => job.status === 'Applied');
    const interview = searchedJobs.filter((job) => job.status === 'Interview');
    const offer = searchedJobs.filter((job) => job.status === 'Offer');
    const rejected = searchedJobs.filter((job) => job.status === 'Rejected');

    return (
        <div className="grid grid-cols-5 gap-3 mb-2">
            {[['All', applied.length+interview.length+offer.length+rejected.length, 'text-white'],['Applied', applied.length, 'text-blue-400'], ['Interview', interview.length, 'text-yellow-400'], ['Offer', offer.length, 'text-green-400'], ['Rejected', rejected.length, 'text-red-400']].map(([label, count, color]) => (
                <div key={label} className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center">
                    <p className={`text-2xl font-bold ${color}`}>{count}</p>
                    <p className="text-xs text-gray-500 mt-1">{label}</p>
                </div>
            ))}
        </div>
    )
}

export default Dashboard;