import { Routes, Route } from 'react-router-dom';
import Index from './src/pages/Index';

function AppRouter() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Index />} />
      </Routes>
    </>
  );
}

export default AppRouter
