import { LineChart, Line, AreaChart, Area, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts';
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

export default function TrendCharts({ data, type }) {
  const theme = useTheme();
  const textColor = theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.7)' : '#666';
  const tooltipBg = theme.palette.mode === 'dark' ? 'rgba(30, 30, 30, 0.95)' : 'rgba(255,255,255,0.95)';
  const tooltipTextColor = theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.9)' : '#333';

  const trendData = useMemo(() => {
    if (!data || data.length === 0) return [];
    
    return data.map(item => ({
      name: item.name,
      engagementScore: ((item.swipes * 0.4) + (item.purchases * 0.6)).toFixed(0),
      growthRate: ((item.purchases - item.returns) / item.swipes * 100).toFixed(1),
      retentionRate: ((item.purchases - item.returns) / item.purchases * 100).toFixed(1),
      popularityIndex: (item.swipes / 10 + item.rating * 20).toFixed(0),
    }));
  }, [data]);

  if (!data || data.length === 0) {
    return (
      <StyledPaper>
        <Typography variant="h6" gutterBottom>No data available</Typography>
      </StyledPaper>
    );
  }

  if (type === 'engagement') {
    return (
      <StyledPaper>
        <Typography variant="h6" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>
          Engagement Score Trends
        </Typography>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={trendData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <defs>
              <linearGradient id="colorEngagement" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#667eea" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#667eea" stopOpacity={0}/>
              </linearGradient>
            </defs>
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
            <Area type="monotone" dataKey="engagementScore" stroke="#667eea" fillOpacity={1} fill="url(#colorEngagement)" animationDuration={1000} />
          </AreaChart>
        </ResponsiveContainer>
      </StyledPaper>
    );
  }

  if (type === 'growth') {
    return (
      <StyledPaper>
        <Typography variant="h6" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>
          Growth Rate Trends
        </Typography>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={trendData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={textColor} opacity={0.3} />
            <XAxis dataKey="name" tick={{ fill: textColor }} />
            <YAxis tick={{ fill: textColor }} label={{ value: 'Growth Rate (%)', angle: -90, position: 'insideLeft', fill: textColor }} />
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
            <Line type="monotone" dataKey="growthRate" stroke="#43e97b" strokeWidth={3} dot={{ r: 6 }} animationDuration={1000} />
            <Line type="monotone" dataKey="retentionRate" stroke="#4facfe" strokeWidth={3} dot={{ r: 6 }} animationDuration={1000} />
          </LineChart>
        </ResponsiveContainer>
      </StyledPaper>
    );
  }

  if (type === 'popularity') {
    return (
      <StyledPaper>
        <Typography variant="h6" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>
          Popularity Index Trends
        </Typography>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={trendData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <defs>
              <linearGradient id="colorPopularity" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f093fb" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#f093fb" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={textColor} opacity={0.3} />
            <XAxis dataKey="name" tick={{ fill: textColor }} />
            <YAxis tick={{ fill: textColor }} label={{ value: 'Popularity Index', angle: -90, position: 'insideLeft', fill: textColor }} />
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
            <Area type="monotone" dataKey="popularityIndex" stroke="#f093fb" fillOpacity={1} fill="url(#colorPopularity)" animationDuration={1000} />
          </AreaChart>
        </ResponsiveContainer>
      </StyledPaper>
    );
  }

  return null;
}
