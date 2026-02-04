import { Container, Paper, Typography, Box, Grid } from '@mui/material';
import { styled } from '@mui/material/styles';
import { Fade } from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import SecurityIcon from '@mui/icons-material/Security';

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

const FeatureCard = styled(Box)(({ theme }) => ({
  background: theme.palette.mode === 'dark'
    ? 'rgba(102, 126, 234, 0.1)'
    : 'rgba(102, 126, 234, 0.05)',
  borderRadius: '16px',
  padding: '2rem',
  textAlign: 'center',
  transition: 'all 0.3s ease',
  border: `2px solid ${theme.palette.mode === 'dark' ? 'rgba(102, 126, 234, 0.3)' : 'rgba(102, 126, 234, 0.2)'}`,
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)',
    borderColor: '#667eea',
  },
}));

const IconBox = styled(Box)({
  width: '80px',
  height: '80px',
  borderRadius: '50%',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto 1.5rem',
  boxShadow: '0 8px 20px rgba(102, 126, 234, 0.4)',
});

export default function About() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Fade in timeout={500}>
        <Box>
          <StyledPaper>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <InfoIcon sx={{ fontSize: 40, color: '#667eea', mr: 2 }} />
              <Typography variant="h3" sx={{ fontWeight: 800, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                About NexaSight Dashboard
              </Typography>
            </Box>
            <Typography variant="body1" sx={{ fontSize: '1.1rem', lineHeight: 1.8, mb: 3, color: 'text.secondary' }}>
              NexaSight Dashboard is a comprehensive analytics platform designed to provide real-time insights into your business performance. 
              Built with cutting-edge technology, our dashboard empowers you to make data-driven decisions with confidence.
            </Typography>
            <Typography variant="body1" sx={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'text.secondary' }}>
              Our platform offers advanced data visualization, interactive charts, and detailed analytics to help you understand your business metrics 
              at a glance. With a user-friendly interface and powerful features, NexaSight Dashboard is your gateway to business intelligence.
            </Typography>
          </StyledPaper>

          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <FeatureCard>
                <IconBox>
                  <DashboardIcon sx={{ fontSize: 40, color: '#fff' }} />
                </IconBox>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                  Real-Time Analytics
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Get instant access to your business metrics with real-time data updates and live dashboards.
                </Typography>
              </FeatureCard>
            </Grid>
            <Grid item xs={12} md={4}>
              <FeatureCard>
                <IconBox>
                  <AnalyticsIcon sx={{ fontSize: 40, color: '#fff' }} />
                </IconBox>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                  Advanced Visualizations
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Explore your data through interactive charts, graphs, and visual representations for better insights.
                </Typography>
              </FeatureCard>
            </Grid>
            <Grid item xs={12} md={4}>
              <FeatureCard>
                <IconBox>
                  <SecurityIcon sx={{ fontSize: 40, color: '#fff' }} />
                </IconBox>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                  Secure & Reliable
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Your data is protected with enterprise-grade security and reliable infrastructure.
                </Typography>
              </FeatureCard>
            </Grid>
          </Grid>
        </Box>
      </Fade>
    </Container>
  );
}
