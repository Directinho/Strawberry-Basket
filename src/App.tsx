import { Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import Lista from './pages/lista';
import Navbar from './components/Navbar';

export default function App() {
  return (
    <div className="app-layout">
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lista/:culturas" element={<Lista />} />
        </Routes>
      </main>
    </div>
  );
}