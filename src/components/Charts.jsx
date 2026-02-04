import { BarChart, Bar, LineChart, Line, PieChart, Pie, AreaChart, Area, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { Paper, Typography, Box, useTheme } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useEffect, useState } from 'react';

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

const COLORS = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe', '#43e97b', '#38f9d7', '#fa709a', '#fee140'];

export default function Charts({ data, type = 'bar', title }) {
  const [animated, setAnimated] = useState(false);
  const theme = useTheme();

  useEffect(() => {
    setAnimated(true);
  }, []);

  const textColor = theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.7)' : '#666';
  const tooltipBg = theme.palette.mode === 'dark' ? 'rgba(30, 30, 30, 0.95)' : 'rgba(255,255,255,0.95)';
  const tooltipTextColor = theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.9)' : '#333';

  if (!data || data.length === 0) {
    return (
      <StyledPaper>
        <Typography variant="h6" gutterBottom>No data available</Typography>
      </StyledPaper>
    );
  }

  const renderChart = () => {
    switch (type) {
      case 'bar':
        const isPerformanceBar = title && title.includes('Return');
        return (
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <XAxis dataKey="name" tick={{ fill: textColor }} />
              <YAxis tick={{ fill: textColor }} />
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
              {isPerformanceBar ? (
                <>
                  <Bar dataKey="returns" fill="#f5576c" radius={[8, 8, 0, 0]} animationDuration={1000} />
                  <Bar dataKey="purchases" fill="#764ba2" radius={[8, 8, 0, 0]} animationDuration={1000} />
                </>
              ) : (
                <>
                  <Bar dataKey="swipes" fill="#667eea" radius={[8, 8, 0, 0]} animationDuration={1000} />
                  <Bar dataKey="purchases" fill="#764ba2" radius={[8, 8, 0, 0]} animationDuration={1000} />
                  <Bar dataKey="returns" fill="#f5576c" radius={[8, 8, 0, 0]} animationDuration={1000} />
                </>
              )}
            </BarChart>
          </ResponsiveContainer>
        );
      
      case 'line':
        return (
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <XAxis dataKey="name" tick={{ fill: textColor }} />
              <YAxis tick={{ fill: textColor }} />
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
              <Line type="monotone" dataKey="swipes" stroke="#667eea" strokeWidth={3} dot={{ r: 6 }} animationDuration={1000} />
              <Line type="monotone" dataKey="purchases" stroke="#764ba2" strokeWidth={3} dot={{ r: 6 }} animationDuration={1000} />
              <Line type="monotone" dataKey="returns" stroke="#f5576c" strokeWidth={3} dot={{ r: 6 }} animationDuration={1000} />
            </LineChart>
          </ResponsiveContainer>
        );
      
      case 'pie':
        const pieData = data.map((item, index) => ({
          name: item.name,
          value: item.purchases,
          number: index + 1,
        }));
        const totalValue = pieData.reduce((sum, item) => sum + item.value, 0);
        return (
          <Box>
            <ResponsiveContainer width="100%" height={440}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ number }) => number}
                  outerRadius={132}
                  innerRadius={44}
                  fill="#8884d8"
                  dataKey="value"
                  animationDuration={1000}
                  paddingAngle={2}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    background: tooltipBg, 
                    border: 'none', 
                    borderRadius: '10px',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                    color: tooltipTextColor
                  }}
                  formatter={(value, name, props) => [
                    `${props.payload.name}: ${((value / totalValue) * 100).toFixed(1)}%`,
                    'Purchases'
                  ]}
                />
              </PieChart>
            </ResponsiveContainer>
            <Box sx={{ mt: 3, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)', lg: 'repeat(4, 1fr)' }, gap: 2 }}>
              {pieData.map((item, index) => {
                const percentage = ((item.value / totalValue) * 100).toFixed(1);
                return (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      p: 1.5,
                      borderRadius: '8px',
                      background: theme.palette.mode === 'dark' 
                        ? 'rgba(102, 126, 234, 0.1)' 
                        : 'rgba(102, 126, 234, 0.05)',
                      border: `2px solid ${COLORS[index % COLORS.length]}`,
                    }}
                  >
                    <Box
                      sx={{
                        minWidth: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        background: COLORS[index % COLORS.length],
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                        fontSize: '0.9rem',
                      }}
                    >
                      {item.number}
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.85rem' }}>
                        {item.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.75rem' }}>
                        {percentage}%
                      </Typography>
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </Box>
        );
      
      case 'area':
        const isPerformanceArea = title && title.includes('Purchase');
        return (
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <defs>
                <linearGradient id="colorSwipes" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#667eea" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#667eea" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorPurchases" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#764ba2" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#764ba2" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorReturns" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f5576c" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#f5576c" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" tick={{ fill: textColor }} />
              <YAxis tick={{ fill: textColor }} />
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
              {isPerformanceArea ? (
                <>
                  <Area type="monotone" dataKey="purchases" stroke="#764ba2" fillOpacity={1} fill="url(#colorPurchases)" animationDuration={1000} />
                  <Area type="monotone" dataKey="swipes" stroke="#667eea" fillOpacity={1} fill="url(#colorSwipes)" animationDuration={1000} />
                </>
              ) : (
                <>
                  <Area type="monotone" dataKey="swipes" stroke="#667eea" fillOpacity={1} fill="url(#colorSwipes)" animationDuration={1000} />
                  <Area type="monotone" dataKey="purchases" stroke="#764ba2" fillOpacity={1} fill="url(#colorPurchases)" animationDuration={1000} />
                </>
              )}
            </AreaChart>
          </ResponsiveContainer>
        );
      
      default:
        return null;
    }
  };

  const chartTitle = title || `${type.charAt(0).toUpperCase() + type.slice(1)} Chart Analysis`;

  return (
    <StyledPaper>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>
        {chartTitle}
      </Typography>
      {renderChart()}
    </StyledPaper>
  );
}
