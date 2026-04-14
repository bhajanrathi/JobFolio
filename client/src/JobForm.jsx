import { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { useJobs } from "./context/UseJobs.js";

function JobForm() {
    const { job, editJob, createJob, fetchAllJobs, fetchJobById } = useJobs();
    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const today = new Date().toISOString().split('T')[0];

    const isEditMode = location.pathname.includes('/edit');

    const [formData, setFormData] = useState({
        company: job.company || "",
        role: job.role || "",
        status: job.status || "Applied",
        appliedDate: job.appliedDate || new Date().toISOString().split('T')[0],
        notes: job.notes || "",
        link: job.link || ""
    });

    useEffect(() => {
        if (isEditMode && job._id) {
            setFormData({
                company: job.company || "",
                role: job.role || "",
                status: job.status || "Applied",
                appliedDate: job.appliedDate?.split('T')[0] || new Date().toISOString().split('T')[0],
                notes: job.notes || "",
                link: job.link || ""
            });
        }
    }, [job]);


    useEffect(() => {
        if (isEditMode && id) {
            fetchJobById(id);
        }
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isEditMode) {
            await editJob(id, formData);
        } else {
            await createJob(formData);
        }
        await fetchAllJobs();
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-gray-950 flex items-center justify-center p-6">
            <div className="w-full max-w-xl bg-gray-900 border border-gray-800 rounded-2xl p-6">

                <div className="mb-6">
                    <h2 className="text-lg font-medium text-white">
                        {isEditMode ? "Edit application" : "Add job application"}
                    </h2>
                    <p className="text-sm text-gray-400 mt-0.5">
                        {isEditMode ? `Editing job ${id}` : "Track a new opportunity"}
                    </p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-2 gap-3">

                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-medium text-gray-400">Company</label>
                            <input
                                name="company"
                                type="text"
                                value={formData.company}
                                onChange={handleChange}
                                placeholder="e.g. Stripe"
                                className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gray-500"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-medium text-gray-400">Role</label>
                            <input
                                name="role"
                                type="text"
                                value={formData.role}
                                onChange={handleChange}
                                placeholder="e.g. Frontend Engineer"
                                className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gray-500"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-medium text-gray-400">Status</label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-gray-500"
                            >
                                <option value="Applied">Applied</option>
                                <option value="Interview">Interview</option>
                                <option value="Offer">Offer</option>
                                <option value="Rejected">Rejected</option>
                            </select>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-medium text-gray-400">Applied date</label>
                            <input
                                name="appliedDate"
                                type="date"
                                value={formData.appliedDate}
                                onChange={handleChange}
                                max={today}
                                className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-gray-500"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5 col-span-2">
                            <label className="text-xs font-medium text-gray-400">Notes</label>
                            <textarea
                                name="notes"
                                value={formData.notes}
                                onChange={handleChange}
                                placeholder="Referral, recruiter name, next steps..."
                                rows={3}
                                className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gray-500 resize-none"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5 col-span-2">
                            <label className="text-xs font-medium text-gray-400">Job link</label>
                            <input
                                name="link"
                                type="text"
                                value={formData.link}
                                onChange={handleChange}
                                placeholder="https://..."
                                className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gray-500"
                            />
                        </div>

                    </div>

                    <div className="flex justify-end gap-2 mt-6 pt-5 border-t border-gray-800">
                        <button
                            type="button"
                            onClick={() => navigate('/')}
                            className="px-4 py-2 text-sm text-gray-400 border border-gray-700 rounded-lg hover:bg-gray-800"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 text-sm font-medium text-gray-950 bg-white rounded-lg hover:bg-gray-100"
                        >
                            {isEditMode ? "Save changes" : "Create job"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default JobForm;