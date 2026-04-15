import React, { useState } from 'react';
import { Container, Grid, Card, CardContent, Typography, Button, Box, Paper, Chip, LinearProgress, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingIcon from '@mui/icons-material/Pending';
import DownloadIcon from '@mui/icons-material/Download';
import AssignmentIcon from '@mui/icons-material/Assignment';

export const Mybuys = ({ user }) => {
  const [purchases, setPurchases] = useState([
    {
      id: 1,
      orderNumber: 'ORD-2024-001',
      product: 'iPhone 15 Pro',
      price: '$3,999,000',
      date: '2024-03-01',
      status: 'Entregado',
      image: '/img/iphone-15-pro.jpg',
      progress: 100,
      details: {
        quantity: 1,
        carrier: 'DHL Express',
        trackingNumber: 'DHL123456789',
        estimatedDelivery: '2024-03-01',
        deliveryDate: '2024-03-01',
        address: 'Calle Principal 123, Bogotá',
      }
    },
    {
      id: 2,
      orderNumber: 'ORD-2024-002',
      product: 'MacBook Pro',
      price: '$7,999,000',
      date: '2024-02-15',
      status: 'En tránsito',
      image: '/img/macbook-pro.jpg',
      progress: 75,
      details: {
        quantity: 1,
        carrier: 'FedEx',
        trackingNumber: 'FDX987654321',
        estimatedDelivery: '2024-03-10',
        deliveryDate: null,
        address: 'Calle Principal 123, Bogotá',
      }
    },
    {
      id: 3,
      orderNumber: 'ORD-2024-003',
      product: 'AirPods Pro',
      price: '$999,000',
      date: '2024-01-20',
      status: 'Entregado',
      image: '/img/airpods-pro.jpg',
      progress: 100,
      details: {
        quantity: 1,
        carrier: 'DHL Express',
        trackingNumber: 'DHL111111111',
        estimatedDelivery: '2024-01-25',
        deliveryDate: '2024-01-25',
        address: 'Calle Principal 123, Bogotá',
      }
    },
    {
      id: 4,
      orderNumber: 'ORD-2024-004',
      product: 'Samsung Galaxy S24',
      price: '$3,599,000',
      date: '2024-02-28',
      status: 'Procesando',
      image: '/img/samsung-galaxy-s24.jpg',
      progress: 25,
      details: {
        quantity: 1,
        carrier: 'Por asignar',
        trackingNumber: 'Pendiente',
        estimatedDelivery: '2024-03-15',
        deliveryDate: null,
        address: 'Calle Principal 123, Bogotá',
      }
    },
    {
      id: 5,
      orderNumber: 'ORD-2024-005',
      product: 'iPad Pro',
      price: '$4,399,000',
      date: '2024-02-10',
      status: 'En tránsito',
      image: '/img/ipad-pro.jpg',
      progress: 50,
      details: {
        quantity: 1,
        carrier: 'Servientrega',
        trackingNumber: 'SRV555555555',
        estimatedDelivery: '2024-03-08',
        deliveryDate: null,
        address: 'Calle Principal 123, Bogotá',
      }
    },
    {
      id: 6,
      orderNumber: 'ORD-2024-006',
      product: 'Sony WH-1000XM5',
      price: '$1,599,000',
      date: '2024-01-15',
      status: 'Entregado',
      image: '/img/sony-headphones.jpg',
      progress: 100,
      details: {
        quantity: 1,
        carrier: 'DHL Express',
        trackingNumber: 'DHL222222222',
        estimatedDelivery: '2024-01-20',
        deliveryDate: '2024-01-20',
        address: 'Calle Principal 123, Bogotá',
      }
    },
  ]);

  const [selectedPurchase, setSelectedPurchase] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const handleViewDetails = (purchase) => {
    setSelectedPurchase(purchase);
    setDetailsOpen(true);
  };

  const handleCloseDetails = () => {
    setDetailsOpen(false);
    setSelectedPurchase(null);
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Entregado':
        return { bg: '#4caf50', icon: <CheckCircleIcon /> };
      case 'En tránsito':
        return { bg: '#2196f3', icon: <LocalShippingIcon /> };
      case 'Procesando':
        return { bg: '#ff9800', icon: <PendingIcon /> };
      default:
        return { bg: '#9e9e9e', icon: <PendingIcon /> };
    }
  };

  const totalSpent = purchases.reduce((sum, p) => {
    const price = parseInt(p.price.replace(/[^\d]/g, ''));
    return sum + price;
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
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
                🛍️ Mis Compras
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Total de compras realizadas: {purchases.length}
              </Typography>
            </Box>
            <Box sx={{ textAlign: 'right' }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                ${totalSpent.toLocaleString()}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Gastado en total
              </Typography>
            </Box>
          </Box>
        </Paper>

        {/* Estadísticas */}
        <Grid container spacing={2} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #4caf50 0%, #388e3c 100%)', color: 'white' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <CheckCircleIcon sx={{ fontSize: '32px', mb: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  {purchases.filter(p => p.status === 'Entregado').length}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Entregados
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #2196f3 0%, #1565c0 100%)', color: 'white' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <LocalShippingIcon sx={{ fontSize: '32px', mb: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  {purchases.filter(p => p.status === 'En tránsito').length}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  En tránsito
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)', color: 'white' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <PendingIcon sx={{ fontSize: '32px', mb: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  {purchases.filter(p => p.status === 'Procesando').length}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Procesando
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #9c27b0 0%, #6a1b9a 100%)', color: 'white' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <AssignmentIcon sx={{ fontSize: '32px', mb: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  {purchases.length}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Total
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Lista de compras */}
        <Grid container spacing={3}>
          {purchases.map((purchase) => (
            <Grid item xs={12} key={purchase.id}>
              <Card sx={{
                transition: 'all 0.3s',
                '&:hover': {
                  boxShadow: '0 12px 24px rgba(0, 61, 130, 0.15)',
                },
              }}>
                <CardContent>
                  <Grid container spacing={2} alignItems="center">
                    {/* Imagen */}
                    <Grid item xs={12} sm={2}>
                      <Box sx={{
                        width: '100%',
                        height: '120px',
                        backgroundColor: '#f0f0f0',
                        borderRadius: '8px',
                        overflow: 'hidden',
                      }}>
                        <img 
                          src={purchase.image} 
                          alt={purchase.product}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                          }}
                        />
                      </Box>
                    </Grid>

                    {/* Información */}
                    <Grid item xs={12} sm={5}>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#003d82', mb: 1 }}>
                        {purchase.product}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#666', mb: 0.5 }}>
                        <strong>Orden:</strong> {purchase.orderNumber}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#666', mb: 1 }}>
                        <strong>Fecha:</strong> {new Date(purchase.date).toLocaleDateString('es-CO')}
                      </Typography>

                      {/* Progress bar */}
                      <Typography variant="caption" sx={{ color: '#999', mb: 0.5, display: 'block' }}>
                        Progreso de entrega
                      </Typography>
                      <LinearProgress 
                        variant="determinate" 
                        value={purchase.progress}
                        sx={{
                          height: '6px',
                          borderRadius: '3px',
                          backgroundColor: '#e0e0e0',
                          '& .MuiLinearProgress-bar': {
                            backgroundColor: getStatusColor(purchase.status).bg,
                          },
                        }}
                      />
                    </Grid>

                    {/* Estado y precio */}
                    <Grid item xs={12} sm={3} sx={{ textAlign: { xs: 'left', sm: 'center' } }}>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1976d2', mb: 1 }}>
                        {purchase.price}
                      </Typography>
                      <Chip
                        icon={getStatusColor(purchase.status).icon}
                        label={purchase.status}
                        sx={{
                          backgroundColor: getStatusColor(purchase.status).bg,
                          color: 'white',
                          fontWeight: 'bold',
                        }}
                      />
                    </Grid>

                    {/* Acciones */}
                    <Grid item xs={12} sm={2} sx={{ textAlign: { xs: 'left', sm: 'right' } }}>
                      <Button
                        fullWidth
                        variant="outlined"
                        size="small"
                        onClick={() => handleViewDetails(purchase)}
                        sx={{
                          color: '#1976d2',
                          borderColor: '#1976d2',
                          mb: 1,
                          textTransform: 'none',
                        }}
                      >
                        Detalles
                      </Button>
                      <Button
                        fullWidth
                        variant="text"
                        size="small"
                        startIcon={<DownloadIcon />}
                        sx={{
                          color: '#666',
                          textTransform: 'none',
                        }}
                      >
                        Recibo
                      </Button>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Dialog de detalles */}
      <Dialog open={detailsOpen} onClose={handleCloseDetails} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ backgroundColor: '#003d82', color: '#ffd700', fontWeight: 'bold' }}>
          Detalles del Pedido
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          {selectedPurchase && (
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#003d82', mb: 2 }}>
                {selectedPurchase.product}
              </Typography>

              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" sx={{ color: '#999' }}>Número de Orden</Typography>
                <Typography variant="body1">{selectedPurchase.orderNumber}</Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" sx={{ color: '#999' }}>Transportista</Typography>
                <Typography variant="body1">{selectedPurchase.details.carrier}</Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" sx={{ color: '#999' }}>Número de Rastreo</Typography>
                <Typography variant="body1" sx={{ fontFamily: 'monospace', color: '#1976d2' }}>
                  {selectedPurchase.details.trackingNumber}
                </Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" sx={{ color: '#999' }}>Dirección de Entrega</Typography>
                <Typography variant="body1">{selectedPurchase.details.address}</Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" sx={{ color: '#999' }}>Entrega Estimada</Typography>
                <Typography variant="body1">
                  {new Date(selectedPurchase.details.estimatedDelivery).toLocaleDateString('es-CO')}
                </Typography>
              </Box>

              {selectedPurchase.details.deliveryDate && (
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" sx={{ color: '#999' }}>Fecha de Entrega</Typography>
                  <Typography variant="body1" sx={{ color: '#4caf50', fontWeight: 'bold' }}>
                    {new Date(selectedPurchase.details.deliveryDate).toLocaleDateString('es-CO')}
                  </Typography>
                </Box>
              )}

              <Box sx={{ mt: 3, p: 2, backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                  Total: {selectedPurchase.price}
                </Typography>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleCloseDetails}>Cerrar</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};