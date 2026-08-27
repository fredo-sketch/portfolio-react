import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-neo-bg font-sans text-black flex flex-col">
      <Navbar />
      
      {/* Outlet ini yang bakal otomatis berubah isinya sesuai halaman (Home, dll) */}
      <div className="flex-grow">
        <Outlet />
      </div>
      
      <Footer />
    </div>
  );
}