import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { BucketListProvider } from './context/BucketListContext';
import { PrivateRoute } from './components/Layout/PrivateRoute';
import { Navbar } from './components/Layout/Navbar';

// Pages
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ExplorePage from './pages/ExplorePage';
import CountryDetailPage from './pages/CountryDetailPage';
import BucketListPage from './pages/BucketListPage';

function MainAppLayout() {
  return (
    <>
      <Navbar />
      <div className="main-app-content">
        <Routes>
          {/* Protected Routes */}
          <Route element={<PrivateRoute />}>
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/explore/:cca3" element={<CountryDetailPage />} />
            <Route path="/bucket-list" element={<BucketListPage />} />
            <Route path="/" element={<Navigate to="/explore" replace />} />
          </Route>
          
          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/explore" replace />} />
        </Routes>
      </div>
    </>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <BucketListProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />

            {/* Main Application Routes (Protected and contains Navbar) */}
            <Route path="/*" element={<MainAppLayout />} />
          </Routes>
        </BucketListProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
