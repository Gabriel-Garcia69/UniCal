import './App.css';
import { BrowserRouter } from 'react-router-dom';
import AppRouter from '../AppRouter';

function App() {
  return (
    <>
      <BrowserRouter>
        <AppRouter />
        
        <Route path="/Logi" element={<Login/>}></Route>

      </BrowserRouter>
    </>
  );
}

export default App;