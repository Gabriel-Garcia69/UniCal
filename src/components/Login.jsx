import React, { useState } from 'react';
// You would import your TailwindCSS compiled CSS file here, typically in your main file (index.js or App.js)
// import './output.css'; 

const Login = () => {
    const [isSignInActive, setIsSignInActive] = useState(false);

    const toggleActive = () => {
        setIsSignInActive(!isSignInActive);
    };

    return (
        <div className="flex h-screen items-center justify-center bg-cover bg-fixed" style={{ backgroundImage: 'url(https://wallpapercave.com/wp/wp7425305.jpg)' }}>
            <div className={`container mx-auto px-4 h-auto flex ${isSignInActive ? 'flex-col' : 'flex-row'} transition-all duration-500 ease-out`}>
                <div className={`w-full max-w-md m-4 p-4 text-center bg-gray-800 bg-opacity-75 rounded-lg ${isSignInActive ? 'invisible opacity-0' : 'visible opacity-100'}`}>
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-white">Bienvenido</h2>
                        <p className="text-white">Si ya tienes una cuenta por favor inicia sesion aqui.</p>
                    </div>
                    <button onClick={toggleActive} className="px-10 py-2 text-black font-light bg-blue-500 rounded-full hover:bg-blue-600 transition-all duration-300 ease-in-out">
                        Iniciar Sesion
                    </button>
                </div>
                <form className={`w-full max-w-md m-4 p-4 text-center bg-gray-800 bg-opacity-75 rounded-lg ${isSignInActive ? 'visible opacity-100' : 'invisible opacity-0'}`}>
                    <h2 className="text-2xl font-bold text-white mb-8">Crear una cuenta</h2>
                    {/* ...rest of your input fields */}
                </form>
            </div>
        </div>
    );
};

export default Login;
