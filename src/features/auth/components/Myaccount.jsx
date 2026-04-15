import React, { useState } from 'react';
import { Container, Grid, Card, CardContent, CardMedia, Typography, Button, Box, TextField, Paper, Tabs, Tab, Avatar, Divider, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import DeleteIcon from '@mui/icons-material/Delete';
import SettingsIcon from '@mui/icons-material/Settings';

export const MyAccount = ({ user, onLogout, favorites, toggleFavorite }) => {
  const [tabValue, setTabValue] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || 'Usuario Demo',
    email: user?.email || 'usuario@example.com',
    phone: '+57 300 123 4567',
    address: 'Calle Principal 123, Bogotá',
    city: 'Bogotá',
  });

  const [formData, setFormData] = useState(profileData);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setProfileData(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(profileData);
    setIsEditing(false);
  };

  const myPurchases = [
    { id: 1, product: 'iPhone 15 Pro', price: '$3,999,000', date: '2024-03-01', status: 'Entregado' },
    { id: 2, product: 'MacBook Pro', price: '$7,999,000', date: '2024-02-15', status: 'En tránsito' },
    { id: 3, product: 'AirPods Pro', price: '$999,000', date: '2024-01-20', status: 'Entregado' },
  ];

  return (
    <Box sx={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #e8f0f8 100%)',
      py: 4,
      mt: 8,
    }}>
      <Container maxWidth="lg">
        {/* Header con perfil */}
        <Paper sx={{
          p: 3,
          mb: 4,
          background: 'linear-gradient(135deg, #003d82 0%, #1976d2 100%)',
          color: 'white',
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Avatar sx={{ width: 80, height: 80, backgroundColor: '#ffd700', color: '#003d82', fontSize: '32px' }}>
              {profileData.name.charAt(0).toUpperCase()}
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                ¡Bienvenido, {profileData.name}!
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                {profileData.email}
              </Typography>
            </Box>
            <Button 
              variant="contained" 
              onClick={onLogout}
              sx={{ backgroundColor: '#e74c3c', color: 'white' }}
            >
              Cerrar Sesión
            </Button>
          </Box>
        </Paper>

        {/* Tabs */}
        <Paper sx={{ mb: 3 }}>
          <Tabs 
            value={tabValue} 
            onChange={(e, newValue) => setTabValue(newValue)}
            sx={{
              borderBottom: '2px solid #e0e0e0',
              '& .MuiTab-root': {
                color: '#666',
                '&.Mui-selected': { color: '#1976d2', fontWeight: 'bold' },
              },
            }}
          >
            <Tab label="Mi Información" icon={<SettingsIcon />} iconPosition="start" />
            <Tab label="Mis Compras" icon={<ShoppingBagIcon />} iconPosition="start" />
            <Tab label="Mis Favoritos" icon={<FavoriteBorderIcon />} iconPosition="start" />
          </Tabs>
        </Paper>

        {/* CONTENIDO TAB 0: Mi Información */}
        {tabValue === 0 && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#003d82' }}>
                      Información Personal
                    </Typography>
                    {!isEditing && (
                      <Button 
                        startIcon={<EditIcon />}
                        onClick={() => setIsEditing(true)}
                        sx={{ color: '#1976d2' }}
                      >
                        Editar
                      </Button>
                    )}
                  </Box>

                  {isEditing ? (
                    <Box>
                      <TextField
                        fullWidth
                        label="Nombre"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        margin="normal"
                      />
                      <TextField
                        fullWidth
                        label="Email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        margin="normal"
                        disabled
                      />
                      <TextField
                        fullWidth
                        label="Teléfono"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        margin="normal"
                      />
                      <TextField
                        fullWidth
                        label="Dirección"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        margin="normal"
                      />
                      <TextField
                        fullWidth
                        label="Ciudad"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        margin="normal"
                      />

                      <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                        <Button 
                          variant="contained"
                          startIcon={<SaveIcon />}
                          onClick={handleSave}
                          sx={{ backgroundColor: '#1976d2', color: '#ffd700' }}
                        >
                          Guardar
                        </Button>
                        <Button 
                          variant="outlined"
                          onClick={handleCancel}
                        >
                          Cancelar
                        </Button>
                      </Box>
                    </Box>
                  ) : (
                    <Box>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle2" sx={{ color: '#999' }}>Nombre</Typography>
                        <Typography variant="body1" sx={{ fontWeight: '500' }}>{profileData.name}</Typography>
                      </Box>
                      <Divider sx={{ my: 2 }} />

                      <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle2" sx={{ color: '#999' }}>Email</Typography>
                        <Typography variant="body1" sx={{ fontWeight: '500' }}>{profileData.email}</Typography>
                      </Box>
                      <Divider sx={{ my: 2 }} />

                      <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle2" sx={{ color: '#999' }}>Teléfono</Typography>
                        <Typography variant="body1" sx={{ fontWeight: '500' }}>{profileData.phone}</Typography>
                      </Box>
                      <Divider sx={{ my: 2 }} />

                      <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle2" sx={{ color: '#999' }}>Dirección</Typography>
                        <Typography variant="body1" sx={{ fontWeight: '500' }}>{profileData.address}</Typography>
                      </Box>
                      <Divider sx={{ my: 2 }} />

                      <Box>
                        <Typography variant="subtitle2" sx={{ color: '#999' }}>Ciudad</Typography>
                        <Typography variant="body1" sx={{ fontWeight: '500' }}>{profileData.city}</Typography>
                      </Box>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card sx={{ background: 'linear-gradient(135deg, #003d82 0%, #1976d2 100%)', color: 'white' }}>
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                    Estado de Cuenta
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" sx={{ opacity: 0.9 }}>Miembro desde</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Enero 2024</Typography>
                  </Box>
                  <Divider sx={{ my: 2, borderColor: 'rgba(255,255,255,0.2)' }} />
                  <Box>
                    <Typography variant="body2" sx={{ opacity: 0.9 }}>Compras totales</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>3</Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        )}

        {/* CONTENIDO TAB 1: Mis Compras */}
        {tabValue === 1 && (
          <Grid container spacing={3}>
            {myPurchases.map(purchase => (
              <Grid item xs={12} key={purchase.id}>
                <Card>
                  <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#003d82' }}>
                          {purchase.product}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#666' }}>
                          Pedido: {purchase.date}
                        </Typography>
                      </Box>
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                          {purchase.price}
                        </Typography>
                        <Box sx={{
                          display: 'inline-block',
                          backgroundColor: purchase.status === 'Entregado' ? '#4caf50' : '#ff9800',
                          color: 'white',
                          px: 2,
                          py: 0.5,
                          borderRadius: '20px',
                          fontSize: '12px',
                          fontWeight: 'bold',
                          mt: 1,
                        }}>
                          {purchase.status}
                        </Box>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        {/* CONTENIDO TAB 2: Mis Favoritos */}
        {tabValue === 2 && (
          favorites && favorites.length > 0 ? (
            <Grid container spacing={3}>
              {favorites.map((favorite) => (
                <Grid item xs={12} sm={6} md={4} key={favorite.id}>
                  <Card
                    sx={{
                      height: '550px',
                      display: 'flex',
                      flexDirection: 'column',
                      transition: 'all 0.3s',
                      boxShadow: '0 2px 8px rgba(0, 61, 130, 0.1)',
                      '&:hover': {
                        transform: 'translateY(-12px)',
                        boxShadow: '0 16px 40px rgba(0, 61, 130, 0.3)',
                      },
                    }}
                  >
                    <Box sx={{ position: 'relative', overflow: 'hidden', height: '250px' }}>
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
                        }}
                      >
                        {favorite.precio}
                      </Typography>
                    </CardContent>

                    <Box sx={{ p: 2, pt: 0, display: 'flex', gap: 1 }}>
                      <Button
                        fullWidth
                        variant="contained"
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
          ) : (
            <Paper sx={{ p: 6, textAlign: 'center' }}>
              <FavoriteBorderIcon sx={{ fontSize: '80px', color: '#ccc', mb: 2 }} />
              <Typography variant="h5" sx={{ color: '#999', mb: 2 }}>
                No tienes productos favoritos aún
              </Typography>
              <Typography variant="body2" sx={{ color: '#bbb' }}>
                Explora nuestro catálogo y agrega tus productos favoritos
              </Typography>
            </Paper>
          )
        )}
      </Container>
    </Box>
  );
};