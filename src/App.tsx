import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './components/Dashboard/Dashboard';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import ProductDetail from './components/Product/ProductDetail'; // Ajouter cette ligne
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Container, 
  Button, 
  Box, 
  IconButton, 
  Menu, 
  MenuItem,
  useMediaQuery,
  Slide,
  useScrollTrigger,
  ThemeProvider,
  CssBaseline
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import theme from './theme';
import './App.css';
import ClientRegister from './components/Auth/ClientRegister';
import ArtisanRegister from './components/Auth/ArtisanRegister';
import RegisterChoice from './components/Auth/RegisterChoice';
import Profile from './components/Profile/Profile';

interface HideOnScrollProps {
  children: React.ReactElement;
}

function HideOnScroll(props: HideOnScrollProps) {
  const { children } = props;
  const trigger = useScrollTrigger();

  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));
  const [username, setUsername] = useState(localStorage.getItem('username') || '');
  const [mobileMenuAnchorEl, setMobileMenuAnchorEl] = useState<null | HTMLElement>(null);
  const [userMenuAnchorEl, setUserMenuAnchorEl] = useState<null | HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    const handleAuthChange = () => {
      setIsLoggedIn(!!localStorage.getItem('token'));
      setUsername(localStorage.getItem('username') || '');
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('authStateChanged', handleAuthChange);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('authStateChanged', handleAuthChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userType');
    localStorage.removeItem('username');
    localStorage.removeItem('userId');
    handleUserMenuClose();
    setIsLoggedIn(false);
    setUsername('');
    window.location.href = '/';
};

  const handleMobileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setMobileMenuAnchorEl(event.currentTarget);
  };

  const handleMobileMenuClose = () => {
    setMobileMenuAnchorEl(null);
  };

  const handleUserMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setUserMenuAnchorEl(event.currentTarget);
  };

  const handleUserMenuClose = () => {
    setUserMenuAnchorEl(null);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box sx={{ flexGrow: 1 }}>
          <HideOnScroll>
            <AppBar 
              position="fixed" 
              color="primary"
              elevation={scrolled ? 4 : 0}
              sx={{
                transition: 'all 0.3s ease',
                bgcolor: scrolled ? 'primary.main' : 'primary.main',
              }}
            >
              <Toolbar>
                <Typography 
                  variant="h4" 
                  component={Link} 
                  to="/" 
                  className="royal-text-logo"
                  sx={{ 
                    flexGrow: 1, 
                    color: 'white', 
                    textDecoration: 'none',
                    fontWeight: 'bold',
                    letterSpacing: '2px',
                    fontSize: isMobile ? '1.8rem' : '2.5rem',
                    textShadow: '0 0 10px rgba(255,255,255,0.3)',
                    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif', // Same as theme
                    transition: 'all 0.5s ease',
                    display: 'inline-block',
                    position: 'relative',
                    padding: '0 8px',
                  }}
                >
                  Artisano
                </Typography>

                {isMobile ? (
                  <>
                    {isLoggedIn && (
                      <Typography 
                        variant="body2" 
                        sx={{ 
                          color: 'white',
                          mr: 1,
                          fontWeight: 'medium'
                        }}
                      >
                        {username}
                      </Typography>
                    )}
                    <IconButton
                      size="large"
                      edge="end"
                      color="inherit"
                      aria-label="menu"
                      onClick={handleMobileMenuOpen}
                      sx={isLoggedIn ? {
                        '& .MuiSvgIcon-root': {
                          fontSize: 32 // Agrandir l'icône pour les utilisateurs connectés
                        }
                      } : {}}
                    >
                      {isLoggedIn ? <AccountCircleIcon /> : <MenuIcon />}
                    </IconButton>
                    <Menu
                      anchorEl={mobileMenuAnchorEl}
                      open={Boolean(mobileMenuAnchorEl)}
                      onClose={handleMobileMenuClose}
                    >
                      {isLoggedIn ? (
                        <>
                          <MenuItem 
                            component={Link} 
                            to="/profile" 
                            onClick={handleMobileMenuClose}
                          >
                            Mon Profil
                          </MenuItem>
                          <MenuItem onClick={handleLogout}>Déconnexion</MenuItem>
                        </>
                      ) : (
                        <>
                          <MenuItem 
                            component={Link} 
                            to="/login" 
                            onClick={handleMobileMenuClose}
                          >
                            Connexion
                          </MenuItem>
                          <MenuItem 
                            component={Link} 
                            to="/register" 
                            onClick={handleMobileMenuClose}
                          >
                            S'inscrire
                          </MenuItem>
                        </>
                      )}
                    </Menu>
                  </>
                ) : (
                  <>
                    {isLoggedIn ? (
                      <>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography 
                            variant="subtitle1" 
                            sx={{ 
                              color: 'white',
                              fontWeight: 'medium',
                              display: 'block' // Afficher sur tous les écrans
                            }}
                          >
                            {username}
                          </Typography>
                          <IconButton
                            size="large"
                            edge="end"
                            color="inherit"
                            aria-label="account"
                            onClick={handleUserMenuOpen}
                            sx={{ 
                              padding: 0.5,
                              '& .MuiSvgIcon-root': {
                                fontSize: 40 // Agrandir l'icône de profil
                              }
                            }}
                          >
                            <AccountCircleIcon />
                          </IconButton>
                        </Box>
                        <Menu
                          anchorEl={userMenuAnchorEl}
                          open={Boolean(userMenuAnchorEl)}
                          onClose={handleUserMenuClose}
                        >
                          <MenuItem 
                            component={Link} 
                            to="/profile" 
                            onClick={handleUserMenuClose}
                          >
                            Mon Profil
                          </MenuItem>
                          <MenuItem onClick={handleLogout}>Déconnexion</MenuItem>
                        </Menu>
                      </>
                    ) : (
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button 
                          color="inherit" 
                          component={Link} 
                          to="/login"
                          variant="outlined"
                          sx={{ 
                            borderColor: 'white', 
                            '&:hover': { borderColor: 'secondary.light', bgcolor: 'rgba(255,255,255,0.1)' } 
                          }}
                        >
                          Connexion
                        </Button>
                        <Button 
                          color="secondary" 
                          component={Link} 
                          to="/register"
                          variant="contained"
                        >
                          S'inscrire
                        </Button>
                      </Box>
                    )}
                  </>
                )}
              </Toolbar>
            </AppBar>
          </HideOnScroll>
          <Toolbar /> {/* Spacer for fixed AppBar */}
          <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<RegisterChoice />} />
              <Route path="/register/client" element={<ClientRegister />} />
              <Route path="/register/artisan" element={<ArtisanRegister />} />
              <Route path="/product/:id" element={<ProductDetail />} /> 
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </Container>
        </Box>
      </Router>
    </ThemeProvider>
  );
};

export default App;

// Add the Profile route in the Routes section
<Routes>
  <Route path="/" element={<Dashboard />} />
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<RegisterChoice />} />
  <Route path="/register/client" element={<ClientRegister />} />
  <Route path="/register/artisan" element={<ArtisanRegister />} />
  <Route path="/product/:id" element={<ProductDetail />} />
  <Route path="/profile" element={<Profile />} />
</Routes>
