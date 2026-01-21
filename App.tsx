
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DataProvider } from './hooks/useAppData';
import UserPage from './pages/UserPage';
import ProgramDetailPage from './pages/ProgramDetailPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import BlogListPage from './pages/BlogListPage';
import BlogPostPage from './pages/BlogPostPage';
import ContactPage from './pages/ContactPage';
import { LOGO_URL } from './assets/logo';

const SplashScreen = () => (
  <div className="flex flex-col items-center justify-center h-screen bg-[#224481]">
    <div className="w-96 h-96 bg-white rounded-full flex items-center justify-center shadow-2xl animate-fadeInUpScale">
      <img src={LOGO_URL} alt="Logo" className="w-64 h-64" />
    </div>
  </div>
);

// FIX: Changed type from JSX.Element to React.ReactElement to resolve namespace error.
// FIX: Use React.FC to correctly type the component with children, resolving a 'missing property' error.
const PrivateRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const isAuthenticated = sessionStorage.getItem('isAdminAuthenticated') === 'true';
  return isAuthenticated ? children : <Navigate to="/admin" />;
};

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); 
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <DataProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<UserPage />} />
          <Route path="/program/:programId" element={<ProgramDetailPage />} />
          <Route path="/blog" element={<BlogListPage />} />
          <Route path="/blog/:postId" element={<BlogPostPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminLoginPage />} />
          <Route 
            path="/admin/dashboard" 
            element={
              <PrivateRoute>
                <AdminDashboardPage />
              </PrivateRoute>
            } 
          />
        </Routes>
      </HashRouter>
    </DataProvider>
  );
}