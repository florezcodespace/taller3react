import React, { useMemo, useState } from 'react';
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Box,
  TextField,
  Chip,
  Paper,
  Slider,
  FormControlLabel,
  Checkbox,
  Rating,
  InputAdornment,
  Stack,
  IconButton,
  Drawer,
  Divider,
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import SearchIcon from '@mui/icons-material/Search';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import PhoneIcon from '@mui/icons-material/Phone';
import LaptopIcon from '@mui/icons-material/Laptop';
import TabletIcon from '@mui/icons-material/Tablet';
import HeadphonesIcon from '@mui/icons-material/Headphones';
import StorefrontIcon from '@mui/icons-material/Storefront';
import HistoryIcon from '@mui/icons-material/History';
import FilterListIcon from '@mui/icons-material/FilterList';
import RestartAltIcon from '@mui/icons-material/RestartAlt';

export const Content = ({ favorites, toggleFavorite, addToCart }) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [priceRange, setPriceRange] = useState([0, 8000000]);
  const [minRating, setMinRating] = useState(0);
  const [freeShipping, setFreeShipping] = useState(false);
  const [searchHistory, setSearchHistory] = useState(['iPhone', 'Laptop', 'Tablets']);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const categorias = [
    { id: 'todos', label: 'Todos', icon: <StorefrontIcon /> },
    { id: 'celulares', label: 'Celulares', icon: <PhoneIcon /> },
    { id: 'laptops', label: 'Laptops', icon: <LaptopIcon /> },
    { id: 'tablets', label: 'Tablets', icon: <TabletIcon /> },
    { id: 'accesorios', label: 'Accesorios', icon: <HeadphonesIcon /> },
  ];

  const productos = [
    { id: 1, nombre: 'iPhone 15 Pro', precio: '$3,999,000', imagen: '/img/iphone-15-pro.jpg', categoria: 'celulares', rating: 4.8, shipping: true },
    { id: 2, nombre: 'Samsung Galaxy S24', precio: '$3,599,000', imagen: '/img/samsung-galaxy-s24.jpg', categoria: 'celulares', rating: 4.6, shipping: true },
    { id: 3, nombre: 'Laptop Dell XPS', precio: '$5,199,000', imagen: '/img/dell-xps-laptop.jpg', categoria: 'laptops', rating: 4.7, shipping: false },
    { id: 4, nombre: 'MacBook Pro', precio: '$7,999,000', imagen: '/img/macbook-pro.jpg', categoria: 'laptops', rating: 4.9, shipping: false },
    { id: 5, nombre: 'AirPods Pro', precio: '$999,000', imagen: '/img/airpods-pro.jpg', categoria: 'accesorios', rating: 4.5, shipping: true },
    { id: 6, nombre: 'Samsung Galaxy Tab', precio: '$2,399,000', imagen: '/img/samsung-galaxy-tab.jpg', categoria: 'tablets', rating: 4.4, shipping: true },
    { id: 7, nombre: 'iPad Pro', precio: '$4,399,000', imagen: '/img/ipad-pro.jpg', categoria: 'tablets', rating: 4.8, shipping: false },
    { id: 8, nombre: 'Sony WH-1000XM5', precio: '$1,599,000', imagen: '/img/sony-headphones.jpg', categoria: 'accesorios', rating: 4.7, shipping: true },
    { id: 9, nombre: 'Google Pixel 8', precio: '$3,199,000', imagen: '/img/google-pixel-8.jpg', categoria: 'celulares', rating: 4.5, shipping: true },
    { id: 10, nombre: 'ASUS VivoBook', precio: '$2,599,000', imagen: '/img/asus-vivobook.jpg', categoria: 'laptops', rating: 4.3, shipping: true },
    { id: 11, nombre: 'Apple Watch', precio: '$1,599,000', imagen: '/img/apple-watch.jpg', categoria: 'accesorios', rating: 4.6, shipping: true },
    { id: 12, nombre: 'OnePlus 12', precio: '$3,199,000', imagen: '/img/oneplus-12.jpg', categoria: 'celulares', rating: 4.4, shipping: true },
  ];

  const productosFiltrados = useMemo(() => {
    return productos.filter((p) => {
      const matchSearch = p.nombre.toLowerCase().includes(search.toLowerCase());
      const matchCategory = selectedCategory === 'todos' || p.categoria === selectedCategory;
      const precio = parseInt(p.precio.replace(/[^\d]/g, ''), 10);
      const matchPrice = precio >= priceRange[0] && precio <= priceRange[1];
      const matchRating = p.rating >= minRating;
      const matchShipping = !freeShipping || p.shipping;

      return matchSearch && matchCategory && matchPrice && matchRating && matchShipping;
    });
  }, [productos, search, selectedCategory, priceRange, minRating, freeShipping]);

  const handleSearch = () => {
    if (search.trim() && !searchHistory.includes(search)) {
      setSearchHistory([search, ...searchHistory.slice(0, 4)]);
    }
  };

  const isFavorite = (productId) => favorites.some((fav) => fav.id === productId);

  const formatPrice = (price) => `${(price / 1000000).toFixed(1)}M`;

  const resetFilters = () => {
    setSelectedCategory('todos');
    setPriceRange([0, 8000000]);
    setMinRating(0);
    setFreeShipping(false);
    setSearch('');
  };

  const FiltersPanel = (
    <Stack spacing={2.5}>
      <Paper sx={{ p: 2.5, borderRadius: 2.5 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#003d82', mb: 1.5 }}>
          Categorias
        </Typography>
        <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
          {categorias.map((cat) => (
            <Chip
              key={cat.id}
              icon={cat.icon}
              label={cat.label}
              clickable
              color={selectedCategory === cat.id ? 'primary' : 'default'}
              onClick={() => setSelectedCategory(cat.id)}
              sx={{ borderRadius: 2 }}
            />
          ))}
        </Stack>
      </Paper>

      <Paper sx={{ p: 2.5, borderRadius: 2.5 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#003d82', mb: 1.5 }}>
          Rango de precio
        </Typography>
        <Slider
          value={priceRange}
          onChange={(_, newValue) => setPriceRange(newValue)}
          min={0}
          max={8000000}
          step={500000}
          valueLabelDisplay="auto"
          valueLabelFormat={(value) => `$${formatPrice(value)}`}
        />
        <Stack direction="row" justifyContent="space-between" sx={{ mt: 1.5 }}>
          <Chip label={`$${formatPrice(priceRange[0])}`} />
          <Chip label={`$${formatPrice(priceRange[1])}`} />
        </Stack>
      </Paper>

      <Paper sx={{ p: 2.5, borderRadius: 2.5 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#003d82', mb: 1.5 }}>
          Calificacion minima
        </Typography>
        <Rating value={minRating} onChange={(_, newValue) => setMinRating(newValue || 0)} precision={0.5} />

        <FormControlLabel
          sx={{ mt: 1 }}
          control={<Checkbox checked={freeShipping} onChange={(e) => setFreeShipping(e.target.checked)} />}
          label={<Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><LocalShippingIcon fontSize="small" />Solo envio gratis</Box>}
        />
      </Paper>

      <Paper sx={{ p: 2.5, borderRadius: 2.5 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#003d82', mb: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
          <HistoryIcon fontSize="small" />Busquedas recientes
        </Typography>
        <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
          {searchHistory.map((item) => (
            <Chip key={item} label={item} onClick={() => setSearch(item)} clickable />
          ))}
        </Stack>
      </Paper>

      <Button variant="outlined" startIcon={<RestartAltIcon />} onClick={resetFilters}>
        Limpiar filtros
      </Button>
    </Stack>
  );

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #f7f9fc 0%, #eef4fb 100%)',
        py: 4,
        mt: 2,
      }}
    >
      <Container maxWidth="xl">
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mb: 3 }}>
          <TextField
            fullWidth
            placeholder="Buscar productos"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onBlur={handleSearch}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="primary" />
                </InputAdornment>
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                backgroundColor: '#fff',
                borderRadius: 2.5,
              },
            }}
          />

          <Button
            variant="outlined"
            startIcon={<FilterListIcon />}
            onClick={() => setMobileFiltersOpen(true)}
            sx={{ display: { xs: 'inline-flex', md: 'none' }, minWidth: 180 }}
          >
            Filtros
          </Button>
        </Stack>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '300px 1fr' }, gap: 3 }}>
          <Box sx={{ display: { xs: 'none', md: 'block' } }}>{FiltersPanel}</Box>

          <Box>
            <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} sx={{ mb: 2.5 }}>
              <Typography variant="h5" sx={{ fontWeight: 800, color: '#003d82' }}>
                {selectedCategory === 'todos'
                  ? 'Catalogo completo'
                  : categorias.find((c) => c.id === selectedCategory)?.label}
              </Typography>

              <Chip
                color="primary"
                label={`${productosFiltrados.length} resultados`}
                sx={{ fontWeight: 700 }}
              />
            </Stack>

            <Grid container spacing={2.5}>
              {productosFiltrados.map((producto) => (
                <Grid key={producto.id} size={{ xs: 12, sm: 6, lg: 4 }}>
                  <Card
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      borderRadius: 3,
                      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                      '&:hover': {
                        transform: 'translateY(-6px)',
                        boxShadow: '0 14px 28px rgba(0, 61, 130, 0.18)',
                      },
                    }}
                  >
                    <Box sx={{ position: 'relative' }}>
                      <CardMedia component="img" height="220" image={producto.imagen} alt={producto.nombre} sx={{ objectFit: 'cover' }} />

                      <Chip
                        size="small"
                        label={producto.categoria}
                        sx={{
                          position: 'absolute',
                          top: 10,
                          left: 10,
                          bgcolor: 'rgba(0, 61, 130, 0.9)',
                          color: '#fff',
                          textTransform: 'capitalize',
                        }}
                      />

                      {producto.shipping && (
                        <Chip
                          size="small"
                          icon={<LocalShippingIcon />}
                          label="Envio gratis"
                          sx={{
                            position: 'absolute',
                            bottom: 10,
                            left: 10,
                            bgcolor: '#4caf50',
                            color: '#fff',
                          }}
                        />
                      )}
                    </Box>

                    <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
                      <Stack direction="row" justifyContent="space-between" spacing={1}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#003d82' }}>
                          {producto.nombre}
                        </Typography>
                        <IconButton size="small" onClick={() => toggleFavorite(producto)}>
                          {isFavorite(producto.id) ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon />}
                        </IconButton>
                      </Stack>

                      <Rating value={producto.rating} precision={0.1} readOnly size="small" />

                      <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main', mt: 'auto' }}>
                        {producto.precio}
                      </Typography>
                    </CardContent>

                    <Box sx={{ p: 2, pt: 0 }}>
                      <Button fullWidth variant="contained" startIcon={<ShoppingCartIcon />} onClick={() => addToCart(producto)}>
                        Agregar al carrito
                      </Button>
                    </Box>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {productosFiltrados.length === 0 && (
              <Paper sx={{ p: 5, borderRadius: 3, textAlign: 'center' }}>
                <Typography variant="h6" sx={{ color: 'text.secondary', mb: 1 }}>
                  No encontramos productos con esos filtros.
                </Typography>
                <Button variant="outlined" onClick={resetFilters}>
                  Limpiar filtros
                </Button>
              </Paper>
            )}
          </Box>
        </Box>
      </Container>

      <Drawer anchor="right" open={mobileFiltersOpen} onClose={() => setMobileFiltersOpen(false)}>
        <Box sx={{ width: 320, p: 2.5 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Filtros
            </Typography>
            <Button onClick={() => setMobileFiltersOpen(false)}>Cerrar</Button>
          </Stack>
          <Divider sx={{ mb: 2 }} />
          {FiltersPanel}
        </Box>
      </Drawer>
    </Box>
  );
};