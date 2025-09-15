// src/components/PrivateRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ rolesAllowed = [], children }) => {
  const storedRole = localStorage.getItem('userRole');
  // per sicurezza, non assumere che sia definito
  const role = storedRole ? storedRole.trim().toUpperCase() : null;

  console.log('PrivateRoute: ruolo stored =', storedRole, '-> roleUpper =', role);

  if (!role) {
    // nessun ruolo, non autenticato
    return <Navigate to="/" replace />;
  }

  // Controllo se il ruolo è in rolesAllowed
  // rolesAllowed dovrebbe essere array di stringhe uppercase, es ['CLIENT']
  if (rolesAllowed.map(r => r.toUpperCase()).includes(role)) {
    return children;
  } else {
    // ruolo non autorizzato
    return <Navigate to="/" replace />;
  }
};

export default PrivateRoute;
