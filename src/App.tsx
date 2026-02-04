import { useState, useEffect } from 'react';
import { ThemeProvider, CssBaseline, Box, Button } from '@mui/material';
import { getProducts } from './redux/productsSlice';
import { store } from './redux/store';
import { useAppDispatch } from './redux/hooks';
import { Provider } from 'react-redux';
import { getTheme } from './theme';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';
import Login from './components/Login';
import Signup from './components/Signup';
import About from './components/About';
import Contact from './components/Contact';

function AppContent() {
  const [darkMode, setDarkMode] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const { isAuthenticated, loading } = useAuth();
  const dispatch = useAppDispatch();

  useEffect(() => { 
    dispatch(getProducts()); 
  }, [dispatch]);

  const handleLoginClick = () => {
    setShowLogin(true);
    setShowSignup(false);
  };

  const handleSwitchToSignup = () => {
    setShowLogin(false);
    setShowSignup(true);
  };

  const handleSwitchToLogin = () => {
    setShowSignup(false);
    setShowLogin(true);
  };

  const handleAboutClick = () => {
    setShowAbout(true);
    setShowContact(false);
    setShowLogin(false);
    setShowSignup(false);
  };

  const handleContactClick = () => {
    setShowContact(true);
    setShowAbout(false);
    setShowLogin(false);
    setShowSignup(false);
  };

  const handleDashboardClick = () => {
    setShowAbout(false);
    setShowContact(false);
    setShowLogin(false);
    setShowSignup(false);
  };


  if (loading) {
    return null;
  }

  const backgroundStyle = darkMode
    ? 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)'
    : 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)';
  
  const overlayStyle = darkMode
    ? 'radial-gradient(circle at 20% 50%, rgba(102, 126, 234, 0.05) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(118, 75, 162, 0.05) 0%, transparent 50%)'
    : 'radial-gradient(circle at 20% 50%, rgba(102, 126, 234, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(118, 75, 162, 0.1) 0%, transparent 50%)';

  return (
    <ThemeProvider theme={getTheme(darkMode ? 'dark' : 'light')}>
      <CssBaseline/>
      <Box
        sx={{
          minHeight: '100vh',
          background: backgroundStyle,
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: overlayStyle,
            pointerEvents: 'none',
            zIndex: 0,
          },
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          {showAbout ? (
            <>
              <Navbar darkMode={darkMode} setDarkMode={setDarkMode} onLoginClick={handleLoginClick} onAboutClick={handleAboutClick} onContactClick={handleContactClick} onDashboardClick={handleDashboardClick} />
              <About />
              <Footer />
            </>
          ) : showContact ? (
            <>
              <Navbar darkMode={darkMode} setDarkMode={setDarkMode} onLoginClick={handleLoginClick} onAboutClick={handleAboutClick} onContactClick={handleContactClick} onDashboardClick={handleDashboardClick} />
              <Contact />
              <Footer />
            </>
          ) : !isAuthenticated && (showLogin || showSignup) ? (
            <>
              <Navbar darkMode={darkMode} setDarkMode={setDarkMode} onLoginClick={handleLoginClick} onAboutClick={handleAboutClick} onContactClick={handleContactClick} onDashboardClick={handleDashboardClick} />
              {showLogin && <Login onSwitchToSignup={handleSwitchToSignup} />}
              {showSignup && <Signup onSwitchToLogin={handleSwitchToLogin} />}
              <Footer />
            </>
          ) : !isAuthenticated ? (
            <>
              <Navbar darkMode={darkMode} setDarkMode={setDarkMode} onLoginClick={handleLoginClick} onAboutClick={handleAboutClick} onContactClick={handleContactClick} onDashboardClick={handleDashboardClick} />
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mt: 4, mb: 2 }}>
                <Button
                  onClick={handleLoginClick}
                  variant={showLogin ? 'contained' : 'outlined'}
                  sx={{
                    background: showLogin ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent',
                    border: '2px solid #667eea',
                    color: showLogin ? '#fff' : '#667eea',
                    borderRadius: '12px',
                    px: 3,
                    py: 1,
                    fontWeight: 600,
                    textTransform: 'none',
                  }}
                >
                  Login
                </Button>
                <Button
                  onClick={handleSwitchToSignup}
                  variant={showSignup ? 'contained' : 'outlined'}
                  sx={{
                    background: showSignup ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent',
                    border: '2px solid #667eea',
                    color: showSignup ? '#fff' : '#667eea',
                    borderRadius: '12px',
                    px: 3,
                    py: 1,
                    fontWeight: 600,
                    textTransform: 'none',
                  }}
                >
                  Sign Up
                </Button>
              </Box>
              {showLogin && <Login onSwitchToSignup={handleSwitchToSignup} />}
              {showSignup && <Signup onSwitchToLogin={handleSwitchToLogin} />}
              {!showLogin && !showSignup && <Login onSwitchToSignup={handleSwitchToSignup} />}
              <Footer />
            </>
          ) : (
            <>
              <Navbar darkMode={darkMode} setDarkMode={setDarkMode} onLoginClick={handleLoginClick} onAboutClick={handleAboutClick} onContactClick={handleContactClick} onDashboardClick={handleDashboardClick} />
              <Dashboard/>
              <Footer/>
            </>
          )}
        </Box>
      </Box>
    </ThemeProvider>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default function WrappedApp() {
  return <Provider store={store}><App/></Provider>;
}
