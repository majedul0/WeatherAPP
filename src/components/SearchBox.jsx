import { useState } from 'react';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';
import SearchIcon from '@mui/icons-material/Search';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default function SearchBox({ onSearch, loading }) {
  const [city, setCity] = useState('');
  const [focused, setFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
      setCity('');
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        width: '100%',
        maxWidth: 520,
        position: 'relative',
      }}
    >
      {/* Glow effect behind input */}
      <Box
        sx={{
          position: 'absolute',
          inset: -2,
          borderRadius: '22px',
          background: focused
            ? 'linear-gradient(135deg, rgba(99,102,241,0.3), rgba(168,85,247,0.2))'
            : 'transparent',
          filter: 'blur(12px)',
          transition: 'all 0.4s ease',
          pointerEvents: 'none',
        }}
      />
      <TextField
        fullWidth
        variant="outlined"
        placeholder="Search any city or town..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        required
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: 'rgba(255,255,255,0.3)', fontSize: 22 }} />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  type="submit"
                  disabled={loading || !city.trim()}
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: '12px',
                    background: city.trim()
                      ? 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)'
                      : 'rgba(255,255,255,0.05)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #a855f7 0%, #6366f1 100%)',
                      transform: 'scale(1.05)',
                    },
                    '&.Mui-disabled': {
                      background: 'rgba(255,255,255,0.05)',
                    },
                  }}
                >
                  {loading ? (
                    <CircularProgress size={18} sx={{ color: '#fff' }} />
                  ) : (
                    <ArrowForwardIcon sx={{ color: '#fff', fontSize: 18 }} />
                  )}
                </IconButton>
              </InputAdornment>
            ),
            sx: {
              borderRadius: '20px',
              backgroundColor: 'rgba(255,255,255,0.04)',
              backdropFilter: 'blur(20px)',
              color: '#fff',
              py: 0.5,
              fontSize: '0.95rem',
              '& fieldset': {
                borderColor: 'rgba(255,255,255,0.08)',
                transition: 'border-color 0.3s ease',
              },
              '&:hover fieldset': {
                borderColor: 'rgba(255,255,255,0.15) !important',
              },
              '&.Mui-focused fieldset': {
                borderColor: 'rgba(99,102,241,0.5) !important',
                borderWidth: '1px !important',
              },
            },
          },
        }}
        sx={{
          position: 'relative',
          '& .MuiInputBase-input::placeholder': {
            color: 'rgba(255,255,255,0.3)',
            opacity: 1,
          },
        }}
      />
    </Box>
  );
}
