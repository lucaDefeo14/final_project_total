import React from 'react';
import { Navigate } from 'react-router-dom';

const getUserRole = () => {
  const role = localStorage.getItem('userRole');
  return role ? role.toUpperCase() : null;
};

const PrivateRoute = ({ rolesAllowed = [], children }) => {
  const role = getUserRole();

  if (!role || !rolesAllowed.map(r => r.toUpperCase()).includes(role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PrivateRoute;
