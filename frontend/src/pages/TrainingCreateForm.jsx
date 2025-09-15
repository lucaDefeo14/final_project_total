import React, { useState } from 'react';
import axiosClient from '../api/axiosClient'; // importa il client axios modificato
import { Container, Card, Form, Button, Alert, InputGroup, Row, Col } from 'react-bootstrap';
import { FaHashtag, FaHeading, FaUser, FaUserTie, FaCalendarAlt, FaAlignLeft } from 'react-icons/fa';

const TrainingCreateForm = () => {
  const [formData, setFormData] = useState({
    id: '',
    title: '',
    clientName: '',
    ptName: '',
    startDate: '',
    endDate: '',
    description: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Qui NON serve più settare manualmente l'Authorization, è già gestito da axiosClient
      const response = await axiosClient.post('/training/addTraining', formData);

      setSuccess('Allenamento creato con successo!');
      setFormData({
        id: '',
        title: '',
        clientName: '',
        ptName: '',
        startDate: '',
        endDate: '',
        description: '',
      });
    } catch (error) {
      setError('Errore durante la creazione allenamento.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container
      fluid
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)' }}
    >
      <Card
        style={{
          width: '100%',
          maxWidth: '600px',
          borderRadius: '15px',
          padding: '30px',
          boxShadow: '0 0 15px rgba(0,0,0,0.3)',
          backgroundColor: 'rgba(255,255,255,0.95)',
          margin: '0 auto'
        }}
      >
        <h2 className="text-center mb-4" style={{ fontWeight: '700', color: '#333' }}>
          Crea Nuovo Allenamento
        </h2>

        {error && <Alert variant="danger">{error}</Alert>}
        {success && <Alert variant="success">{success}</Alert>}

        <Form onSubmit={handleSubmit}>

          <Row>
            <Col md={6}>
              <Form.Group controlId="id" className="mb-3">
                <Form.Label>ID</Form.Label>
                <InputGroup>
                  <InputGroup.Text className="bg-primary text-white border-0 rounded-start">
                    <FaHashtag />
                  </InputGroup.Text>
                  <Form.Control
                    type="text"
                    placeholder="ID"
                    name="id"
                    value={formData.id}
                    onChange={handleChange}
                    disabled={loading}
                    required
                    className="rounded-end"
                    style={{ borderLeft: 'none' }}
                  />
                </InputGroup>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group controlId="title" className="mb-3">
                <Form.Label>Titolo</Form.Label>
                <InputGroup>
                  <InputGroup.Text className="bg-primary text-white border-0 rounded-start">
                    <FaHeading />
                  </InputGroup.Text>
                  <Form.Control
                    type="text"
                    placeholder="Titolo"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    disabled={loading}
                    required
                    className="rounded-end"
                    style={{ borderLeft: 'none' }}
                  />
                </InputGroup>
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group controlId="clientName" className="mb-3">
                <Form.Label>Nome Cliente</Form.Label>
                <InputGroup>
                  <InputGroup.Text className="bg-primary text-white border-0 rounded-start">
                    <FaUser />
                  </InputGroup.Text>
                  <Form.Control
                    type="text"
                    placeholder="Nome Cliente"
                    name="clientName"
                    value={formData.clientName}
                    onChange={handleChange}
                    disabled={loading}
                    required
                    className="rounded-end"
                    style={{ borderLeft: 'none' }}
                  />
                </InputGroup>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group controlId="ptName" className="mb-3">
                <Form.Label>Nome Personal Trainer</Form.Label>
                <InputGroup>
                  <InputGroup.Text className="bg-primary text-white border-0 rounded-start">
                    <FaUserTie />
                  </InputGroup.Text>
                  <Form.Control
                    type="text"
                    placeholder="Nome PT"
                    name="ptName"
                    value={formData.ptName}
                    onChange={handleChange}
                    disabled={loading}
                    required
                    className="rounded-end"
                    style={{ borderLeft: 'none' }}
                  />
                </InputGroup>
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group controlId="startDate" className="mb-3">
                <Form.Label>Data Inizio</Form.Label>
                <InputGroup>
                  <InputGroup.Text className="bg-primary text-white border-0 rounded-start">
                    <FaCalendarAlt />
                  </InputGroup.Text>
                  <Form.Control
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    disabled={loading}
                    required
                    className="rounded-end"
                    style={{ borderLeft: 'none' }}
                  />
                </InputGroup>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group controlId="endDate" className="mb-3">
                <Form.Label>Data Fine</Form.Label>
                <InputGroup>
                  <InputGroup.Text className="bg-primary text-white border-0 rounded-start">
                    <FaCalendarAlt />
                  </InputGroup.Text>
                  <Form.Control
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                    disabled={loading}
                    required
                    className="rounded-end"
                    style={{ borderLeft: 'none' }}
                  />
                </InputGroup>
              </Form.Group>
            </Col>
          </Row>

          <Form.Group controlId="description" className="mb-4">
            <Form.Label>Descrizione</Form.Label>
            <InputGroup>
              <InputGroup.Text className="bg-primary text-white border-0 rounded-start">
                <FaAlignLeft />
              </InputGroup.Text>
              <Form.Control
                as="textarea"
                rows={5}
                placeholder="Descrizione"
                name="description"
                value={formData.description}
                onChange={handleChange}
                disabled={loading}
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
            {loading ? 'Caricamento...' : 'Crea Allenamento'}
          </Button>
        </Form>
      </Card>
    </Container>
  );
};

export default TrainingCreateForm;
