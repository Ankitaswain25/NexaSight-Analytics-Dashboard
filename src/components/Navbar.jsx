import { AppBar, Toolbar, Typography, Switch, Box, Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import DashboardIcon from '@mui/icons-material/Dashboard';
import LogoutIcon from '@mui/icons-material/Logout';
import LoginIcon from '@mui/icons-material/Login';
import InfoIcon from '@mui/icons-material/Info';
import ContactMailIcon from '@mui/icons-material/ContactMail';
import { useAuth } from '../context/AuthContext';

const GradientAppBar = styled(AppBar)(({ theme }) => ({
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  boxShadow: '0 8px 32px rgba(102, 126, 234, 0.37), 0 4px 16px rgba(102, 126, 234, 0.25), 0 2px 8px rgba(0, 0, 0, 0.15)',
  backdropFilter: 'blur(4px)',
  border: '1px solid rgba(255, 255, 255, 0.18)',
  borderRadius: '0 0 20px 20px',
}));

const StyledTypography = styled(Typography)({
  fontWeight: 700,
  fontSize: '1.5rem',
  letterSpacing: '0.5px',
  textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
});

const LogoutButton = styled(Button)({
  background: 'rgba(255,255,255,0.2)',
  color: '#fff',
  borderRadius: '10px',
  padding: '0.5rem 1rem',
  textTransform: 'none',
  fontWeight: 600,
  '&:hover': {
    background: 'rgba(255,255,255,0.3)',
  },
});

const NavButton = styled(Button)({
  color: '#fff',
  borderRadius: '10px',
  padding: '0.5rem 1rem',
  textTransform: 'none',
  fontWeight: 600,
  marginRight: '0.5rem',
  '&:hover': {
    background: 'rgba(255,255,255,0.2)',
  },
});

export default function Navbar({ darkMode, setDarkMode, onLoginClick, onAboutClick, onContactClick, onDashboardClick }) {
  const { user, logout, isAuthenticated } = useAuth();

  const handleLogout = () => {
    logout();
    window.location.reload();
  };

  return (
    <GradientAppBar position="sticky" elevation={0} sx={{ overflow: 'hidden' }}>
      <Toolbar sx={{ py: 1.5 }}>
        <DashboardIcon sx={{ mr: 2, fontSize: 20, cursor: 'pointer' }} onClick={onDashboardClick} />
        <StyledTypography variant="h6" sx={{ flexGrow: 1, cursor: 'pointer' }} onClick={onDashboardClick}>
        NexaSight Dashboard
        </StyledTypography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mr: 2 }}>
          <NavButton startIcon={<InfoIcon />} onClick={onAboutClick}>
            About
          </NavButton>
          <NavButton startIcon={<ContactMailIcon />} onClick={onContactClick}>
            Contact Us
          </NavButton>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {isAuthenticated && user && (
            <Typography variant="body2" sx={{ fontWeight: 500, color: '#fff' }}>
              Welcome, {user.username}
            </Typography>
          )}
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {darkMode ? 'Dark' : 'Light'}
          </Typography>
          <Switch 
            checked={darkMode} 
            onChange={() => setDarkMode(!darkMode)}
            sx={{
              '& .MuiSwitch-switchBase.Mui-checked': {
                color: '#fff',
              },
              '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                backgroundColor: '#fff',
              },
            }}
          />
          {isAuthenticated ? (
            <LogoutButton
              startIcon={<LogoutIcon />}
              onClick={handleLogout}
            >
              Logout
            </LogoutButton>
          ) : (
            <LogoutButton
              startIcon={<LoginIcon />}
              onClick={onLoginClick}
            >
              Login
            </LogoutButton>
          )}
        </Box>
      </Toolbar>
    </GradientAppBar>
  );
}
