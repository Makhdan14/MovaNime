import React from 'react';
import { useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ReaderProvider } from './context/ReaderContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { MobileNav } from './components/layout/MobileNav';
import { AppRoutes } from './routes/AppRoutes';

const AppLayout: React.FC = () => {
  const location = useLocation();
  const isReaderView = location.pathname.includes('/read/');

  return (
    <div className="min-h-screen flex flex-col bg-[#050507] text-gray-100 font-sans selection:bg-purple-600 selection:text-white">
      {/* Hide general Navbar on Reader page for full immersion */}
      {!isReaderView && <Navbar />}

      {/* Main Page Content */}
      <main className="flex-grow">
        <AppRoutes />
      </main>

      {/* Hide Footer & MobileNav on Reader page */}
      {!isReaderView && <Footer />}
      {!isReaderView && <MobileNav />}
    </div>
  );
};

export function App() {
  return (
    <AuthProvider>
      <ReaderProvider>
        <AppLayout />
      </ReaderProvider>
    </AuthProvider>
  );
}

export default App;
