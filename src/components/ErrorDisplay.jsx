import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export default function ErrorDisplay({ message }) {
  if (!message) return null;

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 520,
        animation: 'errorShake 0.5s ease-out',
        '@keyframes errorShake': {
          '0%': { opacity: 0, transform: 'translateX(-10px)' },
          '25%': { transform: 'translateX(8px)' },
          '50%': { transform: 'translateX(-5px)' },
          '75%': { transform: 'translateX(3px)' },
          '100%': { opacity: 1, transform: 'translateX(0)' },
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          px: 3,
          py: 2,
          borderRadius: '16px',
          backgroundColor: 'rgba(239,68,68,0.06)',
          border: '1px solid rgba(239,68,68,0.15)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <Box sx={{ fontSize: '1.3rem' }}>⚠️</Box>
        <Typography
          sx={{
            color: '#fca5a5',
            fontSize: '0.85rem',
            fontWeight: 500,
          }}
        >
          {message}
        </Typography>
      </Box>
    </Box>
  );
}
