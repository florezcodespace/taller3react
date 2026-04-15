import React from 'react';
import { Container, Grid, Card, CardMedia, CardContent, Typography, Button, Box, Paper, TextField, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

export const Cart = ({ cart, removeFromCart, updateCartQuantity }) => {
  const total = cart.reduce((sum, item) => {
    const price = parseInt(item.precio.replace(/[^\d]/g, ''));
    return sum + (price * item.quantity);
  }, 0);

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
          <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
            🛒 Mi Carrito
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.9 }}>
            {cart.length} producto{cart.length !== 1 ? 's' : ''} en tu carrito
          </Typography>
        </Paper>

        {cart.length === 0 ? (
          <Paper sx={{ p: 6, textAlign: 'center' }}>
            <Typography variant="h5" sx={{ color: '#999', mb: 2 }}>
              Tu carrito está vacío
            </Typography>
            <Typography variant="body2" sx={{ color: '#bbb' }}>
              Agrega productos para comenzar a comprar
            </Typography>
          </Paper>
        ) : (
          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              {cart.map((item) => (
                <Card key={item.id} sx={{ mb: 2, display: 'flex' }}>
                  <CardMedia
                    component="img"
                    sx={{ width: 150, height: 150, objectFit: 'cover' }}
                    image={item.imagen}
                    alt={item.nombre}
                  />
                  <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#003d82' }}>
                        {item.nombre}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#666' }}>
                        {item.categoria}
                      </Typography>
                    </Box>
                    <Typography variant="h6" sx={{ color: '#1976d2', fontWeight: 'bold' }}>
                      {item.precio}
                    </Typography>
                  </CardContent>
                  <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                      <IconButton
                        size="small"
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        sx={{ backgroundColor: '#f0f0f0' }}
                      >
                        <RemoveIcon />
                      </IconButton>
                      <TextField
                        value={item.quantity}
                        inputProps={{ style: { textAlign: 'center', width: '40px' } }}
                        disabled
                      />
                      <IconButton
                        size="small"
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        sx={{ backgroundColor: '#f0f0f0' }}
                      >
                        <AddIcon />
                      </IconButton>
                    </Box>
                    <IconButton
                      color="error"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </Card>
              ))}
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ position: 'sticky', top: 120 }}>
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                    Resumen de compra
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography>Subtotal:</Typography>
                      <Typography>${total.toLocaleString()}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography>Envío:</Typography>
                      <Typography sx={{ color: '#4caf50' }}>Gratis</Typography>
                    </Box>
                  </Box>
                  <Box sx={{ borderTop: '2px solid #e0e0e0', pt: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                      <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Total:</Typography>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                        ${total.toLocaleString()}
                      </Typography>
                    </Box>
                    <Button
                      fullWidth
                      variant="contained"
                      sx={{
                        background: 'linear-gradient(135deg, #1976d2 0%, #003d82 100%)',
                        color: '#ffd700',
                        fontWeight: 'bold',
                        py: 1.5,
                      }}
                    >
                      Proceder al Pago
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        )}
      </Container>
    </Box>
  );
};