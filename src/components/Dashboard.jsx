import { useState } from 'react';
import { Box, Tabs, Tab, Container, Fade } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useAppSelector } from '../redux/hooks';
import StatsCards from './StatsCards';
import Charts from './Charts';
import ProductTable from './ProductTable';
import WelcomeSection from './WelcomeSection';
import PerformanceCharts from './PerformanceCharts';
import TrendCharts from './TrendCharts';
import DashboardIcon from '@mui/icons-material/Dashboard';
import BarChartIcon from '@mui/icons-material/BarChart';
import ShowChartIcon from '@mui/icons-material/ShowChart';
import PieChartIcon from '@mui/icons-material/PieChart';

const StyledTabs = styled(Tabs)(({ theme }) => ({
  background: theme.palette.mode === 'dark'
    ? 'linear-gradient(135deg, rgba(30, 30, 30, 0.95) 0%, rgba(30, 30, 30, 0.9) 100%)'
    : 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.9) 100%)',
  borderRadius: '16px 16px 0 0',
  padding: '0.5rem 1rem',
  boxShadow: theme.palette.mode === 'dark'
    ? '0 4px 20px rgba(0,0,0,0.3)'
    : '0 4px 20px rgba(0,0,0,0.08)',
  '& .MuiTab-root': {
    minHeight: '64px',
    textTransform: 'none',
    fontSize: '1rem',
    fontWeight: 600,
    color: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.7)' : '#666',
    transition: 'all 0.3s ease',
    '&:hover': {
      color: '#667eea',
    },
    '&.Mui-selected': {
      color: '#667eea',
    },
  },
  '& .MuiTabs-indicator': {
    height: '4px',
    borderRadius: '2px',
    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
  },
}));

const TabPanel = styled(Box)(({ theme }) => ({
  background: theme.palette.mode === 'dark'
    ? 'linear-gradient(135deg, rgba(30, 30, 30, 0.95) 0%, rgba(30, 30, 30, 0.9) 100%)'
    : 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.9) 100%)',
  borderRadius: '0 0 16px 16px',
  padding: '2rem',
  boxShadow: theme.palette.mode === 'dark'
    ? '0 10px 40px rgba(0,0,0,0.3)'
    : '0 10px 40px rgba(0,0,0,0.1)',
  minHeight: '500px',
}));

function TabPanelContent({ children, value, index }) {
  return (
    <div role="tabpanel" hidden={value !== index} id={`tabpanel-${index}`} aria-labelledby={`tab-${index}`}>
      {value === index && (
        <Fade in={value === index} timeout={500}>
          <TabPanel>{children}</TabPanel>
        </Fade>
      )}
    </div>
  );
}

export default function Dashboard() {
  const [value, setValue] = useState(0);
  const products = useAppSelector((state) => state.products.items);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <WelcomeSection />
      <StatsCards />
      
      <Box sx={{ mt: 4 }}>
        <StyledTabs
          value={value}
          onChange={handleChange}
          variant="scrollable"
          scrollButtons="auto"
          aria-label="dashboard tabs"
        >
          <Tab icon={<DashboardIcon />} iconPosition="start" label="Overview Analytics" />
          <Tab icon={<BarChartIcon />} iconPosition="start" label="Performance Metrics" />
          <Tab icon={<ShowChartIcon />} iconPosition="start" label="Trend Analysis" />
          <Tab icon={<PieChartIcon />} iconPosition="start" label="Distribution View" />
        </StyledTabs>

        <TabPanelContent value={value} index={0}>
          <Box sx={{ mb: 4 }}>
            <Charts data={products} type="bar" title="Product Overview - Swipes, Purchases & Returns" />
          </Box>
          <Box>
            <ProductTable data={products} />
          </Box>
        </TabPanelContent>

        <TabPanelContent value={value} index={1}>
          <Box sx={{ mb: 4 }}>
            <PerformanceCharts data={products} type="conversion" />
          </Box>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
            <Box>
              <PerformanceCharts data={products} type="revenue" />
            </Box>
            <Box>
              <PerformanceCharts data={products} type="profit" />
            </Box>
          </Box>
        </TabPanelContent>

        <TabPanelContent value={value} index={2}>
          <Box sx={{ mb: 4 }}>
            <TrendCharts data={products} type="engagement" />
          </Box>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
            <Box>
              <TrendCharts data={products} type="growth" />
            </Box>
            <Box>
              <TrendCharts data={products} type="popularity" />
            </Box>
          </Box>
        </TabPanelContent>

        <TabPanelContent value={value} index={3}>
          <Box sx={{ mb: 4 }}>
            <Charts data={products} type="pie" />
          </Box>
          <Box>
            <Charts data={products} type="bar" />
          </Box>
        </TabPanelContent>
      </Box>
    </Container>
  );
}
