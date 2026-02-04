import { Container, Paper, Typography, Box, Grid, TextField, Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useState } from 'react';
import { Fade } from '@mui/material';
import ContactMailIcon from '@mui/icons-material/ContactMail';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const StyledPaper = styled(Paper)(({ theme }) => ({
  background: theme.palette.mode === 'dark'
    ? 'linear-gradient(135deg, rgba(30, 30, 30, 0.95) 0%, rgba(30, 30, 30, 0.9) 100%)'
    : 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.9) 100%)',
  borderRadius: '20px',
  padding: '3rem',
  boxShadow: theme.palette.mode === 'dark'
    ? '0 20px 60px rgba(0,0,0,0.5)'
    : '0 20px 60px rgba(102, 126, 234, 0.3)',
  marginBottom: '2rem',
}));

const ContactCard = styled(Box)(({ theme }) => ({
  background: theme.palette.mode === 'dark'
    ? 'rgba(102, 126, 234, 0.1)'
    : 'rgba(102, 126, 234, 0.05)',
  borderRadius: '16px',
  padding: '2rem',
  textAlign: 'center',
  transition: 'all 0.3s ease',
  border: `2px solid ${theme.palette.mode === 'dark' ? 'rgba(102, 126, 234, 0.3)' : 'rgba(102, 126, 234, 0.2)'}`,
  height: '100%',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)',
    borderColor: '#667eea',
  },
}));

const IconBox = styled(Box)({
  width: '60px',
  height: '60px',
  borderRadius: '50%',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto 1rem',
  boxShadow: '0 8px 20px rgba(102, 126, 234, 0.4)',
});

const GradientButton = styled(Button)({
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: '#fff',
  padding: '0.75rem 2rem',
  borderRadius: '12px',
  fontWeight: 600,
  textTransform: 'none',
  fontSize: '1rem',
  boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
  '&:hover': {
    background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
    boxShadow: '0 6px 20px rgba(102, 126, 234, 0.5)',
    transform: 'translateY(-2px)',
  },
  transition: 'all 0.3s ease',
});

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Fade in timeout={500}>
        <Box>
          <StyledPaper>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <ContactMailIcon sx={{ fontSize: 40, color: '#667eea', mr: 2 }} />
              <Typography variant="h3" sx={{ fontWeight: 800, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Contact Us
              </Typography>
            </Box>
            <Typography variant="body1" sx={{ fontSize: '1.1rem', lineHeight: 1.8, mb: 4, color: 'text.secondary' }}>
              Have questions or need assistance? We're here to help! Reach out to us through any of the following channels or fill out the contact form below.
            </Typography>

            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12} sm={6} md={3}>
                <ContactCard>
                  <IconBox>
                    <EmailIcon sx={{ fontSize: 30, color: '#fff' }} />
                  </IconBox>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                    Email
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    ankitaswains2501@gmail.com
                  </Typography>
                </ContactCard>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <ContactCard>
                  <IconBox>
                    <PhoneIcon sx={{ fontSize: 30, color: '#fff' }} />
                  </IconBox>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                    Phone
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    xxxxxxxxxx
                  </Typography>
                </ContactCard>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <ContactCard>
                  <IconBox>
                    <LocationOnIcon sx={{ fontSize: 30, color: '#fff' }} />
                  </IconBox>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                    Address
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Bengaluru, Karnataka, India
                  </Typography>
                </ContactCard>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <ContactCard>
                  <IconBox>
                    <ContactMailIcon sx={{ fontSize: 30, color: '#fff' }} />
                  </IconBox>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                    Business Hours
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Mon - Fri: 9 AM - 6 PM IST
                  </Typography>
                </ContactCard>
              </Grid>
            </Grid>

            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 4 }}>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
                Send us a Message
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Your Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Your Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    multiline
                    rows={6}
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12}>
                  <GradientButton type="submit" size="large">
                    Send Message
                  </GradientButton>
                </Grid>
              </Grid>
            </Box>
          </StyledPaper>
        </Box>
      </Fade>
    </Container>
  );
}
