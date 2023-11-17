import { useState } from "react";
import cal from '../assets/img/cal.jpg'

const Login = () => {
    const [isSignInActive, setIsSignInActive] = useState(true);

    const toggleForm = () => {
        setIsSignInActive(!isSignInActive);
    };

    return (
        <div className="flex h-screen bg-cover bg-center bg-no-repeat bg-fixed" style={{ backgroundImage: `url(${cal})` }}>
            <div className="m-auto p-10 bg-gray-800 bg-opacity-75 text-white w-full max-w-lg rounded-lg shadow-lg">
                {isSignInActive ? (
                    // iniciar sesion
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold">Iniciar Sesion</h2>
                        <input className="w-full text-center bg-transparent border-b border-white py-2" type="email" placeholder="Correo" />
                        <input className="w-full text-center bg-transparent border-b border-white py-2" type="password" placeholder="Contraseña" />
                        <button className="w-full bg-white text-gray-800 py-2 rounded-full font-bold mt-8" onClick={toggleForm}>Iniciar Sesion</button>
                        <p className="pt-8">¿Aun no tienes una cuenta? <button className="text-blue-500" onClick={toggleForm}>Registrarse</button></p>
                    </div>
                ) : (
                    // crear cuenta
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold">Crear una cuenta</h2>
                        <input className="w-full text-center bg-transparent border-b border-white py-2" type="text" placeholder="Nombre" />
                        <input className="w-full text-center bg-transparent border-b border-white py-2" type="email" placeholder="Correo" />
                        <input className="w-full text-center bg-transparent border-b border-white py-2" type="password" placeholder="Contraseña" />
                        <button className="w-full bg-white text-gray-800 py-2 rounded-full font-bold mt-8" onClick={toggleForm}>Registrarse</button>
                        <p className="pt-8">Si ya tienes una cuenta por favor <button className="text-blue-500" onClick={toggleForm}>inicia sesion aqui.</button></p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Login;
