import { Box, Typography, Container } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useTheme } from '@mui/material/styles';

const FooterContainer = styled(Box)(({ theme }) => ({
  background: theme.palette.mode === 'dark'
    ? 'linear-gradient(135deg, #1a1a2e 0%, #0a0a0a 100%)'
    : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  padding: '2rem 0',
  marginTop: '4rem',
  boxShadow: theme.palette.mode === 'dark'
    ? '0 -8px 32px rgba(0,0,0,0.3)'
    : '0 -8px 32px rgba(102, 126, 234, 0.3)',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: theme.palette.mode === 'dark'
      ? 'radial-gradient(circle at 50% 0%, rgba(102, 126, 234, 0.1) 0%, transparent 50%)'
      : 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.1) 0%, transparent 50%)',
    pointerEvents: 'none',
  },
}));

const FooterContent = styled(Container)({
  position: 'relative',
  zIndex: 1,
});

const FooterText = styled(Typography)(({ theme }) => ({
  color: '#ffffff',
  fontWeight: 500,
  fontSize: '1rem',
  textAlign: 'center',
  letterSpacing: '0.5px',
  textShadow: '0 2px 4px rgba(0,0,0,0.2)',
  '& .highlight': {
    fontWeight: 700,
    background: 'linear-gradient(45deg, #fff 30%, #f0f0f0 90%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    textShadow: 'none',
  },
}));

const Divider = styled(Box)({
  width: '60px',
  height: '3px',
  background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.5) 50%, transparent 100%)',
  margin: '1rem auto',
  borderRadius: '2px',
});

export default function Footer() {
  const theme = useTheme();

  return (
    <FooterContainer>
      <FooterContent maxWidth="xl">
        <Divider />
        <FooterText variant="body1">
          Dashboard Designed & Developed by{' '}
          <span className="highlight">Ankita Swain</span>
        </FooterText>
        <Divider />
      </FooterContent>
    </FooterContainer>
  );
}
