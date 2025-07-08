import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../../services/productService';
import { Product } from '../../types/Product';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Button,
  Chip,
  Divider,
  CircularProgress,
  Breadcrumbs,
  Link,
  Rating
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import HomeIcon from '@mui/icons-material/Home';
import { motion } from 'framer-motion';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        if (id) {
          const data = await getProductById(parseInt(id));
          setProduct(data);
        }
      } catch (err) {
        setError('Erreur lors du chargement du produit');
        console.error('Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const getProductImage = (product: Product) => {
    if (product.imageUrl) {
      return product.imageUrl;
    }
    
    const imageId = (product.id % 5) + 1;
    return `/images/products/product-${imageId}.jpg`;
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
        <CircularProgress />
      </Box>
    );
  }

  if (error || !product) {
    return (
      <Box sx={{ color: 'error.main', textAlign: 'center', mt: 4 }}>
        {error || 'Produit non trouvé'}
        <Box mt={2}>
          <Button 
            variant="contained" 
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/')}
          >
            Retour à l'accueil
          </Button>
        </Box>
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 3 }}>
        <Link 
          underline="hover" 
          color="inherit" 
          href="/"
          sx={{ display: 'flex', alignItems: 'center' }}
        >
          <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
          Accueil
        </Link>
        <Typography color="text.primary">{product.name}</Typography>
      </Breadcrumbs>

      <Paper 
        elevation={2} 
        sx={{ 
          p: 3, 
          borderRadius: 2,
          overflow: 'hidden'
        }}
        component={motion.div}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Box 
              component={motion.div}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
              sx={{ 
                height: 400, 
                borderRadius: 2, 
                overflow: 'hidden',
                boxShadow: 3
              }}
            >
              <img 
                src={getProductImage(product)} 
                alt={product.name}
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover' 
                }}
                onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                  e.currentTarget.src = '/images/products/product-1.jpg';
                }}
              />
            </Box>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Box sx={{ mb: 2 }}>
                {product.stock <= 3 && product.stock > 0 && (
                  <Chip 
                    label="Stock limité" 
                    color="warning" 
                    size="small" 
                    sx={{ mb: 2, fontWeight: 'bold' }} 
                  />
                )}
                {product.stock === 0 && (
                  <Chip 
                    label="Rupture de stock" 
                    color="error" 
                    size="small" 
                    sx={{ mb: 2, fontWeight: 'bold' }} 
                  />
                )}
              </Box>
              
              <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
                {product.name}
              </Typography>
              
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Rating value={4.5} precision={0.5} readOnly />
                <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                  (12 avis)
                </Typography>
              </Box>
              
              <Typography variant="h5" color="primary" fontWeight="bold" sx={{ mb: 3 }}>
                {product.price.toFixed(2)} €
              </Typography>
              
              <Divider sx={{ my: 2 }} />
              
              <Typography variant="body1" sx={{ mb: 3 }}>
                {product.description}
              </Typography>
              
              <Box sx={{ mt: 'auto' }}>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: product.stock > 0 ? 'success.main' : 'error.main',
                    fontWeight: 'medium',
                    mb: 2
                  }}
                >
                  {product.stock > 0 ? `En stock: ${product.stock} unités` : 'Indisponible'}
                </Typography>
                
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={8}>
                    <Button 
                      variant="contained" 
                      size="large"
                      fullWidth
                      startIcon={<ShoppingCartIcon />}
                      disabled={product.stock === 0}
                    >
                      Ajouter au panier
                    </Button>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <Button 
                      variant="outlined" 
                      size="large"
                      fullWidth
                      onClick={() => navigate('/')}
                    >
                      Retour
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default ProductDetail;