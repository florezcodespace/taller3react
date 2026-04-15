import React from 'react';
import { Container, Grid, Card, CardMedia, CardContent, Typography, Button, Box, Paper, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';

export const Myfavorites = ({ favorites, toggleFavorite, addToCart }) => {
  return (
    <Box sx={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #e8f0f8 100%)',
      py: 4,
      mt: 8,
    }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Paper sx={{
          p: 3,
          mb: 4,
          background: 'linear-gradient(135deg, #003d82 0%, #1976d2 100%)',
          color: 'white',
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
                ❤️ Mis Favoritos
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Tienes {favorites.length} productos en tu lista de favoritos
              </Typography>
            </Box>
            <FavoriteIcon sx={{ fontSize: '60px', opacity: 0.3 }} />
          </Box>
        </Paper>

        {/* Mensaje si no hay favoritos */}
        {favorites.length === 0 ? (
          <Paper sx={{ p: 6, textAlign: 'center' }}>
            <FavoriteBorderIcon sx={{ fontSize: '80px', color: '#ccc', mb: 2 }} />
            <Typography variant="h5" sx={{ color: '#999', mb: 2 }}>
              No tienes productos favoritos aún
            </Typography>
            <Typography variant="body2" sx={{ color: '#bbb', mb: 3 }}>
              Explora nuestro catálogo y agrega tus productos favoritos
            </Typography>
          </Paper>
        ) : (
          <Grid container spacing={3}>
            {favorites.map((favorite) => (
              <Grid item xs={12} sm={6} md={4} key={favorite.id}>
                <Card
                  sx={{
                    height: '550px',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'all 0.4s',
                    boxShadow: '0 2px 8px rgba(0, 61, 130, 0.1)',
                    backgroundColor: 'white',
                    '&:hover': {
                      transform: 'translateY(-12px)',
                      boxShadow: '0 16px 40px rgba(0, 61, 130, 0.3)',
                    },
                    position: 'relative',
                  }}
                >
                  {/* Badge de favorito */}
                  <Box sx={{
                    position: 'absolute',
                    top: 10,
                    right: 10,
                    zIndex: 10,
                    backgroundColor: '#ffd700',
                    borderRadius: '50%',
                    p: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <FavoriteIcon sx={{ color: '#e74c3c', fontSize: '24px' }} />
                  </Box>

                  {/* Imagen */}
                  <Box sx={{ position: 'relative', overflow: 'hidden', height: '250px', flexShrink: 0 }}>
                    <CardMedia
                      component="img"
                      height="250"
                      image={favorite.imagen}
                      alt={favorite.nombre}
                      sx={{
                        transition: 'transform 0.4s ease',
                        '&:hover': { transform: 'scale(1.1)' },
                        objectFit: 'cover',
                      }}
                    />
                  </Box>

                  {/* Contenido */}
                  <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <Box>
                      <Typography 
                        variant="body1" 
                        sx={{ 
                          fontWeight: '600', 
                          color: '#003d82', 
                          lineHeight: 1.3,
                          mb: 1,
                        }}
                      >
                        {favorite.nombre}
                      </Typography>

                      <Typography 
                        variant="caption" 
                        sx={{ 
                          color: '#999',
                          textTransform: 'capitalize',
                          display: 'block',
                          mb: 1,
                        }}
                      >
                        {favorite.categoria}
                      </Typography>
                    </Box>

                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 'bold',
                        color: '#1976d2',
                        fontSize: '18px',
                        mt: 2,
                      }}
                    >
                      {favorite.precio}
                    </Typography>
                  </CardContent>

                  {/* Botones */}
                  <Box sx={{ p: 2, pt: 0, flexShrink: 0, display: 'flex', gap: 1 }}>
                    <Button
                      fullWidth
                      variant="contained"
                      startIcon={<ShoppingCartIcon />}
                      onClick={() => addToCart(favorite)}
                      sx={{
                        background: 'linear-gradient(135deg, #1976d2 0%, #003d82 100%)',
                        color: '#ffd700',
                        fontWeight: 'bold',
                        textTransform: 'none',
                      }}
                    >
                      Comprar
                    </Button>
                    <IconButton
                      onClick={() => toggleFavorite(favorite)}
                      sx={{
                        backgroundColor: '#ffebee',
                        color: '#e74c3c',
                        transition: 'all 0.3s',
                        '&:hover': {
                          backgroundColor: '#e74c3c',
                          color: 'white',
                        },
                      }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
};