import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AppRouter from '../AppRouter';
import Login from './components/Login';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  return (
    <>
    <Header/>
      <BrowserRouter>
        <AppRouter />
        <Routes>

        <Route path="/Login" element={<Login/>}></Route>
        </Routes>
      </BrowserRouter>
      <Footer/>

      
    </>
  );
}

export default App;