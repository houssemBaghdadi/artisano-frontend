import React, { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { 
    Box, 
    Paper, 
    CardContent, 
    TextField, 
    Button, 
    Typography, 
    Alert, 
    InputAdornment,
    IconButton,
    Divider,
    Stepper,
    Step,
    StepLabel
} from '@mui/material';
import { register } from '../../services/authService';
import { UserType } from '../../types/Auth';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import PersonIcon from '@mui/icons-material/Person';
import StoreIcon from '@mui/icons-material/Store';
import DescriptionIcon from '@mui/icons-material/Description';
import CategoryIcon from '@mui/icons-material/Category';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { motion } from 'framer-motion';

const ArtisanRegister: React.FC = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [shopName, setShopName] = useState('');
    const [description, setDescription] = useState('');
    const [specialty, setSpecialty] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [activeStep, setActiveStep] = useState(0);

    const handleNext = () => {
        if (activeStep === 0) {
            if (!username || !email) {
                setError('Veuillez remplir tous les champs');
                return;
            }
            setError('');
            setActiveStep(1);
        } else if (activeStep === 1) {
            if (!password || !confirmPassword) {
                setError('Veuillez remplir tous les champs');
                return;
            }
            if (password !== confirmPassword) {
                setError('Les mots de passe ne correspondent pas');
                return;
            }
            setError('');
            setActiveStep(2);
        } else {
            handleSubmit();
        }
    };

    const handleBack = () => {
        setActiveStep(prevStep => prevStep - 1);
        setError('');
    };

    const handleSubmit = async () => {
        if (!shopName) {
            setError('Veuillez remplir le nom de votre boutique');
            return;
        }

        try {
            await register({ 
                username, 
                email, 
                password, 
                userType: UserType.ARTISAN,
                shopName,
                description,
                specialty
            });
            navigate('/login');
        } catch (err) {
            setError('L\'inscription a échoué. Veuillez réessayer.');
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
                        bgcolor: 'secondary.main', 
                        color: 'white', 
                        p: 3, 
                        textAlign: 'center' 
                    }}
                >
                    <Typography variant="h5" fontWeight="bold">
                        Créer un compte Artisan
                    </Typography>
                    <Typography variant="body2">
                        Rejoignez la communauté Artisano en tant qu'artisan
                    </Typography>
                </Box>
                <CardContent sx={{ p: 4 }}>
                    <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
                        <Step>
                            <StepLabel>Informations</StepLabel>
                        </Step>
                        <Step>
                            <StepLabel>Sécurité</StepLabel>
                        </Step>
                        <Step>
                            <StepLabel>Boutique</StepLabel>
                        </Step>
                    </Stepper>

                    {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

                    {activeStep === 0 ? (
                        <Box>
                            <TextField
                                fullWidth
                                label="Nom d'utilisateur"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                margin="normal"
                                required
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <PersonIcon color="secondary" />
                                        </InputAdornment>
                                    ),
                                }}
                            />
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
                                            <EmailIcon color="secondary" />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        </Box>
                    ) : activeStep === 1 ? (
                        <Box>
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
                                            <LockIcon color="secondary" />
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
                            <TextField
                                fullWidth
                                label="Confirmer le mot de passe"
                                type={showPassword ? 'text' : 'password'}
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                margin="normal"
                                required
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <LockIcon color="secondary" />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        </Box>
                    ) : (
                        <Box>
                            <TextField
                                fullWidth
                                label="Nom de la boutique"
                                value={shopName}
                                onChange={(e) => setShopName(e.target.value)}
                                margin="normal"
                                required
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <StoreIcon color="secondary" />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                            <TextField
                                fullWidth
                                label="Spécialité"
                                value={specialty}
                                onChange={(e) => setSpecialty(e.target.value)}
                                margin="normal"
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <CategoryIcon color="secondary" />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                            <TextField
                                fullWidth
                                label="Description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                margin="normal"
                                multiline
                                rows={3}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <DescriptionIcon color="secondary" />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        </Box>
                    )}

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
                        {activeStep > 0 && (
                            <Button onClick={handleBack}>
                                Retour
                            </Button>
                        )}
                        <Button
                            variant="contained"
                            color="secondary"
                            onClick={handleNext}
                            sx={{ ml: activeStep === 0 ? 'auto' : 0 }}
                        >
                            {activeStep === 2 ? 'S\'inscrire' : 'Suivant'}
                        </Button>
                    </Box>

                    <Divider sx={{ my: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                            OU
                        </Typography>
                    </Divider>

                    <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                            Vous êtes un client ?
                        </Typography>
                        <Button
                            component={RouterLink}
                            to="/register/client"
                            variant="outlined"
                            color="secondary"
                            fullWidth
                        >
                            S'inscrire en tant que client
                        </Button>
                        <Typography variant="body2" sx={{ mt: 2, mb: 1 }}>
                            Vous avez déjà un compte ?
                        </Typography>
                        <Button
                            component={RouterLink}
                            to="/login"
                            variant="text"
                            color="secondary"
                            fullWidth
                        >
                            Se connecter
                        </Button>
                    </Box>
                </CardContent>
            </Paper>
        </Box>
    );
};

export default ArtisanRegister;