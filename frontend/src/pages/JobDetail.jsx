import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import BackButton from '../components/BackButton';

const JobDetail = () => {
    const { id } = useParams();
    const { token, user, isAuthenticated } = useAuth();
    const [job, setJob] = useState(null);
    const [proposals, setProposals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showProposalForm, setShowProposalForm] = useState(false);
    const [viewProposals, setViewProposals] = useState(false);

    // Proposal Form State
    const [proposal, setProposal] = useState({
        coverLetter: '',
        bidAmount: '',
        estimatedDays: ''
    });

    useEffect(() => {
        fetchJob();
    }, [id]);

    const fetchJob = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/jobs/${id}`);
            setJob(res.data.job);
        } catch (err) {
            setError('Failed to load job details');
        } finally {
            setLoading(false);
        }
    };

    const handleProposalSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                }
            };

            await axios.post(
                `${import.meta.env.VITE_API_URL}/api/jobs/${id}/apply`,
                proposal,
                config
            );

            alert('Proposal submitted successfully!');
            setShowProposalForm(false);
            // Optionally refresh or redirect
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to submit proposal');
        }
    };

    const fetchProposals = async () => {
        try {
            const config = {
                headers: { Authorization: `Bearer ${token}` }
            };
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/jobs/${id}/proposals`, config);
            setProposals(res.data.proposals);
            setViewProposals(true);
        } catch (err) {
            console.error(err);
            alert('Failed to load proposals');
        }
    };

    const handleAcceptProposal = async (proposalId) => {
        if (!window.confirm('Are you sure you want to accept this proposal? This will create a booking.')) return;

        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                }
            };

            await axios.post(
                `${import.meta.env.VITE_API_URL}/api/bookings/accept-proposal`,
                { proposalId },
                config
            );

            alert('Proposal accepted! You can view the booking in your dashboard.');
            // Refresh proposals
            fetchProposals();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to accept proposal');
        }
    };

    const getTimeAgo = (date) => {
        const seconds = Math.floor((new Date() - new Date(date)) / 1000);
        let interval = seconds / 31536000;
        if (interval > 1) return Math.floor(interval) + " years ago";
        interval = seconds / 2592000;
        if (interval > 1) return Math.floor(interval) + " months ago";
        interval = seconds / 86400;
        if (interval > 1) return Math.floor(interval) + " days ago";
        interval = seconds / 3600;
        if (interval > 1) return Math.floor(interval) + " hours ago";
        interval = seconds / 60;
        if (interval > 1) return Math.floor(interval) + " minutes ago";
        return Math.floor(seconds) + " seconds ago";
    };

    if (loading) return <div className="flex justify-center py-12"><div className="spinner"></div></div>;
    if (error) return <div className="container py-8"><div className="alert alert-error">{error}</div></div>;
    if (!job) return <div className="container py-8"><div className="alert alert-error">Job not found</div></div>;

    const isClient = user?._id === job.client._id;

    return (
        <div className="container py-8 max-w-6xl mx-auto">
            <BackButton />
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Main Content - 3 cols */}
                <div className="lg:col-span-3">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
                        <div className="job-header mb-8 pb-6 border-b border-gray-200">
                            <h1 className="text-2xl font-bold mb-4 text-gray-900">{job.title}</h1>
                            <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-6">
                                <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full font-medium">{job.category}</span>
                                <span className="flex items-center">Posted {getTimeAgo(job.createdAt)}</span>
                                <span className="flex items-center">📍 Worldwide</span>
                            </div>

                            <div className="border-t border-gray-100 pt-6">
                                <p className="text-gray-800 leading-relaxed whitespace-pre-wrap text-base">
                                    {job.description}
                                </p>
                            </div>

                            <div className="mt-8 pt-6 border-t border-gray-200">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="flex items-start gap-3">
                                        <div className="mt-1 text-gray-400">🏷️</div>
                                        <div>
                                            <h4 className="font-semibold text-sm text-gray-900">Experience Level</h4>
                                            <p className="text-sm text-gray-600">{job.experienceLevel || 'Intermediate'}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="mt-1 text-gray-400">⏱️</div>
                                        <div>
                                            <h4 className="font-semibold text-sm text-gray-900">Project Type</h4>
                                            <p className="text-sm text-gray-600">One-time project</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="mt-1 text-gray-400">📅</div>
                                        <div>
                                            <h4 className="font-semibold text-sm text-gray-900">Est. Time</h4>
                                            <p className="text-sm text-gray-600">{job.estimatedTime || 'Less than 1 month'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t border-gray-200">
                                <h3 className="font-bold text-lg mb-4">Skills and Expertise</h3>
                                <div className="flex flex-wrap gap-2">
                                    {job.title.split(' ').concat([job.category]).slice(0, 5).map((skill, i) => (
                                        <span key={i} className="bg-gray-100 text-gray-700 px-4 py-1.5 rounded-full text-sm font-medium hover:bg-gray-200 cursor-pointer transition-colors">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t border-gray-200">
                                <h3 className="font-bold text-lg mb-4">Activity on this job</h3>
                                <div className="space-y-2 text-sm text-gray-600">
                                    <div className="flex justify-between max-w-xs">
                                        <span>Proposals:</span>
                                        <span className="font-medium">{proposals.length > 0 ? proposals.length : 'Less than 5'}</span>
                                    </div>
                                    <div className="flex justify-between max-w-xs">
                                        <span>Interviewing:</span>
                                        <span className="font-medium">0</span>
                                    </div>
                                    <div className="flex justify-between max-w-xs">
                                        <span>Invites sent:</span>
                                        <span className="font-medium">0</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Proposal Form Section (Freelancer View) */}
                    {isAuthenticated && !isClient && (
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8" id="proposal-form">
                            <h2 className="text-xl font-bold mb-6">Submit a Proposal</h2>
                            {!showProposalForm ? (
                                <div className="text-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                                    <p className="mb-4 text-gray-600">Interested in this job? Apply now to start working.</p>
                                    <button
                                        className="btn btn-primary btn-lg"
                                        onClick={() => setShowProposalForm(true)}
                                    >
                                        Apply for this Job
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleProposalSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Bid Amount ($)</label>
                                            <div className="relative">
                                                <span className="absolute left-3 top-2 text-gray-500">$</span>
                                                <input
                                                    type="number"
                                                    className="form-input pl-8"
                                                    value={proposal.bidAmount}
                                                    onChange={e => setProposal({ ...proposal, bidAmount: e.target.value })}
                                                    required
                                                />
                                            </div>
                                            <p className="text-xs text-gray-500 mt-1">Total amount the client will see</p>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Days</label>
                                            <input
                                                type="number"
                                                className="form-input"
                                                value={proposal.estimatedDays}
                                                onChange={e => setProposal({ ...proposal, estimatedDays: e.target.value })}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Cover Letter</label>
                                        <textarea
                                            className="form-textarea w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
                                            rows="8"
                                            value={proposal.coverLetter}
                                            onChange={e => setProposal({ ...proposal, coverLetter: e.target.value })}
                                            required
                                            placeholder="Introduce yourself and explain why you're the best fit for this job..."
                                        ></textarea>
                                    </div>

                                    <div className="flex gap-4 pt-4 border-t border-gray-100">
                                        <button
                                            type="submit"
                                            className="btn btn-primary"
                                        >
                                            Submit Proposal
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-ghost text-gray-600 hover:bg-gray-100"
                                            onClick={() => setShowProposalForm(false)}
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    )}

                    {/* Proposals List (Client View) */}
                    {isClient && (
                        <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold">Proposals ({proposals.length})</h2>
                                {!viewProposals && (
                                    <button
                                        onClick={fetchProposals}
                                        className="btn btn-outline btn-sm"
                                    >
                                        Load Proposals
                                    </button>
                                )}
                            </div>

                            {viewProposals && (
                                <div className="space-y-4">
                                    {proposals.length === 0 ? (
                                        <p className="text-gray-500 italic">No proposals yet.</p>
                                    ) : (
                                        proposals.map(prop => (
                                            <div key={prop._id} className="p-4 border border-gray-200 rounded-lg hover:border-green-500 transition-colors">
                                                <div className="flex justify-between items-start mb-4">
                                                    <div className="flex items-center gap-4">
                                                        <img
                                                            src={prop.freelancer.profilePhoto || `https://ui-avatars.com/api/?name=${prop.freelancer.name}`}
                                                            alt={prop.freelancer.name}
                                                            className="w-12 h-12 rounded-full border border-gray-200"
                                                        />
                                                        <div>
                                                            <div className="font-bold text-gray-900">{prop.freelancer.name}</div>
                                                            <div className="text-sm text-gray-500">
                                                                {prop.freelancer.university || 'University Student'}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <div className="text-xl font-bold text-gray-900">${prop.bidAmount}</div>
                                                        <div className="text-sm text-gray-500">{prop.estimatedDays} days</div>
                                                    </div>
                                                </div>
                                                <p className="text-gray-700 mb-4 whitespace-pre-wrap">{prop.coverLetter}</p>
                                                <div className="flex justify-end gap-3">
                                                    <Link to={`/profile/${prop.freelancer._id}`} className="btn btn-outline btn-sm">
                                                        View Profile
                                                    </Link>
                                                    <button
                                                        onClick={() => handleAcceptProposal(prop._id)}
                                                        className="btn btn-primary btn-sm"
                                                    >
                                                        Accept Proposal
                                                    </button>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Sidebar - 1 col */}
                <div className="lg:col-span-1">
                    {/* Action Buttons */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
                        {!isClient && (
                            <>
                                <button
                                    className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2.5 rounded-full mb-4 transition-colors shadow-sm"
                                    onClick={() => {
                                        setShowProposalForm(true);
                                        document.getElementById('proposal-form')?.scrollIntoView({ behavior: 'smooth' });
                                    }}
                                >
                                    Apply Now
                                </button>
                                <button className="w-full bg-white border border-green-600 text-green-600 hover:bg-green-50 font-semibold py-2.5 rounded-full mb-6 transition-colors flex items-center justify-center gap-2">
                                    <span>♥</span> Save Job
                                </button>
                            </>
                        )}
                        {isClient && (
                            <Link to={`/dashboard`} className="block w-full text-center bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2.5 rounded-full mb-6 transition-colors">
                                Back to Dashboard
                            </Link>
                        )}

                        <div className="text-sm text-gray-500">
                            <div className="flex justify-between mb-2">
                                <span>Send a proposal for:</span>
                                <span>{job.connectionsCost || 4} Connects</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Available Connects:</span>
                                <span>120</span>
                            </div>
                        </div>
                    </div>

                    {/* About the Client */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <h3 className="font-bold text-lg mb-4 text-gray-900">About the client</h3>

                        <div className="space-y-5">
                            <div className="flex items-center gap-3">
                                <div className="text-green-600 text-lg">✓</div>
                                <div>
                                    <div className="font-semibold text-gray-900">Payment method verified</div>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="text-yellow-500 text-lg">★★★★★</div>
                                <div>
                                    <div className="font-semibold text-gray-900">5.00 of 5 reviews</div>
                                </div>
                            </div>

                            <div>
                                <div className="font-semibold text-gray-900 mb-1">{job.client.university || 'University of Magic'}</div>
                                <div className="text-sm text-gray-500">{job.client.major || 'Computer Science'}</div>
                            </div>

                            <div>
                                <div className="font-semibold text-gray-900 mb-1">10 Jobs posted</div>
                                <div className="text-sm text-gray-500">80% hire rate, 1 open job</div>
                            </div>

                            <div>
                                <div className="font-semibold text-gray-900 mb-1">$500+ Total Spent</div>
                                <div className="text-sm text-gray-500">45 hires</div>
                            </div>

                            <div className="text-xs text-gray-400 pt-2 border-t border-gray-100">
                                Member since {new Date(job.client.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </div>
                        </div>
                    </div>

                    {/* Job Link */}
                    <div className="mt-6">
                        <h4 className="font-semibold text-gray-900 mb-2 text-sm">Job Link</h4>
                        <div className="bg-gray-100 p-2 rounded text-xs text-gray-500 truncate select-all">
                            {window.location.href}
                        </div>
                        <button className="text-green-600 font-semibold text-sm mt-1 hover:underline">Copy link</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobDetail;
