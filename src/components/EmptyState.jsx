import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export default function EmptyState() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2,
        py: { xs: 4, sm: 6 },
        animation: 'emptyFade 1s ease-out',
        '@keyframes emptyFade': {
          from: { opacity: 0, transform: 'scale(0.95)' },
          to: { opacity: 1, transform: 'scale(1)' },
        },
      }}
    >
      {/* Animated weather scene */}
      <Box
        sx={{
          position: 'relative',
          width: 140,
          height: 140,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Outer ring */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            border: '1px solid rgba(255,255,255,0.04)',
            animation: 'ringPulse 4s ease-in-out infinite',
            '@keyframes ringPulse': {
              '0%, 100%': { transform: 'scale(1)', opacity: 0.5 },
              '50%': { transform: 'scale(1.1)', opacity: 1 },
            },
          }}
        />
        {/* Inner glow */}
        <Box
          sx={{
            position: 'absolute',
            width: 80,
            height: 80,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)',
            animation: 'innerGlow 3s ease-in-out infinite',
            '@keyframes innerGlow': {
              '0%, 100%': { transform: 'scale(1)' },
              '50%': { transform: 'scale(1.3)' },
            },
          }}
        />
        {/* Emoji */}
        <Box
          sx={{
            fontSize: '4rem',
            animation: 'floatEmoji 3s ease-in-out infinite',
            filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.3))',
            '@keyframes floatEmoji': {
              '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
              '50%': { transform: 'translateY(-8px) rotate(3deg)' },
            },
          }}
        >
          🌍
        </Box>
      </Box>

      <Box sx={{ textAlign: 'center' }}>
        <Typography
          sx={{
            color: 'rgba(255,255,255,0.3)',
            fontWeight: 600,
            fontSize: '1.05rem',
            mb: 0.5,
          }}
        >
          Discover weather worldwide
        </Typography>
        <Typography
          sx={{
            color: 'rgba(255,255,255,0.15)',
            fontSize: '0.8rem',
            maxWidth: 250,
          }}
        >
          Type a city name or tap one of the suggestions above
        </Typography>
      </Box>
    </Box>
  );
}
