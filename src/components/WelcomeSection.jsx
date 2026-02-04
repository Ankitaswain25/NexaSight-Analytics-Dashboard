import { Box, Typography, Fade } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

const GradientBox = styled(Box)({
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
  borderRadius: '20px',
  padding: '3rem 2rem',
  marginBottom: '2rem',
  boxShadow: '0 20px 60px rgba(102, 126, 234, 0.3)',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%)',
    animation: 'shimmer 3s infinite',
  },
  '@keyframes shimmer': {
    '0%': { transform: 'translateX(-100%)' },
    '100%': { transform: 'translateX(100%)' },
  },
});

const WelcomeText = styled(Typography)({
  fontSize: '3rem',
  fontWeight: 800,
  background: 'linear-gradient(45deg, #fff 30%, #f0f0f0 90%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  textShadow: '0 4px 8px rgba(0,0,0,0.1)',
  marginBottom: '0.5rem',
  animation: 'fadeInUp 1s ease-out',
  '@keyframes fadeInUp': {
    '0%': {
      opacity: 0,
      transform: 'translateY(30px)',
    },
    '100%': {
      opacity: 1,
      transform: 'translateY(0)',
    },
  },
});

const SubText = styled(Typography)({
  fontSize: '1.2rem',
  color: 'rgba(255, 255, 255, 0.9)',
  fontWeight: 400,
  animation: 'fadeInUp 1s ease-out 0.3s both',
});

export default function WelcomeSection() {
  const [show, setShow] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    setShow(true);
  }, []);

  const displayName = user?.username || 'Guest';

  return (
    <Fade in={show} timeout={1000}>
      <GradientBox>
        <WelcomeText variant="h2">
          Hello {displayName}
        </WelcomeText>
        <SubText>
          Welcome to your comprehensive analytics dashboard. Explore insights, track performance, and make data-driven decisions.
        </SubText>
      </GradientBox>
    </Fade>
  );
}
