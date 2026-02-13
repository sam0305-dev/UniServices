import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './JobBoard.css';
import BackButton from '../components/BackButton';

const JobBoard = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filters, setFilters] = useState({
        category: 'All',
        search: '',
        minBudget: '',
        maxBudget: ''
    });

    const [activeTab, setActiveTab] = useState('best_matches');

    const categories = [
        'All',
        'Resume Help',
        'Coding Help',
        'Tutoring',
        'Design',
        'Presentation',
        'Writing',
        'Other'
    ];



    useEffect(() => {
        fetchJobs();
    }, [filters.category]);

    const fetchJobs = async () => {
        try {
            setLoading(true);
            let url = `${import.meta.env.VITE_API_URL}/api/jobs?`;

            if (filters.category !== 'All') url += `category=${filters.category}&`;
            if (filters.search) url += `search=${filters.search}&`;
            if (filters.minBudget) url += `minBudget=${filters.minBudget}&`;
            if (filters.maxBudget) url += `maxBudget=${filters.maxBudget}&`;

            const res = await axios.get(url);
            setJobs(res.data.jobs); // in real app, we'd sort by 'best match' or 'recent'
            setError(null);
        } catch (err) {
            setError('Failed to load jobs');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchJobs();
    };

    const handleFilterChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value
        });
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

    return (
        <div className="job-board container py-8 max-w-5xl mx-auto">
            <BackButton />
            {/* Search Header */}
            <div className="mb-8">
                <form onSubmit={handleSearch} className="mb-4">
                    <div className="relative">
                        <input
                            type="text"
                            name="search"
                            className="w-full p-4 pl-12 border-2 border-gray-300 rounded-full text-lg focus:border-green-600 focus:ring-0 outline-none transition-colors"
                            placeholder="Search for jobs"
                            value={filters.search}
                            onChange={handleFilterChange}
                        />
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-gray-400">🔍</span>
                        <button type="submit" className="absolute right-2 top-2 bg-green-600 text-white p-2 rounded-full w-10 h-10 flex items-center justify-center hover:bg-green-700 transition-colors">
                            ➔
                        </button>
                    </div>
                </form>

            </div>

            {/* Main Content Area */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                {/* Tabs */}
                <div className="flex border-b border-gray-200 px-6 pt-4">
                    <h2 className="text-xl font-bold mr-8 pb-4">Jobs you might like</h2>
                </div>
                <div className="flex border-b border-gray-200 px-6">
                    {['Best Matches', 'Most Recent', 'Saved Jobs'].map((tab) => (
                        <button
                            key={tab}
                            className={`pb-3 mr-6 font-medium text-sm border-b-2 transition-colors ${activeTab === tab.toLowerCase().replace(' ', '_')
                                ? 'border-black text-black'
                                : 'border-transparent text-gray-500 hover:text-green-600'
                                }`}
                            onClick={() => setActiveTab(tab.toLowerCase().replace(' ', '_'))}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Sub-header text */}
                <div className="p-6 text-sm text-gray-500 border-b border-gray-100">
                    Browse jobs that match your experience to a client's hiring preferences. Ordered by most relevant.
                </div>

                {/* Job List */}
                {loading ? (
                    <div className="flex justify-center p-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
                    </div>
                ) : error ? (
                    <div className="p-6 text-red-600">{error}</div>
                ) : jobs.length === 0 ? (
                    <div className="p-12 text-center text-gray-500">
                        No jobs found. Try checking "Most Recent" or adjusting filters.
                    </div>
                ) : (
                    <div className="divide-y divide-gray-200">
                        {jobs.map(job => (
                            <div key={job._id} className="p-6 hover:bg-gray-50 transition-colors group relative">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="text-xs text-gray-500">Posted {getTimeAgo(job.createdAt)}</div>
                                    <div className="flex gap-2">
                                        <button className="text-gray-400 hover:text-green-600 border border-gray-300 rounded-full w-8 h-8 flex items-center justify-center">
                                            👎
                                        </button>
                                        <button className="text-gray-400 hover:text-green-600 border border-gray-300 rounded-full w-8 h-8 flex items-center justify-center">
                                            ♥
                                        </button>
                                    </div>
                                </div>

                                <Link to={`/jobs/${job._id}`} className="block">
                                    <h3 className="text-xl font-semibold text-gray-900 group-hover:text-green-600 group-hover:underline mb-2">
                                        {job.title}
                                    </h3>
                                </Link>

                                <div className="text-xs text-gray-500 mb-4 font-medium">
                                    Fixed-price - {job.experienceLevel || 'Intermediate'} - Est. Budget: ${job.budget} - {job.estimatedTime || 'Less than 1 month'}
                                </div>

                                <p className="text-gray-700 text-sm mb-4 line-clamp-2">
                                    {job.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium hover:bg-gray-200 cursor-pointer">
                                        {job.category}
                                    </span>
                                    {/* Mock tags for now based on title words */}
                                    {job.title.split(' ').slice(0, 3).map((word, i) => (
                                        <span key={i} className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium hover:bg-gray-200 cursor-pointer">
                                            {word}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center gap-4 text-xs text-gray-500">
                                    <div className="flex items-center gap-1 text-blue-600">
                                        <span>✓</span> Payment verified
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <span className="text-yellow-500">★★★★★</span>
                                        <span className="font-semibold text-gray-900">$0 spent</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <span>📍</span>
                                        <span>{job.client?.university || 'University Student'}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default JobBoard;
