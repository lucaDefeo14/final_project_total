import React from 'react';
import { Nav, Container, Row, Col, Card } from 'react-bootstrap';
import { Link, useLocation, Outlet, useNavigate } from 'react-router-dom';
import { FaDumbbell, FaCreditCard, FaSignOutAlt } from 'react-icons/fa';
import { clearAuth } from '../api/axiosClient';

const palette = {
  primary: '#2575fc',
  primaryLight: '#d3e3ff',
  textDark: '#333',
  textLight: '#fff',
  background: '#f8faff',
};

const links = [
  { to: 'trainings', label: 'Gestione Allenamenti', icon: <FaDumbbell /> },
  { to: 'payments', label: 'Gestione Pagamenti', icon: <FaCreditCard /> },
];

const ClientDashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Funzione di logout
  const handleLogout = () => {
    localStorage.removeItem('userRole');
    clearAuth(); // Pulisce l'auth da axiosClient
    navigate('/', { replace: true });
  };

  return (
    <Container fluid style={{ minHeight: '100vh', backgroundColor: palette.primaryLight }}>
      <Row>
        {/* Sidebar */}
        <Col
          xs={12}
          md={3}
          lg={2}
          style={{
            backgroundColor: palette.background,
            borderRight: `3px solid ${palette.primary}`,
            minHeight: '100vh',
            paddingTop: '2rem',
          }}
        >
          <h3 style={{ color: palette.primary, marginBottom: '2rem', userSelect: 'none', fontWeight: '700' }}>
            Dashboard Client
          </h3>
          
          <Nav className="flex-column">
            {/* Link di navigazione */}
            {links.map(({ to, label, icon }) => {
              const isActive = location.pathname.endsWith(to);
              return (
                <Nav.Link
                  as={Link}
                  to={to}
                  key={to}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    color: isActive ? palette.primary : palette.textDark,
                    fontWeight: isActive ? '700' : '500',
                    fontSize: '1.1rem',
                    padding: '0.6rem 1rem',
                    borderRadius: '8px',
                    backgroundColor: isActive ? palette.primaryLight : 'transparent',
                    marginBottom: '0.8rem',
                    userSelect: 'none',
                    textDecoration: 'none',
                    cursor: 'pointer',
                    transition: 'background-color 0.3s ease, color 0.3s ease',
                  }}
                  onMouseEnter={e => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = '#c6d7ff';
                      e.currentTarget.style.color = palette.primary;
                    }
                  }}
                  onMouseLeave={e => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = palette.textDark;
                    }
                  }}
                >
                  <span style={{ fontSize: '1.3rem' }}>{icon}</span>
                  {label}
                </Nav.Link>
              );
            })}

            {/* Pulsante Logout */}
            <Nav.Link
              onClick={handleLogout}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                color: '#dc3545',
                fontWeight: '600',
                fontSize: '1.1rem',
                padding: '0.6rem 1rem',
                borderRadius: '8px',
                backgroundColor: 'transparent',
                marginTop: '2rem',
                marginBottom: '0.8rem',
                userSelect: 'none',
                textDecoration: 'none',
                cursor: 'pointer',
                border: '2px solid #dc3545',
                transition: 'background-color 0.3s ease, color 0.3s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.backgroundColor = '#dc3545';
                e.currentTarget.style.color = '#fff';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#dc3545';
              }}
            >
              <span style={{ fontSize: '1.3rem' }}>
                <FaSignOutAlt />
              </span>
              Logout
            </Nav.Link>
          </Nav>
        </Col>

        {/* Content */}
        <Col
          xs={12}
          md={9}
          lg={10}
          style={{
            padding: '2rem 3rem',
            backgroundColor: palette.primary,
            color: palette.textLight,
            minHeight: '100vh',
            userSelect: 'none',
          }}
        >
          <Card
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              border: 'none',
              borderRadius: '15px',
              padding: '2rem',
              height: '100%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              fontSize: '1.4rem',
              fontWeight: '600',
              textShadow: '1px 1px 4px rgba(0,0,0,0.4)',
            }}
          >
            {/* Usa <Outlet /> per le rotte annidate */}
            <Outlet />
            {/* Se non c'è nessuna rotta annidata attiva, mostra messaggio */}
            {!location.pathname.includes('trainings') && !location.pathname.includes('payments') && (
              <p>Seleziona una voce dalla sidebar per gestire il tuo gestionale.</p>
            )}
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ClientDashboard;