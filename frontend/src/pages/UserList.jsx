import React, { useEffect, useState } from 'react';
import axiosClient, { loadAuthFromStorage } from '../api/axiosClient';
import { Card, Row, Col, Spinner, Alert, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const palette = {
  primary: '#2575fc',
  text: '#333',
  background: '#ffffff',       // sfondo bianco
  cardBackground: '#e6f0ff',   // azzurro chiarissimo per card
  btnUpdate: '#6ca0ff',        // azzurro pastello bottone Aggiorna
  btnDelete: '#ff7f7f',        // rosso-rosa pastello bottone Elimina
  btnText: '#fff',
};

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const fetchUsers = () => {
    setLoading(true);
    setError('');
    axiosClient.get('/user/userList')
      .then(res => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError('Errore: ' + (err.response?.data?.message || err.message));
        setLoading(false);
      });
  };

  useEffect(() => {
    loadAuthFromStorage(); // Carica l'auth dal localStorage
    fetchUsers();
  }, []);

  const handleDelete = (id) => {
    if (window.confirm('Sei sicuro di voler eliminare questo utente?')) {
      setLoading(true);
      setError('');
      
      // DEBUG: Verifica che il token ci sia
      console.log('Auth header:', axiosClient.defaults.headers.common['Authorization']);
      console.log('Tentativo di eliminare utente con ID:', id);
      
      axiosClient.delete(`/user/delete/${id}`)
        .then(() => {
          console.log('Eliminazione riuscita per ID:', id);
          fetchUsers(); // aggiorna la lista
        })
        .catch(err => {
          // DEBUG: Log completo dell'errore
          console.error('Errore completo:', err);
          console.error('Response data:', err.response?.data);
          console.error('Response status:', err.response?.status);
          console.error('Request config:', err.config);
          
          setError('Errore durante la cancellazione: ' + (err.response?.data?.message || err.message));
          setLoading(false);
        });
    }
  };

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center" style={{ height: '60vh', backgroundColor: palette.background }}>
      <Spinner animation="border" variant="primary" />
    </div>
  );

  if (error) return (
    <Alert variant="danger" className="mt-4 text-center">
      {error}
    </Alert>
  );

  return (
    <div style={{ padding: '2rem', backgroundColor: palette.background, minHeight: '100vh' }}>
      <h2
        className="mb-4"
        style={{
          color: palette.primary,
          fontWeight: '700',
          textAlign: 'center',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          userSelect: 'none',
        }}
      >
        Lista Utenti
      </h2>

      <div className="d-flex justify-content-center mb-4">
        <button
          type="button"
          onClick={() => navigate('/dashboard')}
          style={{
            marginTop: '0.5rem',
            padding: '0.5rem',
            fontSize: '0.9rem',
            fontWeight: '600',
            color: palette.primary,
            backgroundColor: 'transparent',
            border: `2px solid ${palette.primary}`,
            borderRadius: '10px',
            cursor: 'pointer',
            transition: 'background-color 0.3s ease, color 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = palette.primary;
            e.currentTarget.style.color = 'white';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = palette.primary;
          }}
        >
          Torna alla Dashboard
        </button>
      </div>

      <Row xs={1} sm={2} md={3} lg={4} className="g-4">
        {users.map(user => (
          <Col key={user.id}>
            <Card
              style={{
                borderRadius: '15px',
                boxShadow: '0 4px 12px rgba(108, 160, 255, 0.3)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                cursor: 'default',
                backgroundColor: palette.cardBackground,
                color: palette.text,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
              className="h-100"
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(108, 160, 255, 0.5)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(108, 160, 255, 0.3)';
              }}
            >
              <Card.Body>
                <Card.Title
                  style={{ fontWeight: '700', fontSize: '1.3rem', marginBottom: '0.4rem', color: palette.primary }}
                >
                  {user.firstName} {user.lastName}
                </Card.Title>
                <Card.Subtitle className="mb-3" style={{ fontSize: '0.9rem', color: palette.primary }}>
                  <strong>Ruolo:</strong> {user.role}
                </Card.Subtitle>

                <Card.Text style={{ fontSize: '0.9rem', color: palette.text }}>
                  <strong>ID:</strong> {user.id}<br />
                  <strong>Email:</strong>{' '}
                  <a href={`mailto:${user.email}`} style={{ color: palette.primary, textDecoration: 'underline' }}>
                    {user.email}
                  </a>
                </Card.Text>
              </Card.Body>

              <div className="p-3 pt-0 d-flex gap-2">
                <Button
                  style={{
                    flex: 1,
                    backgroundColor: palette.btnUpdate,
                    borderColor: palette.btnUpdate,
                    color: palette.btnText,
                    fontWeight: '600',
                  }}
                  size="sm"
                  onClick={() => navigate(`/users/update/${user.id}`)}
                  onMouseEnter={e => {
                    e.currentTarget.style.backgroundColor = '#5590ff';
                    e.currentTarget.style.borderColor = '#5590ff';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.backgroundColor = palette.btnUpdate;
                    e.currentTarget.style.borderColor = palette.btnUpdate;
                  }}
                >
                  Aggiorna
                </Button>

                <Button
                  style={{
                    flex: 1,
                    backgroundColor: palette.btnDelete,
                    borderColor: palette.btnDelete,
                    color: palette.btnText,
                    fontWeight: '600',
                  }}
                  size="sm"
                  onClick={() => handleDelete(user.id)}
                  onMouseEnter={e => {
                    e.currentTarget.style.backgroundColor = '#ff5a5a';
                    e.currentTarget.style.borderColor = '#ff5a5a';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.backgroundColor = palette.btnDelete;
                    e.currentTarget.style.borderColor = palette.btnDelete;
                  }}
                >
                  Elimina
                </Button>
              </div>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default UserList;