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
    InputAdornment,
} from '@mui/material';
import LockIcon from '@mui/icons-material/Lock';
import PersonIcon from '@mui/icons-material/Person';
import { login, clearError } from '../../redux/authSlice';

const LoginPage = () => {
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error, isAuthenticated } = useSelector((state) => state.auth);

    useEffect(() => {
        if (isAuthenticated) {
            toast.success(' Login successful!');
            navigate('/products');
        }
    }, [isAuthenticated, navigate]);

    useEffect(() => {
        if (error) {
            toast.error(`❌ ${error}`);
            dispatch(clearError());
        }
    }, [error, dispatch]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCredentials((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!credentials.username || !credentials.password) {
            toast.warning('⚠️ Please fill in all fields');
            return;
        }
        await dispatch(login(credentials));
    };

    return (
        <Container maxWidth="lg">
            <Box
                sx={{
                    minHeight: '100vh',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'linear-gradient(135deg, #283593 0%, #512da8 45%, #7e57c2 100%)',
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
                                background: 'linear-gradient(180deg, rgba(25, 118, 210, 0.95), rgba(30, 136, 229, 0.9))',
                                color: '#fff',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                            }}
                        >
                            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
                                Welcome Back!
                            </Typography>
                            <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.9)', mb: 4, lineHeight: 1.7 }}>
                                Login to your account to manage products, track inventory, and keep your catalog up to date.
                            </Typography>
                            <Box sx={{ display: 'grid', gap: 1.5 }}>
                                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                                    • Fast product management
                                </Typography>
                                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                                    • Smooth editing and listing
                                </Typography>
                                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                                    • Modern dashboard experience
                                </Typography>
                            </Box>
                        </Box>

                        <Box sx={{ flex: 1, p: { xs: 4, md: 5 }, backgroundColor: '#fff' }}>
                            <Box sx={{ textAlign: 'center', mb: 3 }}>
                                <LockIcon sx={{ fontSize: 42, color: '#1976d2', mb: 1 }} />
                                <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                                    Sign in to Rayvat
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Enter your credentials to continue.
                                </Typography>
                            </Box>

                            {error && (
                                <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
                                    {error}
                                </Alert>
                            )}

                            <form onSubmit={handleSubmit}>
                                <TextField
                                    fullWidth
                                    label="Username"
                                    name="username"
                                    value={credentials.username}
                                    onChange={handleInputChange}
                                    margin="normal"
                                    required
                                    placeholder="emilys"
                                    variant="outlined"
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <PersonIcon sx={{ color: '#1976d2' }} />
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                                <TextField
                                    fullWidth
                                    label="Password"
                                    name="password"
                                    type="password"
                                    value={credentials.password}
                                    onChange={handleInputChange}
                                    margin="normal"
                                    required
                                    placeholder="emilyspass"
                                    variant="outlined"
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <LockIcon sx={{ color: '#1976d2' }} />
                                            </InputAdornment>
                                        ),
                                    }}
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
                                    {loading ? <CircularProgress size={24} /> : '🔓 Login'}
                                </Button>
                            </form>

                            <Typography align="center" sx={{ mt: 3, color: 'text.secondary' }}>
                                Don&apos;t have an account?{' '}
                                <Link
                                    to="/register"
                                    style={{ color: '#1976d2', fontWeight: 700, textDecoration: 'none' }}
                                >
                                    Register here
                                </Link>
                            </Typography>
                        </Box>
                    </Box>
                </Card>
            </Box>
        </Container>
    );
};

export default LoginPage;