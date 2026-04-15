import React, { useState } from 'react';
import { Dialog, DialogContent, TextField, Button, Box, Typography, Alert, InputAdornment, IconButton } from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import StorefrontIcon from '@mui/icons-material/Storefront';

export const LoginModal = ({ open, onClose, onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      setError('Por favor completa todos los campos');
      return;
    }
    if (!email.includes('@')) {
      setError('Email inválido');
      return;
    }
    setError('');
    onLogin({ email, name: email.split('@')[0] });
    setEmail('');
    setPassword('');
    onClose();
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="sm" 
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '16px',
          overflow: 'hidden',
        }
      }}
    >
      {/* Header con gradiente */}
      <Box sx={{
        background: 'linear-gradient(135deg, #003d82 0%, #1976d2 100%)',
        color: 'white',
        p: 4,
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Elementos decorativos */}
        <Box sx={{
          position: 'absolute',
          top: -50,
          right: -50,
          width: 150,
          height: 150,
          background: 'rgba(255, 215, 0, 0.1)',
          borderRadius: '50%',
        }} />
        <Box sx={{
          position: 'absolute',
          bottom: -30,
          left: -30,
          width: 100,
          height: 100,
          background: 'rgba(255, 215, 0, 0.1)',
          borderRadius: '50%',
        }} />

        {/* Logo */}
        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 1,
          mb: 2,
          position: 'relative',
          zIndex: 1,
        }}>
          <StorefrontIcon sx={{ fontSize: 40, color: '#ffd700' }} />
          <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#ffd700' }}>
            TECHSTORE
          </Typography>
        </Box>

        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 1, position: 'relative', zIndex: 1 }}>
          Bienvenido
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.9, position: 'relative', zIndex: 1 }}>
          Inicia sesión para continuar comprando
        </Typography>
      </Box>

      {/* Contenido */}
      <DialogContent sx={{ pt: 4, pb: 3 }}>
        {error && (
          <Alert 
            severity="error" 
            sx={{ 
              mb: 3,
              backgroundColor: '#ffebee',
              color: '#c62828',
              borderLeft: '4px solid #c62828',
            }}
          >
            {error}
          </Alert>
        )}
        
        {/* Email */}
        <TextField
          fullWidth
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
          placeholder="tu@email.com"
          autoFocus
          margin="normal"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <EmailIcon sx={{ color: '#1976d2', mr: 1 }} />
              </InputAdornment>
            ),
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '10px',
              transition: 'all 0.3s ease',
              '&:hover fieldset': {
                borderColor: '#1976d2',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#003d82',
                boxShadow: '0 0 10px rgba(0, 61, 130, 0.2)',
              },
            },
          }}
        />
        
        {/* Contraseña */}
        <TextField
          fullWidth
          label="Contraseña"
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
          placeholder="Tu contraseña"
          margin="normal"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <LockIcon sx={{ color: '#1976d2', mr: 1 }} />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={handleClickShowPassword}
                  edge="end"
                  sx={{ color: '#1976d2' }}
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '10px',
              transition: 'all 0.3s ease',
              '&:hover fieldset': {
                borderColor: '#1976d2',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#003d82',
                boxShadow: '0 0 10px rgba(0, 61, 130, 0.2)',
              },
            },
          }}
        />

        {/* Texto de ayuda */}
        <Box sx={{ mt: 3, p: 2, backgroundColor: '#f0f7ff', borderRadius: '10px', borderLeft: '4px solid #1976d2' }}>
          <Typography variant="body2" sx={{ color: '#1976d2', fontWeight: '600', mb: 0.5 }}>
            💡 Modo Demo
          </Typography>
          <Typography variant="caption" sx={{ color: '#666' }}>
            Usa cualquier email y contraseña para probar la tienda
          </Typography>
        </Box>
      </DialogContent>

      {/* Botones */}
      <Box sx={{ p: 3, display: 'flex', gap: 2 }}>
        <Button 
          onClick={onClose}
          variant="outlined"
          fullWidth
          sx={{
            borderColor: '#1976d2',
            color: '#1976d2',
            fontWeight: '600',
            borderRadius: '10px',
            transition: 'all 0.3s ease',
            '&:hover': {
              backgroundColor: '#f0f7ff',
              borderColor: '#003d82',
              color: '#003d82',
            },
          }}
        >
          Cancelar
        </Button>
        <Button 
          onClick={handleLogin}
          variant="contained"
          fullWidth
          sx={{
            background: 'linear-gradient(135deg, #1976d2 0%, #003d82 100%)',
            color: '#ffd700',
            fontWeight: '600',
            borderRadius: '10px',
            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            boxShadow: '0 4px 15px rgba(25, 118, 210, 0.3)',
            '&:hover': {
              transform: 'translateY(-3px)',
              boxShadow: '0 8px 25px rgba(25, 118, 210, 0.5)',
            },
            '&:active': {
              transform: 'translateY(-1px)',
            },
          }}
        >
          Ingresar
        </Button>
      </Box>
    </Dialog>
  );
};