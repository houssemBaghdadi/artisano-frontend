import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { 
    Box, 
    Paper, 
    Button, 
    Typography, 
    Grid,
    Card,
    CardContent,
    Divider
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import StoreIcon from '@mui/icons-material/Store';
import { motion } from 'framer-motion';

const RegisterChoice: React.FC = () => {
    return (
        <Box 
            sx={{ 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center', 
                minHeight: '80vh',
                p: 3
            }}
            component={motion.div}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
        >
            <Paper 
                elevation={2} 
                sx={{ 
                    maxWidth: 700, 
                    width: '100%',
                    borderRadius: 2,
                    overflow: 'hidden'
                }}
            >
                <Box 
                    sx={{ 
                        bgcolor: 'primary.main', 
                        color: 'white', 
                        py: 3,
                        px: 4,
                        textAlign: 'center' 
                    }}
                >
                    <Typography variant="h5" fontWeight="bold">
                        Rejoignez la communauté Artisano
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 1, opacity: 0.9 }}>
                        Choisissez votre type de compte
                    </Typography>
                </Box>
                
                <Box sx={{ p: { xs: 3, md: 4 } }}>
                    <Grid container spacing={3}>
                        <Grid item xs={12} md={6}>
                            <Card 
                                component={motion.div}
                                whileHover={{ y: -4 }}
                                transition={{ duration: 0.2 }}
                                sx={{ 
                                    height: '100%', 
                                    display: 'flex', 
                                    flexDirection: 'column',
                                    borderRadius: 2,
                                    border: '1px solid',
                                    borderColor: 'transparent',
                                    '&:hover': {
                                        borderColor: 'primary.light',
                                        boxShadow: '0 4px 20px rgba(103, 58, 183, 0.1)'
                                    }
                                }}
                            >
                                <Box sx={{ 
                                    display: 'flex', 
                                    flexDirection: 'column', 
                                    alignItems: 'center',
                                    p: 3
                                }}>
                                    <Box 
                                        sx={{ 
                                            bgcolor: 'primary.light', 
                                            borderRadius: '50%',
                                            width: 80,
                                            height: 80,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            mb: 2
                                        }}
                                    >
                                        <PersonIcon sx={{ fontSize: 40, color: 'white' }} />
                                    </Box>
                                    
                                    <Typography variant="h6" fontWeight="medium" gutterBottom>
                                        Client
                                    </Typography>
                                    
                                    <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ mb: 3 }}>
                                        Découvrir et acheter des produits artisanaux uniques
                                    </Typography>
                                    
                                    <Button 
                                        fullWidth 
                                        variant="contained"
                                        component={RouterLink}
                                        to="/register/client"
                                        sx={{ mt: 'auto' }}
                                    >
                                        S'inscrire
                                    </Button>
                                </Box>
                            </Card>
                        </Grid>
                        
                        <Grid item xs={12} md={6}>
                            <Card 
                                component={motion.div}
                                whileHover={{ y: -4 }}
                                transition={{ duration: 0.2 }}
                                sx={{ 
                                    height: '100%', 
                                    display: 'flex', 
                                    flexDirection: 'column',
                                    borderRadius: 2,
                                    border: '1px solid',
                                    borderColor: 'transparent',
                                    '&:hover': {
                                        borderColor: 'secondary.main',
                                        boxShadow: '0 4px 20px rgba(103, 58, 183, 0.1)'
                                    }
                                }}
                            >
                                <Box sx={{ 
                                    display: 'flex', 
                                    flexDirection: 'column', 
                                    alignItems: 'center',
                                    p: 3
                                }}>
                                    <Box 
                                        sx={{ 
                                            bgcolor: 'secondary.main', 
                                            borderRadius: '50%',
                                            width: 80,
                                            height: 80,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            mb: 2
                                        }}
                                    >
                                        <StoreIcon sx={{ fontSize: 40, color: 'secondary.contrastText' }} />
                                    </Box>
                                    
                                    <Typography variant="h6" fontWeight="medium" gutterBottom>
                                        Artisan
                                    </Typography>
                                    
                                    <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ mb: 3 }}>
                                        Vendre vos créations et développer votre activité
                                    </Typography>
                                    
                                    <Button 
                                        fullWidth 
                                        variant="outlined"
                                        color="secondary"
                                        component={RouterLink}
                                        to="/register/artisan"
                                        sx={{ 
                                            mt: 'auto',
                                            borderColor: 'secondary.main',
                                            color: 'primary.main',
                                            '&:hover': {
                                                borderColor: 'primary.main',
                                                backgroundColor: 'rgba(103, 58, 183, 0.04)'
                                            }
                                        }}
                                    >
                                        S'inscrire
                                    </Button>
                                </Box>
                            </Card>
                        </Grid>
                    </Grid>
                    
                    <Divider sx={{ my: 4 }} />
                    
                    <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="body2" color="text.secondary">
                            Vous avez déjà un compte ?
                        </Typography>
                        <Button
                            component={RouterLink}
                            to="/login"
                            variant="text"
                            sx={{ mt: 1 }}
                        >
                            Se connecter
                        </Button>
                    </Box>
                </Box>
            </Paper>
        </Box>
    );
};

export default RegisterChoice;