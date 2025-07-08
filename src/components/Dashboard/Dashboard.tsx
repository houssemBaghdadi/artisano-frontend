import React, { useEffect, useState } from 'react';
import { Product } from '../../types/Product';
import { getProducts } from '../../services/productService';
import { 
  Grid, 
  Card, 
  CardContent, 
  CardMedia,
  CardActions,
  Typography, 
  Box, 
  CircularProgress,
  Button,
  Chip,
  Divider,
  Paper,
  InputBase,
  IconButton,
  Fade
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { motion } from 'framer-motion';

// Ajouter cet import en haut du fichier
import { useNavigate } from 'react-router-dom';

const Dashboard: React.FC = () => {
    // Ajouter cette ligne après les autres déclarations d'état
    const navigate = useNavigate();
    
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    // Ajouter cette fonction à l'intérieur du composant Dashboard
    const handleProductClick = (productId: number) => {
        navigate(`/product/${productId}`);
    };

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            const data = await getProducts();
            setProducts(data);
            setLoading(false);
        } catch (err) {
            setError('Error loading products');
            setLoading(false);
            console.error('Error:', err);
        }
    };

    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Ajoutez cette fonction à l'intérieur du composant Dashboard, avant le return
    const getProductImage = (product: Product) => {
        // Si le produit a une imageUrl, l'utiliser
        if (product.imageUrl) {
            return product.imageUrl;
        }
        
        // Sinon, utiliser une image par défaut basée sur l'ID du produit
        const imageId = (product.id % 5) + 1; // 5 images différentes (1-5)
        return `/images/products/product-${imageId}.jpg`;
    };
    
    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return (
            <Box sx={{ color: 'error.main', textAlign: 'center', mt: 4 }}>
                {error}
            </Box>
        );
    }

    return (
        <Box sx={{ py: 4 }}>
            <Box 
                component={Paper} 
                elevation={0} 
                sx={{ 
                    p: 4, 
                    mb: 4, 
                    borderRadius: 3, 
                    background: 'linear-gradient(135deg, #673AB7 0%, #9575CD 100%)',
                    color: 'white',
                    position: 'relative',
                    overflow: 'hidden'
                }}
            >
                <Box sx={{ position: 'relative', zIndex: 2 }}>
                    <Typography variant="h4" gutterBottom fontWeight="bold">
                        Découvrez notre collection artisanale
                    </Typography>
                    <Typography variant="subtitle1" sx={{ mb: 3, maxWidth: '600px' }}>
                        Des produits uniques fabriqués avec passion par nos artisans qualifiés
                    </Typography>
                </Box>
                <Box 
                    sx={{ 
                        position: 'absolute', 
                        right: '-5%', 
                        bottom: '-10%', 
                        width: '300px', 
                        height: '300px', 
                        borderRadius: '50%', 
                        background: 'rgba(255,255,255,0.1)',
                        zIndex: 1
                    }} 
                />
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h5" fontWeight="medium">
                    Nos produits ({filteredProducts.length})
                </Typography>
                <Paper
                    component="form"
                    sx={{ p: '2px 4px', display: 'flex', alignItems: 'center', width: 300, borderRadius: 20 }}
                >
                    <InputBase
                        sx={{ ml: 1, flex: 1 }}
                        placeholder="Rechercher un produit"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <IconButton type="button" sx={{ p: '10px' }} aria-label="search">
                        <SearchIcon />
                    </IconButton>
                </Paper>
            </Box>

            <Grid container spacing={3}>
                {filteredProducts.map((product, index) => (
                    <Grid item xs={12} sm={6} md={4} key={product.id}>
                        <Fade in={true} style={{ transitionDelay: `${index * 100}ms` }}>
                            <Card 
                                sx={{ 
                                    height: '100%', 
                                    display: 'flex', 
                                    flexDirection: 'column',
                                    position: 'relative',
                                    cursor: 'pointer', // Ajouter cette ligne
                                }}
                                component={motion.div}
                                whileHover={{ y: -8 }}
                                onClick={() => handleProductClick(product.id)} // Ajouter cette ligne
                            >
                                <CardMedia
                                    component="img"
                                    sx={{
                                        height: 200,
                                        objectFit: 'cover',
                                    }}
                                    image={getProductImage(product)}
                                    alt={product.name}
                                    onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                                        // En cas d'erreur de chargement, utiliser une image par défaut
                                        e.currentTarget.src = '/images/products/product-1.jpg';
                                    }}
                                />
                                {product.stock <= 3 && product.stock > 0 && (
                                    <Chip 
                                        label="Stock limité" 
                                        color="warning" 
                                        size="small" 
                                        sx={{ 
                                            position: 'absolute', 
                                            top: 10, 
                                            right: 10,
                                            fontWeight: 'bold'
                                        }} 
                                    />
                                )}
                                {product.stock === 0 && (
                                    <Chip 
                                        label="Rupture de stock" 
                                        color="error" 
                                        size="small" 
                                        sx={{ 
                                            position: 'absolute', 
                                            top: 10, 
                                            right: 10,
                                            fontWeight: 'bold'
                                        }} 
                                    />
                                )}
                                <CardContent sx={{ flexGrow: 1 }}>
                                    <Typography variant="h6" component="div" gutterBottom>
                                        {product.name}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                        {product.description}
                                    </Typography>
                                    <Divider sx={{ my: 1.5 }} />
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
                                        <Typography variant="h6" color="primary" fontWeight="bold">
                                            {product.price.toFixed(2)} €
                                        </Typography>
                                        <Typography 
                                            variant="body2" 
                                            sx={{ 
                                                color: product.stock > 0 ? 'success.main' : 'error.main',
                                                fontWeight: 'medium'
                                            }}
                                        >
                                            {product.stock > 0 ? `En stock: ${product.stock}` : 'Indisponible'}
                                        </Typography>
                                    </Box>
                                </CardContent>
                                <CardActions>
                                    <Button 
                                        size="small" 
                                        variant="contained" 
                                        fullWidth
                                        startIcon={<ShoppingCartIcon />}
                                        disabled={product.stock === 0}
                                    >
                                        Ajouter au panier
                                    </Button>
                                </CardActions>
                            </Card>
                        </Fade>
                    </Grid>
                ))}
            </Grid>
            {filteredProducts.length === 0 && (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                    <Typography variant="h6" color="text.secondary">
                        Aucun produit ne correspond à votre recherche
                    </Typography>
                </Box>
            )}
        </Box>
    );
};

export default Dashboard;