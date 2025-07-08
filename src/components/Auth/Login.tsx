import React, { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { 
    Box, 
    Card, 
    CardContent, 
    TextField, 
    Button, 
    Typography, 
    Alert, 
    InputAdornment,
    IconButton,
    Link,
    Divider,
    Paper
} from '@mui/material';
import { login } from '../../services/authService';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { motion } from 'framer-motion';
import { UserType } from '../../types/Auth';

const Login: React.FC = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    // Add this function to determine user type after login
    const handleLoginSuccess = (userType: UserType) => {
        // Redirect based on user type
        if (userType === UserType.ARTISAN) {
            navigate('/artisan-dashboard');
        } else {
            navigate('/');
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await login({ email, password });
            // Store user type in localStorage for future use
            localStorage.setItem('userType', response.user.userType);
            handleLoginSuccess(response.user.userType);
        } catch (err) {
            setError('Invalid email or password');
        }
    };

    const handleClickShowPassword = () => {
        setShowPassword(!showPassword);
    };

    return (
        <Box 
            sx={{ 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center', 
                minHeight: '80vh',
                background: 'linear-gradient(135deg, rgba(93, 64, 55, 0.05) 0%, rgba(215, 204, 200, 0.1) 100%)',
                borderRadius: 4,
                p: 3
            }}
            component={motion.div}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <Paper 
                elevation={3} 
                sx={{ 
                    maxWidth: 450, 
                    width: '100%',
                    borderRadius: 3,
                    overflow: 'hidden'
                }}
            >
                <Box 
                    sx={{ 
                        bgcolor: 'primary.main', 
                        color: 'white', 
                        p: 3, 
                        textAlign: 'center' 
                    }}
                >
                    <Typography variant="h5" fontWeight="bold">
                        Bienvenue sur Artisano
                    </Typography>
                    <Typography variant="body2">
                        Connectez-vous pour accéder à votre compte
                    </Typography>
                </Box>
                <CardContent sx={{ p: 4 }}>
                    {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
                    <form onSubmit={handleSubmit}>
                        <TextField
                            fullWidth
                            label="Email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            margin="normal"
                            required
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <EmailIcon color="primary" />
                                    </InputAdornment>
                                ),
                            }}
                        />
                        <TextField
                            fullWidth
                            label="Mot de passe"
                            type={showPassword ? 'text' : 'password'}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            margin="normal"
                            required
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <LockIcon color="primary" />
                                    </InputAdornment>
                                ),
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            aria-label="toggle password visibility"
                                            onClick={handleClickShowPassword}
                                            edge="end"
                                        >
                                            {showPassword ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }}
                        />
                        <Button
                            type="submit"
                            variant="contained"
                            fullWidth
                            size="large"
                            sx={{ mt: 3, mb: 2, py: 1.2 }}
                        >
                            Se connecter
                        </Button>
                    </form>
                    <Divider sx={{ my: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                            OU
                        </Typography>
                    </Divider>
                    <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                            Vous n'avez pas de compte ?
                        </Typography>
                        <Button
                            component={RouterLink}
                            to="/register"
                            variant="outlined"
                            fullWidth
                        >
                            Créer un compte
                        </Button>
                    </Box>
                </CardContent>
            </Paper>
        </Box>
    );
};

export default Login;