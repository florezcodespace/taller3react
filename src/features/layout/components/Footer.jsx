import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Link,
  Grid,
  IconButton,
  Divider,
  TextField,
  Button,
  Stack,
} from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const currentYear = new Date().getFullYear();

  return (
    <Box sx={{ backgroundColor: '#111a2f', color: 'white', mt: 'auto' }}>
      <Container maxWidth="xl" sx={{ py: { xs: 5, md: 7 } }}>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#ffd700', mb: 2 }}>
              TECHSTORE
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.8, mb: 2 }}>
              Tecnologia premium, garantia oficial y soporte rapido para que compres con confianza.
            </Typography>
            <Stack direction="row" spacing={0.5}>
              {[FacebookIcon, TwitterIcon, LinkedInIcon, InstagramIcon].map((Icon, idx) => (
                <IconButton key={idx} size="small" sx={{ color: '#ffd700' }}>
                  <Icon fontSize="small" />
                </IconButton>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#ffd700', mb: 2 }}>
              Enlaces rapidos
            </Typography>
            <Stack spacing={1}>
              {['Inicio', 'Productos', 'Ofertas', 'Politicas'].map((item) => (
                <Link
                  key={item}
                  href="#"
                  underline="none"
                  sx={{ color: 'rgba(255,255,255,0.75)', '&:hover': { color: '#ffd700' } }}
                >
                  {item}
                </Link>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#ffd700', mb: 2 }}>
              Contacto
            </Typography>
            <Stack spacing={1.5}>
              <Stack direction="row" spacing={1} alignItems="center">
                <EmailIcon sx={{ color: '#ffd700', fontSize: 20 }} />
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)' }}>info@techstore.com</Typography>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                <PhoneIcon sx={{ color: '#ffd700', fontSize: 20 }} />
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)' }}>+57 300 123 4567</Typography>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                <LocationOnIcon sx={{ color: '#ffd700', fontSize: 20 }} />
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)' }}>Bogota, Colombia</Typography>
              </Stack>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#ffd700', mb: 2 }}>
              Newsletter
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)', mb: 2 }}>
              Recibe novedades y promociones exclusivas.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row', md: 'column' }} spacing={1}>
              <TextField
                size="small"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    bgcolor: 'rgba(255,255,255,0.08)',
                    color: '#fff',
                    '& fieldset': { borderColor: 'rgba(255,255,255,0.2)' },
                    '&:hover fieldset': { borderColor: '#ffd700' },
                  },
                }}
              />
              <Button variant="contained" endIcon={<ArrowForwardIcon />} sx={{ bgcolor: '#ffd700', color: '#003d82', fontWeight: 700 }}>
                Suscribirme
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </Container>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.12)' }} />

      <Container maxWidth="xl" sx={{ py: 3 }}>
        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="body2" sx={{ color: '#ffd700', fontWeight: 700 }}>Metodos de pago</Typography>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.75)' }}>Visa, MasterCard, Transferencia</Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="body2" sx={{ color: '#ffd700', fontWeight: 700 }}>Envios nacionales</Typography>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.75)' }}>Entregas de 1 a 3 dias habiles</Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="body2" sx={{ color: '#ffd700', fontWeight: 700 }}>Garantia oficial</Typography>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.75)' }}>Soporte y respaldo en cada compra</Typography>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.12)', my: 2 }} />

        <Typography variant="body2" sx={{ textAlign: 'center', color: 'rgba(255,255,255,0.6)' }}>
          {`© ${currentYear} TECHSTORE. Todos los derechos reservados.`}
        </Typography>
      </Container>
    </Box>
  );
};