import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const PrivateRoute = () => {
  const { user, loading } = useAuth();

  if (loading) return <div className="text-center py-20">Loading...</div>;
  return user ? <Outlet /> : <Navigate to="/auth" />;
};

export default PrivateRoute;