import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

const palette = {
    primary: '#2575fc',
    primaryDark: '#1a54d6',
    text: '#333',
    background: '#f5f7fa',
    inputBg: '#fff',
    inputBorder: '#ccc',
    shadow: 'rgba(37, 117, 252, 0.3)',
};

const UserUpdateForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [user, setUser] = useState({
        firstName: '',
        lastName: '',
        email: '',
        role: '',
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);

    // Validazione email
    const isValidEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    // Caricamento utente con useCallback
    const loadUser = useCallback(async () => {
        if (!id) {
            setError('ID utente non valido');
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            setError('');
            console.log('Caricamento utente con ID:', id);
            
            const response = await axiosClient.get(`/user/readUserById/${id}`);
            
            setUser({
                firstName: response.data.firstName || '',
                lastName: response.data.lastName || '',
                email: response.data.email || '',
                role: response.data.role || '',
            });
        } catch (err) {
            console.error('Errore nel caricamento utente:', err);
            setError('Errore nel caricamento: ' + (err.response?.data?.message || err.message));
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        loadUser();
    }, [loadUser]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUser(prev => ({
            ...prev,
            [name]: value,
        }));
        
        // Pulisci l'errore quando l'utente inizia a digitare
        if (error) setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Validazione lato client
        if (!user.firstName.trim()) {
            setError('Il nome è obbligatorio');
            return;
        }
        
        if (!user.lastName.trim()) {
            setError('Il cognome è obbligatorio');
            return;
        }
        
        if (!user.email.trim()) {
            setError('L\'email è obbligatoria');
            return;
        }
        
        if (!isValidEmail(user.email)) {
            setError('Inserisci un indirizzo email valido');
            return;
        }
        
        if (!user.role) {
            setError('Seleziona un ruolo');
            return;
        }

        try {
            setSaving(true);
            setError('');

            const updatePayload = {
                firstName: user.firstName.trim(),
                lastName: user.lastName.trim(),
                email: user.email.trim(),
                role: user.role,
            };

            console.log('Invio dati di aggiornamento:', updatePayload);
            await axiosClient.put(`/user/update/${id}`, updatePayload);
            
            // Successo - naviga alla lista utenti
            navigate('/users', { 
                state: { message: 'Utente aggiornato con successo!' } 
            });
        } catch (err) {
            console.error('Errore nell\'aggiornamento:', err);
            setError('Errore durante l\'aggiornamento: ' + (err.response?.data?.message || err.message));
        } finally {
            setSaving(false);
        }
    };

    const handleCancel = () => {
        if (saving) return; // Previeni navigazione durante il salvataggio
        navigate('/users'); // Corretto: va alla lista utenti
    };

    // Loading spinner personalizzato
    if (loading) {
        return (
            <div style={{
                height: '100vh',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: palette.background,
            }}>
                <div style={{
                    width: '40px',
                    height: '40px',
                    border: '4px solid #f3f3f3',
                    borderTop: '4px solid #2575fc',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite',
                }}>
                </div>
                <style>{`
                    @keyframes spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                    }
                `}</style>
            </div>
        );
    }

    return (
        <div
            style={{
                minHeight: '100vh',
                width: '100vw',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: '#2575fc',
                boxSizing: 'border-box',
                padding: '1rem',
                margin: 0,
            }}
        >
            <div
                style={{
                    backgroundColor: 'white',
                    padding: '2rem',
                    borderRadius: '16px',
                    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2)',
                    width: '100%',
                    maxWidth: '420px',
                    maxHeight: '95vh',
                    overflowY: 'auto',
                    fontFamily: "'Inter', 'Segoe UI', sans-serif",
                    color: '#1a1a1a',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                }}
            >
                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <h1
                        style={{
                            margin: 0,
                            color: '#2575fc',
                            fontWeight: '700',
                            fontSize: '1.75rem',
                            letterSpacing: '-0.5px',
                        }}
                    >
                        Aggiorna Utente
                    </h1>
                    <p style={{ 
                        margin: '0.5rem 0 0 0', 
                        color: '#6b7280', 
                        fontSize: '0.9rem' 
                    }}>
                        Modifica i dettagli dell'utente selezionato
                    </p>
                </div>

                {/* Alert errore */}
                {error && (
                    <div
                        style={{
                            backgroundColor: '#fef2f2',
                            color: '#dc2626',
                            padding: '1rem',
                            borderRadius: '12px',
                            fontSize: '0.9rem',
                            border: '1px solid #fecaca',
                            marginBottom: '1.5rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                        }}
                        role="alert"
                    >
                        <span style={{ fontSize: '1.1rem' }}>⚠️</span>
                        {error}
                    </div>
                )}

                {/* Form Container */}
                <div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {/* Nome */}
                        <div>
                            <label 
                                htmlFor="firstName" 
                                style={{ 
                                    fontWeight: '600', 
                                    fontSize: '0.9rem',
                                    display: 'block',
                                    marginBottom: '0.5rem',
                                    color: '#374151'
                                }}
                            >
                                Nome <span style={{ color: '#ef4444' }}>*</span>
                            </label>
                            <input
                                id="firstName"
                                type="text"
                                name="firstName"
                                value={user.firstName}
                                onChange={handleChange}
                                required
                                disabled={saving}
                                maxLength={50}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem',
                                    fontSize: '1rem',
                                    borderRadius: '12px',
                                    border: '2px solid #e5e7eb',
                                    outline: 'none',
                                    transition: 'all 0.3s ease',
                                    backgroundColor: saving ? '#f9fafb' : 'white',
                                    color: '#1f2937',
                                    opacity: saving ? 0.7 : 1,
                                    boxSizing: 'border-box',
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#2575fc';
                                    e.target.style.boxShadow = '0 0 0 4px rgba(37, 117, 252, 0.1)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#e5e7eb';
                                    e.target.style.boxShadow = 'none';
                                }}
                                autoComplete="given-name"
                                placeholder="Inserisci il nome"
                            />
                        </div>

                        {/* Cognome */}
                        <div>
                            <label 
                                htmlFor="lastName" 
                                style={{ 
                                    fontWeight: '600', 
                                    fontSize: '0.9rem',
                                    display: 'block',
                                    marginBottom: '0.5rem',
                                    color: '#374151'
                                }}
                            >
                                Cognome <span style={{ color: '#ef4444' }}>*</span>
                            </label>
                            <input
                                id="lastName"
                                type="text"
                                name="lastName"
                                value={user.lastName}
                                onChange={handleChange}
                                required
                                disabled={saving}
                                maxLength={50}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem',
                                    fontSize: '1rem',
                                    borderRadius: '12px',
                                    border: '2px solid #e5e7eb',
                                    outline: 'none',
                                    transition: 'all 0.3s ease',
                                    backgroundColor: saving ? '#f9fafb' : 'white',
                                    color: '#1f2937',
                                    opacity: saving ? 0.7 : 1,
                                    boxSizing: 'border-box',
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#2575fc';
                                    e.target.style.boxShadow = '0 0 0 4px rgba(37, 117, 252, 0.1)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#e5e7eb';
                                    e.target.style.boxShadow = 'none';
                                }}
                                autoComplete="family-name"
                                placeholder="Inserisci il cognome"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label 
                                htmlFor="email" 
                                style={{ 
                                    fontWeight: '600', 
                                    fontSize: '0.9rem',
                                    display: 'block',
                                    marginBottom: '0.5rem',
                                    color: '#374151'
                                }}
                            >
                                Email <span style={{ color: '#ef4444' }}>*</span>
                            </label>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={user.email}
                                onChange={handleChange}
                                required
                                disabled={saving}
                                maxLength={100}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem',
                                    fontSize: '1rem',
                                    borderRadius: '12px',
                                    border: '2px solid #e5e7eb',
                                    outline: 'none',
                                    transition: 'all 0.3s ease',
                                    backgroundColor: saving ? '#f9fafb' : 'white',
                                    color: '#1f2937',
                                    opacity: saving ? 0.7 : 1,
                                    boxSizing: 'border-box',
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#2575fc';
                                    e.target.style.boxShadow = '0 0 0 4px rgba(37, 117, 252, 0.1)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#e5e7eb';
                                    e.target.style.boxShadow = 'none';
                                }}
                                autoComplete="email"
                                placeholder="nome@esempio.com"
                            />
                        </div>
                               
                        {/* Pulsanti */}
                        <div style={{ 
                            display: 'flex', 
                            gap: '1rem', 
                            marginTop: '1rem',
                            flexDirection: 'row'
                        }}>
                            <button
                                type="submit"
                                disabled={saving}
                                onClick={handleSubmit}
                                style={{
                                    flex: 1,
                                    padding: '1rem',
                                    fontSize: '1rem',
                                    fontWeight: '600',
                                    color: 'white',
                                    backgroundColor: saving ? '#9ca3af' : '#2575fc',
                                    border: 'none',
                                    borderRadius: '12px',
                                    cursor: saving ? 'not-allowed' : 'pointer',
                                    transition: 'all 0.3s ease',
                                    boxShadow: saving ? 'none' : '0 4px 12px rgba(37, 117, 252, 0.3)',
                                }}
                                onMouseEnter={(e) => {
                                    if (!saving) {
                                        e.currentTarget.style.backgroundColor = '#1d4ed8';
                                        e.currentTarget.style.boxShadow = '0 8px 24px rgba(37, 117, 252, 0.4)';
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (!saving) {
                                        e.currentTarget.style.backgroundColor = '#2575fc';
                                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(37, 117, 252, 0.3)';
                                    }
                                }}
                            >
                                {saving ? 'Salvataggio...' : 'Aggiorna Utente'}
                            </button>

                            <button
                                type="button"
                                disabled={saving}
                                onClick={handleCancel}
                                style={{
                                    flex: 1,
                                    padding: '1rem',
                                    fontSize: '1rem',
                                    fontWeight: '600',
                                    color: saving ? '#9ca3af' : '#374151',
                                    backgroundColor: 'transparent',
                                    border: `2px solid ${saving ? '#d1d5db' : '#d1d5db'}`,
                                    borderRadius: '12px',
                                    cursor: saving ? 'not-allowed' : 'pointer',
                                    transition: 'all 0.3s ease',
                                }}
                                onMouseEnter={(e) => {
                                    if (!saving) {
                                        e.currentTarget.style.backgroundColor = '#f3f4f6';
                                        e.currentTarget.style.borderColor = '#9ca3af';
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (!saving) {
                                        e.currentTarget.style.backgroundColor = 'transparent';
                                        e.currentTarget.style.borderColor = '#d1d5db';
                                    }
                                }}
                            >
                                Annulla
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserUpdateForm;