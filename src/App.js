import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardPage from './pages/DashboardPage'

function App() {
  return (
    <div className="App">
      <Routes>
        {/* Default route: Redirect to login */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />
        
        {/* Will add these routes as i build the pages */}
        {/* <Route path="/register" element={<RegisterPage />} /> */}

        <Route path="/dashboard"
         element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
         }
        />
        {/* <Route path="/dashboard" element={<DashboardPage />} /> */}
      </Routes>
    </div>
  );
}

export default App;
