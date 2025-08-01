// At the top of your file, make sure these imports are correct
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  Divider,
  Alert,
  CircularProgress
} from '@mui/material';
import { getCurrentUser, updateUserProfile } from '../../services/userService';
import { UserType } from '../../types/Auth';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [userData, setUserData] = useState({
    id: 0,
    username: '',
    email: '',
    userType: UserType.CLIENT,
    shopName: '',
    description: '',
    specialty: ''
  });

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
          return;
        }

        // Check if userId exists
        const userId = localStorage.getItem('userId');
        
        if (userId) {
          try {
            // Try to fetch from API
            const user = await getCurrentUser();
            setUserData({
              id: user.id,
              username: user.username,
              email: user.email || '',
              userType: user.userType,
              shopName: user.shopName || '',
              description: user.description || '',
              specialty: user.specialty || ''
            });
          } catch (apiErr) {
            console.error('API error:', apiErr);
            // Fallback to localStorage if API fails
            setUserData({
              id: parseInt(userId) || 0,
              username: localStorage.getItem('username') || '',
              email: '',
              userType: localStorage.getItem('userType') === 'ARTISAN' ? UserType.ARTISAN : UserType.CLIENT,
              shopName: '',
              description: '',
              specialty: ''
            });
          }
        } else {
          // No userId, use localStorage data only
          setUserData({
            id: 0,
            username: localStorage.getItem('username') || '',
            email: '',
            userType: (localStorage.getItem('userType') as UserType) || UserType.CLIENT,
            shopName: '',
            description: '',
            specialty: ''
          });
        }
        
        setLoading(false);
      } catch (err) {
        setError('Failed to load profile data');
        setLoading(false);
      }
    };

    fetchUserData();
  }, [navigate]);

  // Modify the handleChange function to handle both input and textarea
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setUserData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      // In a real implementation, you would update via API
      // await updateUserProfile(userData.id.toString(), userData);
      
      // For now, just update the username in localStorage
      localStorage.setItem('username', userData.username);
      
      // Trigger auth state change to update UI
      const event = new Event('authStateChanged');
      window.dispatchEvent(event);
      
      setSuccess(true);
      setLoading(false);
    } catch (err) {
      setError('Failed to update profile');
      setLoading(false);
    }
  };

  if (loading && !userData.username) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={3} sx={{ p: 4, maxWidth: 800, mx: 'auto' }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Mon Profil
        </Typography>
        <Divider sx={{ mb: 3 }} />

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 3 }}>Profil mis à jour avec succès!</Alert>}

        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Nom d'utilisateur"
                name="username"
                value={userData.username}
                onChange={handleChange}
                required
              />
            </Grid>
            
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                value={userData.email}
                onChange={handleChange}
                disabled
                helperText="L'email ne peut pas être modifié"
              />
            </Grid>

            {userData.userType === UserType.ARTISAN && (
              <>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Nom de la boutique"
                    name="shopName"
                    value={userData.shopName}
                    onChange={handleChange}
                  />
                </Grid>
                
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Spécialité"
                    name="specialty"
                    value={userData.specialty}
                    onChange={handleChange}
                  />
                </Grid>
                
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Description"
                    name="description"
                    value={userData.description}
                    onChange={handleChange}
                    multiline
                    rows={4}
                  />
                </Grid>
              </>
            )}

            <Grid item xs={12}>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  disabled={loading}
                >
                  {loading ? <CircularProgress size={24} /> : 'Mettre à jour'}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Box>
  );
};

export default Profile;