import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Paper, Typography, Box, useTheme } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useMemo } from 'react';

const StyledPaper = styled(Paper)(({ theme }) => ({
  background: theme.palette.mode === 'dark'
    ? 'linear-gradient(135deg, rgba(30, 30, 30, 0.95) 0%, rgba(30, 30, 30, 0.9) 100%)'
    : 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.9) 100%)',
  borderRadius: '20px',
  padding: '2rem',
  boxShadow: theme.palette.mode === 'dark'
    ? '0 10px 40px rgba(0,0,0,0.3)'
    : '0 10px 40px rgba(0,0,0,0.1)',
  transition: 'all 0.3s ease',
  '&:hover': {
    boxShadow: theme.palette.mode === 'dark'
      ? '0 20px 60px rgba(0,0,0,0.5)'
      : '0 20px 60px rgba(0,0,0,0.15)',
    transform: 'translateY(-4px)',
  },
}));

export default function PerformanceCharts({ data, type }) {
  const theme = useTheme();
  const textColor = theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.7)' : '#666';
  const tooltipBg = theme.palette.mode === 'dark' ? 'rgba(30, 30, 30, 0.95)' : 'rgba(255,255,255,0.95)';
  const tooltipTextColor = theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.9)' : '#333';

  const performanceData = useMemo(() => {
    if (!data || data.length === 0) return [];
    
    return data.map(item => ({
      name: item.name,
      conversionRate: ((item.purchases / item.swipes) * 100).toFixed(1),
      returnRate: ((item.returns / item.purchases) * 100).toFixed(1),
      engagementScore: item.engagementScore || 0,
      profitMargin: ((item.purchases - item.returns) / item.purchases * 100).toFixed(1),
    }));
  }, [data]);

  if (!data || data.length === 0) {
    return (
      <StyledPaper>
        <Typography variant="h6" gutterBottom>No data available</Typography>
      </StyledPaper>
    );
  }

  if (type === 'conversion') {
    return (
      <StyledPaper>
        <Typography variant="h6" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>
          Conversion Rate Analysis
        </Typography>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={performanceData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={textColor} opacity={0.3} />
            <XAxis dataKey="name" tick={{ fill: textColor }} />
            <YAxis tick={{ fill: textColor }} label={{ value: 'Conversion Rate (%)', angle: -90, position: 'insideLeft', fill: textColor }} />
            <Tooltip 
              contentStyle={{ 
                background: tooltipBg, 
                border: 'none', 
                borderRadius: '10px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                color: tooltipTextColor
              }}
              formatter={(value) => `${value}%`}
            />
            <Legend />
            <Bar dataKey="conversionRate" fill="#43e97b" radius={[8, 8, 0, 0]} animationDuration={1000} />
          </BarChart>
        </ResponsiveContainer>
      </StyledPaper>
    );
  }

  if (type === 'revenue') {
    return (
      <StyledPaper>
        <Typography variant="h6" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>
          Engagement Score Performance
        </Typography>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={performanceData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={textColor} opacity={0.3} />
            <XAxis dataKey="name" tick={{ fill: textColor }} />
            <YAxis tick={{ fill: textColor }} label={{ value: 'Engagement Score', angle: -90, position: 'insideLeft', fill: textColor }} />
            <Tooltip 
              contentStyle={{ 
                background: tooltipBg, 
                border: 'none', 
                borderRadius: '10px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                color: tooltipTextColor
              }}
            />
            <Legend />
            <Bar dataKey="engagementScore" fill="#4facfe" radius={[8, 8, 0, 0]} animationDuration={1000} />
          </BarChart>
        </ResponsiveContainer>
      </StyledPaper>
    );
  }

  if (type === 'profit') {
    return (
      <StyledPaper>
        <Typography variant="h6" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>
          Profit Margin Analysis
        </Typography>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={performanceData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={textColor} opacity={0.3} />
            <XAxis dataKey="name" tick={{ fill: textColor }} />
            <YAxis tick={{ fill: textColor }} label={{ value: 'Profit Margin (%)', angle: -90, position: 'insideLeft', fill: textColor }} />
            <Tooltip 
              contentStyle={{ 
                background: tooltipBg, 
                border: 'none', 
                borderRadius: '10px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                color: tooltipTextColor
              }}
              formatter={(value) => `${value}%`}
            />
            <Legend />
            <Line type="monotone" dataKey="profitMargin" stroke="#f5576c" strokeWidth={3} dot={{ r: 6 }} animationDuration={1000} />
            <Line type="monotone" dataKey="returnRate" stroke="#f093fb" strokeWidth={3} dot={{ r: 6 }} animationDuration={1000} />
          </LineChart>
        </ResponsiveContainer>
      </StyledPaper>
    );
  }

  return null;
}
