import React, { useEffect, useState, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';

import Login from './pages/Login';
import Signup from './pages/Signup';  // <-- Import aggiunto per Signup
import AdminDashboard from './pages/AdminDashboard';
import ClientDashboard from './pages/ClientDashboard';
import UserList from './pages/UserList';
import PrivateRoute from './components/PrivateRoute';
import { loadAuthFromStorage } from './api/axiosClient';
import UserUpdateForm from './pages/UserUpdateForm';
import TrainingCreateForm from './pages/TrainingCreateForm';

// Creo un context per gestire il ruolo utente in tutta l'app
const UserRoleContext = createContext(null);

export const useUserRole = () => useContext(UserRoleContext);

// Componente wrapper per login: se sei già loggato ti reindirizza alla dashboard corretta
const RequireNoAuth = ({ children }) => {
  const role = useUserRole();
  const location = useLocation();

  if (role === 'CLIENT' || role === 'CLIENTE') {
    return <Navigate to="/client" replace state={{ from: location }} />;
  }
  if (role === 'ADMIN' || role === 'TRAINER') {
    return <Navigate to="/trainer" replace state={{ from: location }} />;
  }

  return children;
};

// Componenti per le rotte annidate del client
const ClientTrainings = () => (
  <div style={{ textAlign: 'center' }}>
    <h2 style={{ marginBottom: '1rem', color: '#fff' }}>Gestione Allenamenti</h2>
    <p style={{ fontSize: '1.1rem', opacity: 0.9 }}>
      Qui vedrai i tuoi allenamenti programmati e potrai consultare la tua scheda.
    </p>
  </div>
);

const ClientPayments = () => (
  <div style={{ textAlign: 'center' }}>
    <h2 style={{ marginBottom: '1rem', color: '#fff' }}>Gestione Pagamenti</h2>
    <p style={{ fontSize: '1.1rem', opacity: 0.9 }}>
      Qui potrai visualizzare lo storico dei tuoi pagamenti e le scadenze.
    </p>
  </div>
);

function App() {
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    loadAuthFromStorage(); // Carica token auth nel client axios
    // Recupera il ruolo da localStorage e salva nello stato
    const storedRole = localStorage.getItem('userRole');
    if (storedRole) {
      setUserRole(storedRole.trim().toUpperCase());
    }
  }, []);

  return (
    <UserRoleContext.Provider value={userRole}>
      <Router>
        <Routes>
          {/* Login: se già loggato redirige alla dashboard */}
          <Route
            path="/"
            element={
              <RequireNoAuth>
                <Login />
              </RequireNoAuth>
            }
          />

          {/* Signup: pagina libera, senza redirect */}
          <Route path="/signup" element={<Signup />} />

          {/* Dashboard CLIENT protetta con rotte annidate */}
          <Route
            path="/client"
            element={
              <PrivateRoute rolesAllowed={['CLIENT', 'CLIENTE']}>
                <ClientDashboard />
              </PrivateRoute>
            }
          >
            <Route path="trainings" element={<ClientTrainings />} />
            <Route path="payments" element={<ClientPayments />} />
            <Route index element={<Navigate to="trainings" replace />} />
          </Route>

          {/* Dashboard TRAINER/ADMIN protetta con rotte annidate */}
          <Route
            path="/trainer"
            element={
              <PrivateRoute rolesAllowed={['ADMIN', 'TRAINER']}>
                <AdminDashboard />
              </PrivateRoute>
            }
          >
            {/* Rotta annidata per creare la scheda allenamento */}
            <Route path="trainings/create" element={<TrainingCreateForm />} />
            {/* Eventuali altre sottorotte di /trainer qui */}

            {/* Se vuoi un componente di default su /trainer puoi aggiungere: */}
            {/* <Route index element={<SomeDefaultComponent />} /> */}
          </Route>

          {/* Rotta lista utenti (solo ADMIN/TRAINER) */}
          <Route
            path="/users"
            element={
              <PrivateRoute rolesAllowed={['ADMIN', 'TRAINER']}>
                <UserList />
              </PrivateRoute>
            }
          />

          {/* Rotta update utente (solo ADMIN/TRAINER) */}
          <Route
            path="/users/update/:id"
            element={
              <PrivateRoute rolesAllowed={['ADMIN', 'TRAINER']}>
                <UserUpdateForm />
              </PrivateRoute>
            }
          />

          {/* 404 -> redirect login */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </UserRoleContext.Provider>
  );
}

export default App;
