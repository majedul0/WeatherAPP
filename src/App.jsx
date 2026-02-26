import { useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import PlaceIcon from '@mui/icons-material/Place';
import SearchBox from './components/SearchBox';
import WeatherCard from './components/WeatherCard';
import ErrorDisplay from './components/ErrorDisplay';
import EmptyState from './components/EmptyState';

const darkTheme = createTheme({
  palette: { mode: 'dark' },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  shape: { borderRadius: 16 },
});

const GEO_URL = 'https://api.openweathermap.org/geo/1.0/direct';
const WEATHER_URL = 'https://api.openweathermap.org/data/2.5/weather';
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const QUICK_CITIES = ['London', 'Tokyo', 'New York', 'Paris', 'Dubai', 'Sydney'];

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async (city) => {
    setLoading(true);
    setError('');
    try {
      const geoRes = await fetch(`${GEO_URL}?q=${encodeURIComponent(city)}&limit=1&appid=${API_KEY}`);
      const geoData = await geoRes.json();

      if (!geoData || geoData.length === 0) {
        setError(`No results found for "${city}". Please check the city name.`);
        setWeatherData(null);
        setLoading(false);
        return;
      }

      const { lat, lon } = geoData[0];
      const weatherRes = await fetch(`${WEATHER_URL}?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`);
      const weatherJson = await weatherRes.json();

      if (weatherJson.cod !== 200) {
        setError(weatherJson.message || 'Failed to fetch weather.');
        setWeatherData(null);
      } else {
        setWeatherData(weatherJson);
        setError('');
      }
    } catch (err) {
      console.error(err);
      setError('Network error. Please check your connection.');
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />

      {/* Full-screen animated background */}
      <Box
        sx={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          background: 'linear-gradient(160deg, #0a0a1a 0%, #1a1035 30%, #0d1b2a 60%, #0a0a1a 100%)',
          '&::before': {
            content: '""',
            position: 'absolute',
            width: 600,
            height: 600,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)',
            top: '-15%',
            right: '-10%',
            animation: 'orbFloat 12s ease-in-out infinite',
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            width: 500,
            height: 500,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)',
            bottom: '-10%',
            left: '-8%',
            animation: 'orbFloat 10s ease-in-out infinite reverse',
          },
          '@keyframes orbFloat': {
            '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
            '33%': { transform: 'translate(30px, -20px) scale(1.1)' },
            '66%': { transform: 'translate(-20px, 15px) scale(0.95)' },
          },
        }}
      />

      {/* Noise overlay for texture */}
      <Box
        sx={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          opacity: 0.03,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          pointerEvents: 'none',
        }}
      />

      {/* Main content */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          px: { xs: 2, sm: 3 },
          py: { xs: 3, sm: 5 },
        }}
      >
        {/* Header */}
        <Box
          sx={{
            textAlign: 'center',
            mb: { xs: 3, sm: 5 },
            animation: 'fadeDown 0.8s ease-out',
            '@keyframes fadeDown': {
              from: { opacity: 0, transform: 'translateY(-20px)' },
              to: { opacity: 1, transform: 'translateY(0)' },
            },
          }}
        >
          {/* Logo icon */}
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: '20px',
              background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mx: 'auto',
              mb: 2,
              fontSize: '1.8rem',
              boxShadow: '0 8px 32px rgba(99,102,241,0.3)',
            }}
          >
            🌤
          </Box>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 900,
              background: 'linear-gradient(135deg, #c7d2fe 0%, #a78bfa 30%, #c084fc 60%, #f0abfc 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 0.5,
              fontSize: { xs: '2.2rem', sm: '3rem' },
              letterSpacing: '-0.02em',
            }}
          >
            WeatherNow
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: 'rgba(255,255,255,0.35)',
              fontWeight: 400,
              fontSize: '0.9rem',
              letterSpacing: '0.05em',
            }}
          >
            {dateStr}
          </Typography>
        </Box>

        {/* Search */}
        <Box
          sx={{
            zIndex: 1,
            mb: 2,
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            animation: 'fadeUp 0.8s ease-out 0.1s both',
            '@keyframes fadeUp': {
              from: { opacity: 0, transform: 'translateY(20px)' },
              to: { opacity: 1, transform: 'translateY(0)' },
            },
          }}
        >
          <SearchBox onSearch={handleSearch} loading={loading} />
        </Box>

        {/* Quick city chips */}
        <Box
          sx={{
            display: 'flex',
            gap: 1,
            flexWrap: 'wrap',
            justifyContent: 'center',
            mb: 4,
            maxWidth: 520,
            animation: 'fadeUp 0.8s ease-out 0.2s both',
          }}
        >
          {QUICK_CITIES.map((c) => (
            <Chip
              key={c}
              label={c}
              icon={<PlaceIcon sx={{ fontSize: 14 }} />}
              onClick={() => handleSearch(c)}
              variant="outlined"
              size="small"
              sx={{
                borderColor: 'rgba(255,255,255,0.1)',
                color: 'rgba(255,255,255,0.45)',
                backdropFilter: 'blur(8px)',
                transition: 'all 0.25s ease',
                '& .MuiChip-icon': { color: 'rgba(255,255,255,0.3)' },
                '&:hover': {
                  borderColor: 'rgba(167,139,250,0.5)',
                  color: '#c4b5fd',
                  backgroundColor: 'rgba(167,139,250,0.08)',
                  '& .MuiChip-icon': { color: '#c4b5fd' },
                },
              }}
            />
          ))}
        </Box>

        {/* Content */}
        <Box
          sx={{
            zIndex: 1,
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 3,
          }}
        >
          <ErrorDisplay message={error} />
          {weatherData ? <WeatherCard data={weatherData} /> : !error && <EmptyState />}
        </Box>

        {/* Footer */}
        <Box
          sx={{
            mt: 'auto',
            pt: 6,
            display: 'flex',
            alignItems: 'center',
            gap: 1,
          }}
        >
          <Box
            sx={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: '#22c55e',
              boxShadow: '0 0 8px rgba(34,197,94,0.5)',
            }}
          />
          <Typography
            variant="caption"
            sx={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.7rem', letterSpacing: '0.1em' }}
          >
            LIVE  ·  Made by Majedul
          </Typography>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
