import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  IconButton,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Badge,
  Button,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  InputAdornment,
  Stack,
  Divider,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import SearchIcon from '@mui/icons-material/Search';
import StorefrontIcon from '@mui/icons-material/Storefront';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { LoginModal } from './LoginModal';

export const Header = ({ user, onLogin, onLogout, onNavigate, cartCount }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);

  const navItems = [
    { label: 'Inicio', id: 'home' },
    { label: 'Productos', id: 'productos' },
    { label: 'Ofertas', id: 'ofertas' },
    { label: 'Contacto', id: 'contacto' },
  ];

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogoutClick = () => {
    onLogout();
    handleMenuClose();
    setMobileOpen(false);
  };

  const handleSearch = () => {
    if (searchValue.trim()) {
      onNavigate('productos');
      setSearchOpen(false);
      setSearchValue('');
    }
  };

  const handleNavClick = (id) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          background: 'linear-gradient(135deg, #003d82 0%, #1976d2 100%)',
          zIndex: 1300,
          boxShadow: '0 8px 24px rgba(0, 61, 130, 0.25)',
          backdropFilter: 'blur(8px)',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', py: 1 }}>
            <Box
              onClick={() => handleNavClick('home')}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                '&:hover': {
                  transform: 'translateY(-1px)',
                },
              }}
            >
              <StorefrontIcon sx={{ color: '#ffd700', fontSize: '30px' }} />
              <Typography
                sx={{
                  fontWeight: 800,
                  color: '#ffd700',
                  fontSize: { xs: '15px', md: '22px' },
                  letterSpacing: 1.8,
                }}
              >
                TECHSTORE
              </Typography>
            </Box>

            <Stack direction="row" spacing={3} sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center' }}>
              {navItems.map((item) => (
                <Typography
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  sx={{
                    color: 'white',
                    cursor: 'pointer',
                    position: 'relative',
                    fontWeight: 600,
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      left: 0,
                      bottom: -5,
                      width: 0,
                      height: 3,
                      borderRadius: 999,
                      backgroundColor: '#ffd700',
                      transition: 'width 0.2s ease',
                    },
                    '&:hover': {
                      color: '#ffd700',
                    },
                    '&:hover::after': {
                      width: '100%',
                    },
                  }}
                >
                  {item.label}
                </Typography>
              ))}
            </Stack>

            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <IconButton onClick={() => setSearchOpen(true)} sx={{ color: '#ffd700' }}>
                <SearchIcon />
              </IconButton>

              <IconButton onClick={() => handleNavClick('cart')} sx={{ color: '#ffd700' }}>
                <Badge badgeContent={cartCount} color="error">
                  <ShoppingCartIcon />
                </Badge>
              </IconButton>

              <Box sx={{ display: { xs: 'none', md: 'block' } }}>
                {user ? (
                  <>
                    <Button
                      onClick={handleMenuOpen}
                      sx={{ color: '#ffd700', textTransform: 'none', fontWeight: 700 }}
                      startIcon={<AccountCircleIcon />}
                    >
                      {user.name}
                    </Button>
                    <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                      <MenuItem onClick={() => { handleNavClick('myaccount'); handleMenuClose(); }}>Mi cuenta</MenuItem>
                      <MenuItem onClick={() => { handleNavClick('mybuys'); handleMenuClose(); }}>Mis compras</MenuItem>
                      <MenuItem onClick={() => { handleNavClick('myfavorites'); handleMenuClose(); }}>Mis favoritos</MenuItem>
                      <Divider />
                      <MenuItem onClick={handleLogoutClick}>Cerrar sesion</MenuItem>
                    </Menu>
                  </>
                ) : (
                  <Button
                    variant="contained"
                    onClick={() => setLoginOpen(true)}
                    sx={{
                      backgroundColor: '#ffd700',
                      color: '#003d82',
                      textTransform: 'none',
                      fontWeight: 700,
                      '&:hover': { backgroundColor: '#ffed4e' },
                    }}
                  >
                    Ingresar
                  </Button>
                )}
              </Box>

              <IconButton sx={{ color: '#ffd700', display: { xs: 'inline-flex', md: 'none' } }} onClick={() => setMobileOpen(true)}>
                <MenuIcon />
              </IconButton>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer anchor="right" open={mobileOpen} onClose={() => setMobileOpen(false)}>
        <Box sx={{ width: 300, p: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#003d82' }}>
              Menu
            </Typography>
            <IconButton onClick={() => setMobileOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>

          <List>
            {navItems.map((item) => (
              <ListItem key={item.id} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  onClick={() => handleNavClick(item.id)}
                  sx={{ borderRadius: 2 }}
                >
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>

          <Divider sx={{ my: 2 }} />

          {user ? (
            <Stack spacing={1.2}>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Sesion: {user.name}
              </Typography>
              <Button fullWidth variant="outlined" onClick={() => handleNavClick('myaccount')}>Mi cuenta</Button>
              <Button fullWidth variant="outlined" onClick={() => handleNavClick('mybuys')}>Mis compras</Button>
              <Button fullWidth variant="outlined" onClick={() => handleNavClick('myfavorites')}>Mis favoritos</Button>
              <Button fullWidth color="error" variant="contained" onClick={handleLogoutClick}>Cerrar sesion</Button>
            </Stack>
          ) : (
            <Button fullWidth variant="contained" onClick={() => { setLoginOpen(true); setMobileOpen(false); }}>
              Ingresar
            </Button>
          )}
        </Box>
      </Drawer>

      <Dialog open={searchOpen} onClose={() => setSearchOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>Buscar producto</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            placeholder="Escribe un producto o categoria"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            autoFocus
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
        </DialogContent>
      </Dialog>

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} onLogin={onLogin} />
    </>
  );
};