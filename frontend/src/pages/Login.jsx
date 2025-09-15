import React, { useState, useEffect } from 'react';
import axiosClient, { setAuth, clearAuth } from '../api/axiosClient';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Card,
  Form,
  Button,
  Alert,
  Spinner,
  InputGroup
} from 'react-bootstrap';
import { FaUser, FaLock } from 'react-icons/fa';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (userRole === 'ADMIN' || userRole === 'TRAINER') {
      navigate('/trainer');
    } else if (userRole === 'CLIENT' || userRole === 'CLIENTE') {
      navigate('/client');
    }
  }, [userRole, navigate]);

  const handleLogin = async () => {
    setError('');
    if (!username || !password) {
      setError('Inserisci username e password');
      return;
    }

    setLoading(true);
    setAuth(username, password);

    try {
      const res = await axiosClient.get('/user/me');
      const user = res.data;
      const rawRole = user.role ? user.role.trim() : '';
      const roleUpper = rawRole.toUpperCase();

      localStorage.setItem('userRole', roleUpper);
      setUserRole(roleUpper);
      setLoading(false);
    } catch (err) {
      setLoading(false);
      clearAuth();
      localStorage.removeItem('userRole');

      if (err.response && (err.response.status === 401 || err.response.status === 403)) {
        setError('Credenziali non valide o accesso negato.');
      } else if (err.response) {
        setError(`Errore: ${err.response.status} - ${err.response.statusText}`);
      } else {
        setError('Impossibile contattare il server.');
      }
    }
  };

  return (
    <Container
      fluid
      className="d-flex justify-content-center align-items-center"
      style={{ height: '100vh', width: '100vw', background: 'linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)' }}
    >
      <Card style={{ width: '100%', maxWidth: '400px', borderRadius: '15px', padding: '30px', boxShadow: '0 0 15px rgba(0,0,0,0.3)', backgroundColor: 'rgba(255,255,255,0.9)', margin: '0 auto' }}>
        <h2 className="text-center mb-4" style={{ fontWeight: '700', color: '#333' }}>
          Accedi al Gestionale
        </h2>

        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={(e) => { e.preventDefault(); if (!loading) handleLogin(); }}>
          <Form.Group controlId="username" className="mb-3">
            <Form.Label>Username</Form.Label>
            <InputGroup>
              <InputGroup.Text className="bg-primary text-white border-0 rounded-start">
                <FaUser />
              </InputGroup.Text>
              <Form.Control
                type="text"
                placeholder="Inserisci username"
                value={username}
                onChange={e => setUsername(e.target.value)}
                disabled={loading}
                autoComplete="username"
                className="rounded-end"
                style={{ borderLeft: 'none' }}
              />
            </InputGroup>
          </Form.Group>

          <Form.Group controlId="password" className="mb-4">
            <Form.Label>Password</Form.Label>
            <InputGroup>
              <InputGroup.Text className="bg-primary text-white border-0 rounded-start">
                <FaLock />
              </InputGroup.Text>
              <Form.Control
                type="password"
                placeholder="Inserisci password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                disabled={loading}
                autoComplete="current-password"
                className="rounded-end"
                style={{ borderLeft: 'none' }}
              />
            </InputGroup>
          </Form.Group>

          <Button
            variant="primary"
            className="w-100 fw-bold"
            type="submit"
            disabled={loading}
            size="lg"
            style={{ borderRadius: '12px', letterSpacing: '1px' }}
          >
            {loading ? (
              <>
                <Spinner animation="border" size="sm" className="me-2" />
                Caricamento...
              </>
            ) : (
              'Login'
            )}
          </Button>
        </Form>

        {/* Bottone per andare al signup */}
        <div className="text-center mt-3">
          <Button
            variant="link"
            onClick={() => navigate('/signup')}
            style={{ textDecoration: 'underline', color: '#2575fc' }}
          >
            Non hai un account? Registrati qui
          </Button>
        </div>
      </Card>
    </Container>
  );
};

export default Login;
