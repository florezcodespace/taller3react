import React, { useState, useEffect } from 'react';
import { Box, IconButton, Typography, Container, Stack, Button } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import GitHubIcon from '@mui/icons-material/GitHub';

const REPO_URL = 'https://github.com/florezcodespace/taller3react.git';

export const Home = () => {
  const [currentBanner, setCurrentBanner] = useState(0);

  const banners = [
    { id: 1, image: '/img/banner-1.jpg', title: 'Nuevos Productos', subtitle: 'Descubre la ultima tecnologia' },
    { id: 2, image: '/img/banner-2.jpg', title: 'Ofertas Especiales', subtitle: 'Descuentos hasta 40%' },
    { id: 3, image: '/img/banner-3.jpg', title: 'Envios Gratis', subtitle: 'A toda Colombia' },
    { id: 4, image: '/img/banner-4.jpg', title: 'Garantia Oficial', subtitle: 'Productos 100% originales' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [banners.length]);

  const nextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % banners.length);
  };

  const prevBanner = () => {
    setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length);
  };

  return (
    <Box sx={{ width: '100%', mt: 8 }}>
      <Box
        sx={{
          width: '100%',
          height: { xs: '320px', sm: '420px', md: '560px' },
          position: 'relative',
          overflow: 'hidden',
          backgroundImage: `url(${banners[currentBanner].image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transition: 'background-image 0.8s ease-in-out',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(135deg, rgba(0, 30, 70, 0.55) 0%, rgba(25, 118, 210, 0.35) 100%)',
            zIndex: 2,
          }}
        />

        <Container
          maxWidth="lg"
          sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'flex-start',
            position: 'relative',
            zIndex: 3,
            color: 'white',
          }}
        >
          <Typography
            variant="h2"
            sx={{
              fontWeight: 800,
              mb: 2,
              fontSize: { xs: '30px', sm: '44px', md: '60px' },
              textShadow: '0 4px 12px rgba(0, 0, 0, 0.5)',
            }}
          >
            {banners[currentBanner].title}
          </Typography>

          <Typography
            variant="h5"
            sx={{
              mb: 3,
              fontSize: { xs: '16px', sm: '20px', md: '24px' },
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.5)',
              opacity: 0.95,
            }}
          >
            {banners[currentBanner].subtitle}
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
            <Button
              variant="contained"
              sx={{
                backgroundColor: '#ffd700',
                color: '#003d82',
                fontWeight: 800,
                px: 3,
                '&:hover': { backgroundColor: '#ffed4e' },
              }}
            >
              Ver Productos
            </Button>

            <Button
              variant="outlined"
              startIcon={<GitHubIcon />}
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              sx={{
                borderColor: 'rgba(255,255,255,0.8)',
                color: 'white',
                fontWeight: 700,
                px: 2.5,
                '&:hover': {
                  borderColor: '#ffd700',
                  color: '#ffd700',
                  backgroundColor: 'rgba(255,255,255,0.08)',
                },
              }}
            >
              Ver Repositorio GitHub
            </Button>
          </Stack>
        </Container>

        <IconButton
          onClick={prevBanner}
          sx={{
            position: 'absolute',
            left: { xs: 10, md: 30 },
            top: '50%',
            transform: 'translateY(-50%)',
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            color: '#ffd700',
            zIndex: 10,
            width: { xs: 44, md: 56 },
            height: { xs: 44, md: 56 },
            '&:hover': {
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              transform: 'translateY(-50%) scale(1.07)',
            },
          }}
        >
          <ArrowBackIcon sx={{ fontSize: { xs: 24, md: 32 } }} />
        </IconButton>

        <IconButton
          onClick={nextBanner}
          sx={{
            position: 'absolute',
            right: { xs: 10, md: 30 },
            top: '50%',
            transform: 'translateY(-50%)',
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            color: '#ffd700',
            zIndex: 10,
            width: { xs: 44, md: 56 },
            height: { xs: 44, md: 56 },
            '&:hover': {
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              transform: 'translateY(-50%) scale(1.07)',
            },
          }}
        >
          <ArrowForwardIcon sx={{ fontSize: { xs: 24, md: 32 } }} />
        </IconButton>

        <Box
          sx={{
            position: 'absolute',
            bottom: { xs: 14, md: 28 },
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: 1.2,
            zIndex: 10,
          }}
        >
          {banners.map((_, idx) => (
            <Box
              key={idx}
              onClick={() => setCurrentBanner(idx)}
              sx={{
                width: currentBanner === idx ? 30 : 10,
                height: 10,
                borderRadius: '10px',
                backgroundColor: currentBanner === idx ? '#ffd700' : 'rgba(255, 255, 255, 0.65)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
};
