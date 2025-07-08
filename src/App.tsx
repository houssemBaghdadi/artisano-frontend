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
  const isLoggedIn = !!localStorage.getItem('token');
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

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

  const handleLogout = () => {
    localStorage.removeItem('token');
    handleUserMenuClose();
    window.location.reload();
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
                    <IconButton
                      size="large"
                      edge="end"
                      color="inherit"
                      aria-label="menu"
                      onClick={handleMobileMenuOpen}
                    >
                      <MenuIcon />
                    </IconButton>
                    <Menu
                      anchorEl={mobileMenuAnchorEl}
                      open={Boolean(mobileMenuAnchorEl)}
                      onClose={handleMobileMenuClose}
                    >
                      {isLoggedIn ? (
                        <MenuItem onClick={handleLogout}>Déconnexion</MenuItem>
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
                        <IconButton
                          size="large"
                          edge="end"
                          color="inherit"
                          aria-label="account"
                          onClick={handleUserMenuOpen}
                        >
                          <AccountCircleIcon />
                        </IconButton>
                        <Menu
                          anchorEl={userMenuAnchorEl}
                          open={Boolean(userMenuAnchorEl)}
                          onClose={handleUserMenuClose}
                        >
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
              <Route path="/product/:id" element={<ProductDetail />} /> {/* Ajouter cette ligne */}
            </Routes>
          </Container>
        </Box>
      </Router>
    </ThemeProvider>
  );
};

export default App;
