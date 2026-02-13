import { useNavigate } from 'react-router-dom';

const BackButton = () => {
    const navigate = useNavigate();

    return (
        <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors mb-4 md:mb-6 group bg-transparent border-0 p-0 text-base font-medium cursor-pointer"
        >
            <span className="group-hover:-translate-x-1 transition-transform inline-block">←</span>
            Back
        </button>
    );
};

export default BackButton;
