import { Grid, Card, CardContent, Typography, Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useAppSelector } from '../redux/hooks';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import StarIcon from '@mui/icons-material/Star';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';

const StyledCard = styled(Card)(({ theme, gradient }) => ({
  background: gradient,
  borderRadius: '16px',
  padding: '1.5rem',
  boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 20px 60px rgba(0,0,0,0.25)',
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    right: 0,
    width: '100px',
    height: '100px',
    background: 'rgba(255,255,255,0.1)',
    borderRadius: '50%',
    transform: 'translate(30px, -30px)',
  },
}));

const IconBox = styled(Box)({
  width: '60px',
  height: '60px',
  borderRadius: '12px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'rgba(255,255,255,0.2)',
  backdropFilter: 'blur(10px)',
  marginBottom: '1rem',
});

const gradients = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
];

export default function StatsCards() {
  const products = useAppSelector((state) => state.products.items);
  
  const avgEngagementScore = products.length > 0 
    ? (products.reduce((sum, p) => sum + (p.engagementScore || 0), 0) / products.length).toFixed(1)
    : 0;
  const totalPurchases = products.reduce((sum, p) => sum + p.purchases, 0);
  const totalSwipes = products.reduce((sum, p) => sum + p.swipes, 0);
  const avgRating = products.length > 0 
    ? (products.reduce((sum, p) => sum + p.rating, 0) / products.length).toFixed(1)
    : 0;
  const totalSalesAmount = products.reduce((sum, p) => sum + ((p.engagementScore || 0) * p.purchases), 0);

  const stats = [
    { label: 'Avg Engagement Score', value: avgEngagementScore, icon: <EmojiEventsIcon />, gradient: gradients[0] },
    { label: 'Total Purchases', value: totalPurchases.toLocaleString(), icon: <ShoppingCartIcon />, gradient: gradients[1] },
    { label: 'Total Swipes', value: totalSwipes.toLocaleString(), icon: <TrendingUpIcon />, gradient: gradients[2] },
    { label: 'Avg Rating', value: avgRating, icon: <StarIcon />, gradient: gradients[3] },
    { label: 'Total Sales Amount', value: `₹${(totalSalesAmount / 1000).toFixed(1)}K`, icon: <AttachMoneyIcon />, gradient: gradients[4] },
  ];

  return (
    <Grid container spacing={3} sx={{ mb: 4 }}>
      {stats.map((stat, index) => (
        <Grid item xs={12} sm={6} md={2.4} key={index}>
          <StyledCard gradient={stat.gradient}>
            <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
              <IconBox>
                {stat.icon}
              </IconBox>
              <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                {stat.value}
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)', fontWeight: 500 }}>
                {stat.label}
              </Typography>
            </CardContent>
          </StyledCard>
        </Grid>
      ))}
    </Grid>
  );
}
