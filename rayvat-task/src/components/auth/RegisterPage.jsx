import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
    Container,
    Box,
    TextField,
    Button,
    Typography,
    Alert,
    Card,
    CircularProgress,
} from '@mui/material';
import { register, clearError } from '../../redux/authSlice';

const RegisterPage = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        username: '',
        email: '',
        password: '',
    });

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error, isAuthenticated } = useSelector((state) => state.auth);

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/products');
        }
    }, [isAuthenticated, navigate]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await dispatch(register(formData));
        if (result.type.endsWith('/fulfilled')) {
            toast.success('✅ Registration successful! ');
            navigate('/login');
        }
    };

    return (
        <Container maxWidth="lg">
            <Box
                sx={{
                    minHeight: '100vh',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'linear-gradient(135deg, #1e3a8a 0%, #0f172a 45%, #334155 100%)',
                    p: 3,
                }}
            >
                <Card
                    sx={{
                        width: '100%',
                        maxWidth: 980,
                        borderRadius: 4,
                        overflow: 'hidden',
                        boxShadow: '0 32px 80px rgba(15, 23, 42, 0.25)',
                    }}
                >
                    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' } }}>
                        <Box
                            sx={{
                                flex: 1,
                                p: 5,
                                background: 'linear-gradient(180deg, rgba(25, 118, 210, 0.9), rgba(49, 83, 172, 0.95))',
                                color: '#fff',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                            }}
                        >
                            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
                                Create your account
                            </Typography>
                            <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.9)', mb: 4, lineHeight: 1.7 }}>
                                Start managing products with a beautiful dashboard, easy CRUD controls, and instant feedback.
                            </Typography>
                            <Box sx={{ display: 'grid', gap: 1.5 }}>
                                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                                    • Secure login flow
                                </Typography>
                                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                                    • Responsive page design
                                </Typography>
                            </Box>
                        </Box>

                        <Box sx={{ flex: 1, p: { xs: 4, md: 5 }, backgroundColor: '#fff' }}>
                            <Box sx={{ textAlign: 'center', mb: 3 }}>
                                <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                                    Register with Rayvat
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Fill in your details to create an account.
                                </Typography>
                            </Box>

                            {error && (
                                <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
                                    {error}
                                </Alert>
                            )}

                            <form onSubmit={handleSubmit}>
                                <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
                                    <TextField
                                        fullWidth
                                        label="First Name"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleInputChange}
                                        required
                                    />
                                    <TextField
                                        fullWidth
                                        label="Last Name"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </Box>
                                <TextField
                                    fullWidth
                                    label="Username"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleInputChange}
                                    margin="normal"
                                    required
                                />
                                <TextField
                                    fullWidth
                                    label="Email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    margin="normal"
                                    required
                                />
                                <TextField
                                    fullWidth
                                    label="Password"
                                    name="password"
                                    type="password"
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    margin="normal"
                                    required
                                />
                                <Button
                                    type="submit"
                                    fullWidth
                                    variant="contained"
                                    sx={{
                                        mt: 3,
                                        py: 1.6,
                                        background: 'linear-gradient(45deg, #1976d2 30%, #1565c0 90%)',
                                        fontSize: '16px',
                                        fontWeight: '700',
                                    }}
                                    disabled={loading}
                                >
                                    {loading ? <CircularProgress size={24} /> : 'Create Account'}
                                </Button>
                            </form>

                            <Typography align="center" sx={{ mt: 3, color: 'text.secondary' }}>
                                Already have an account?{' '}
                                <Link
                                    to="/login"
                                    style={{ color: '#1976d2', fontWeight: 700, textDecoration: 'none' }}
                                >
                                    Login here
                                </Link>
                            </Typography>
                        </Box>
                    </Box>
                </Card>
            </Box>
        </Container>
    );
};

export default RegisterPage;
