import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Box, Snackbar, Alert } from '@mui/material';
import { Header } from './features/layout/components/Header.jsx';
import { Footer } from './features/layout/components/Footer.jsx';
import { Home } from './features/layout/components/Home.jsx';
import { Content } from './features/layout/components/Content.jsx';
import { MyAccount } from './features/auth/components/Myaccount.jsx';
import { Mybuys } from './features/auth/components/Mybuys.jsx';
import { Myfavorites } from './features/auth/components/Myfavorites.jsx';
import { Cart } from './features/layout/components/Cart.jsx';

function App() {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('home');
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);
  const [notification, setNotification] = useState({ open: false, severity: 'success', message: '' });

  useEffect(() => {
    const storedFavorites = localStorage.getItem('favorites');
    const storedCart = localStorage.getItem('cart');

    if (storedFavorites) {
      setFavorites(JSON.parse(storedFavorites));
    }

    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const showNotification = useCallback((message, severity = 'success') => {
    setNotification({ open: true, severity, message });
  }, []);

  const addToCart = useCallback((product) => {
    setCart((prevCart) => {
      const exists = prevCart.find((item) => item.id === product.id);
      if (exists) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });

    showNotification(`${product.nombre} agregado al carrito`);
  }, [showNotification]);

  const headerRef = useRef(null);

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentPage('myaccount');
    showNotification(`Bienvenido, ${userData.name}`);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('home');
    showNotification('Sesion cerrada', 'info');
  };

  const handleNavigate = (page) => {
    if (page === 'myaccount' || page === 'mybuys' || page === 'myfavorites') {
      if (!user) {
        showNotification('Debes iniciar sesion primero', 'warning');
        return;
      }
    }

    setCurrentPage(page);
  };

  const toggleFavorite = (product) => {
    const exists = favorites.find((fav) => fav.id === product.id);
    if (exists) {
      setFavorites(favorites.filter((fav) => fav.id !== product.id));
      return;
    }

    setFavorites([...favorites, product]);
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter((item) => item.id !== productId));
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(cart.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      ));
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }} ref={headerRef}>
      <Header
        user={user}
        onLogin={handleLogin}
        onLogout={handleLogout}
        onNavigate={handleNavigate}
        cartCount={cart.reduce((count, item) => count + item.quantity, 0)}
      />

      <Box component="main" sx={{ flex: 1 }}>
        {currentPage === 'myaccount' && user ? (
          <MyAccount user={user} onLogout={handleLogout} favorites={favorites} toggleFavorite={toggleFavorite} />
        ) : currentPage === 'mybuys' && user ? (
          <Mybuys user={user} />
        ) : currentPage === 'myfavorites' && user ? (
          <Myfavorites favorites={favorites} toggleFavorite={toggleFavorite} addToCart={addToCart} />
        ) : currentPage === 'cart' ? (
          <Cart cart={cart} removeFromCart={removeFromCart} updateCartQuantity={updateCartQuantity} />
        ) : currentPage === 'home' ? (
          <>
            <Home />
            <Content favorites={favorites} toggleFavorite={toggleFavorite} addToCart={addToCart} />
          </>
        ) : (
          <Content favorites={favorites} toggleFavorite={toggleFavorite} addToCart={addToCart} />
        )}
      </Box>

      <Footer />

      <Snackbar
        open={notification.open}
        autoHideDuration={3000}
        onClose={() => setNotification((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={() => setNotification((prev) => ({ ...prev, open: false }))}
          severity={notification.severity}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {notification.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default App;