import { useNavigate } from 'react-router-dom';

const Icon = () => {
    let navigate = useNavigate(); 
    const handleOnClick = () => { 
        navigate('/Login'); 
    };
    return (
        <button 
            onClick={handleOnClick} 
            className="bg-green-900 self-stretch flex items-stretch justify-between gap-3.5 px-10 py-5 rounded-xl max-md:max-w-full max-md:flex-wrap hover:bg-green-800"
        >
            <div className="text-white text-4xl font-bold self-center whitespace-nowrap my-auto">
                <svg xmlns="http://www.w3.org/2000/svg" className="icon icon-tabler icon-tabler-user w-6 h-6" viewBox="0 0 24 24" strokeWidth="1.5" stroke="white" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <circle cx="12" cy="7" r="4" />
                    <path d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" />
                </svg>
            </div>
        </button>
    );
};

export default Icon;
