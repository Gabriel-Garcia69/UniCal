import './App.css';
import { BrowserRouter, useRoutes } from 'react-router-dom';
import Login from './pages/Login';
import Home from './pages/Home';
import Header from './components/Header';
import Footer from './components/Footer';

const AppRoutes = () =>{
  let routes = useRoutes([
    {path: '/Login', element: <Login/>},
    {path:"/", element: <Home />} 

 
  ])
  return routes
}


function App() {
  return (
    <BrowserRouter>
    <Header/>
    <AppRoutes/>
    <Footer/>
    </BrowserRouter>

  );
}

export default App;