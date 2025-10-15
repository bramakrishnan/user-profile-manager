import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import GitHubRepos from './pages/GitHubRepos';
import Repos from './pages/Repos';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
  <Route path="/signup" element={<Signup />} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/repos" element={<ProtectedRoute><Repos /></ProtectedRoute>} />
        <Route path="/github" element={<ProtectedRoute><GitHubRepos /></ProtectedRoute>} />
      </Routes>
    </Layout>
  );
}
