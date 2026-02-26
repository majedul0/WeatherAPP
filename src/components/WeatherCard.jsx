import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import AirIcon from '@mui/icons-material/Air';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CompressIcon from '@mui/icons-material/Compress';
import WbTwilightIcon from '@mui/icons-material/WbTwilight';
import ThermostatIcon from '@mui/icons-material/Thermostat';

function formatTime(unix) {
  if (!unix) return '--';
  return new Date(unix * 1000).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

function getWeatherEmoji(main) {
  switch (main?.toLowerCase()) {
    case 'clear': return '☀️';
    case 'clouds': return '☁️';
    case 'rain': return '🌧️';
    case 'drizzle': return '🌦️';
    case 'thunderstorm': return '⛈️';
    case 'snow': return '❄️';
    case 'mist':
    case 'haze':
    case 'fog': return '🌫️';
    default: return '🌤️';
  }
}

function getCardGradient(main) {
  switch (main?.toLowerCase()) {
    case 'clear':
      return 'linear-gradient(135deg, rgba(251,146,60,0.15) 0%, rgba(251,191,36,0.08) 100%)';
    case 'clouds':
      return 'linear-gradient(135deg, rgba(148,163,184,0.15) 0%, rgba(100,116,139,0.08) 100%)';
    case 'rain':
    case 'drizzle':
      return 'linear-gradient(135deg, rgba(59,130,246,0.15) 0%, rgba(37,99,235,0.08) 100%)';
    case 'thunderstorm':
      return 'linear-gradient(135deg, rgba(139,92,246,0.15) 0%, rgba(109,40,217,0.08) 100%)';
    case 'snow':
      return 'linear-gradient(135deg, rgba(224,242,254,0.15) 0%, rgba(186,230,253,0.08) 100%)';
    default:
      return 'linear-gradient(135deg, rgba(99,102,241,0.12) 0%, rgba(168,85,247,0.08) 100%)';
  }
}

function getAccentColor(main) {
  switch (main?.toLowerCase()) {
    case 'clear': return '#fbbf24';
    case 'clouds': return '#94a3b8';
    case 'rain':
    case 'drizzle': return '#60a5fa';
    case 'thunderstorm': return '#a78bfa';
    case 'snow': return '#bae6fd';
    default: return '#a78bfa';
  }
}

function StatCard({ icon, label, value, accent }) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 0.5,
        p: 1.5,
        borderRadius: '16px',
        backgroundColor: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.06)',
        transition: 'all 0.3s ease',
        '&:hover': {
          backgroundColor: 'rgba(255,255,255,0.07)',
          border: `1px solid ${accent}33`,
          transform: 'translateY(-2px)',
        },
      }}
    >
      <Box sx={{ color: accent, display: 'flex', opacity: 0.8 }}>{icon}</Box>
      <Typography
        sx={{
          color: '#fff',
          fontWeight: 700,
          fontSize: '0.95rem',
        }}
      >
        {value}
      </Typography>
      <Typography
        sx={{
          color: 'rgba(255,255,255,0.35)',
          fontSize: '0.65rem',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          fontWeight: 500,
        }}
      >
        {label}
      </Typography>
    </Box>
  );
}

export default function WeatherCard({ data }) {
  if (!data) return null;

  const weatherMain = data.weather?.[0]?.main;
  const description = data.weather?.[0]?.description;
  const accent = getAccentColor(weatherMain);

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 520,
        borderRadius: '28px',
        overflow: 'hidden',
        background: getCardGradient(weatherMain),
        backdropFilter: 'blur(40px)',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)',
        animation: 'cardEnter 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
        '@keyframes cardEnter': {
          from: { opacity: 0, transform: 'translateY(40px) scale(0.95)' },
          to: { opacity: 1, transform: 'translateY(0) scale(1)' },
        },
      }}
    >
      {/* Top accent bar */}
      <Box
        sx={{
          height: 3,
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
          opacity: 0.6,
        }}
      />

      {/* Main weather display */}
      <Box sx={{ p: { xs: 3, sm: 4 }, textAlign: 'center' }}>
        <Typography
          sx={{
            color: 'rgba(255,255,255,0.5)',
            fontWeight: 500,
            fontSize: '0.85rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            mb: 0.5,
          }}
        >
          {data.name}, {data.sys?.country}
        </Typography>
        <Typography
          sx={{
            color: 'rgba(255,255,255,0.3)',
            textTransform: 'capitalize',
            fontSize: '0.8rem',
            mb: 3,
          }}
        >
          {description}
        </Typography>

        {/* Big emoji + temp */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, mb: 1 }}>
          <Box
            sx={{
              fontSize: '4.5rem',
              lineHeight: 1,
              filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.3))',
              animation: 'iconBounce 2s ease-in-out infinite',
              '@keyframes iconBounce': {
                '0%, 100%': { transform: 'translateY(0)' },
                '50%': { transform: 'translateY(-6px)' },
              },
            }}
          >
            {getWeatherEmoji(weatherMain)}
          </Box>
          <Box sx={{ textAlign: 'left' }}>
            <Typography
              sx={{
                color: '#fff',
                fontWeight: 900,
                fontSize: '4.5rem',
                lineHeight: 1,
                letterSpacing: '-0.04em',
              }}
            >
              {Math.round(data.main?.temp)}°
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', mt: 0.5 }}>
              Feels like {Math.round(data.main?.feels_like)}°C
            </Typography>
          </Box>
        </Box>

        {/* Min / Max pills */}
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1.5, mt: 2, mb: 3 }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
              px: 1.5,
              py: 0.4,
              borderRadius: '20px',
              backgroundColor: 'rgba(239,68,68,0.1)',
              border: '1px solid rgba(239,68,68,0.15)',
            }}
          >
            <Typography sx={{ color: '#fca5a5', fontSize: '0.75rem', fontWeight: 600 }}>
              ↑ {Math.round(data.main?.temp_max)}°
            </Typography>
          </Box>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
              px: 1.5,
              py: 0.4,
              borderRadius: '20px',
              backgroundColor: 'rgba(59,130,246,0.1)',
              border: '1px solid rgba(59,130,246,0.15)',
            }}
          >
            <Typography sx={{ color: '#93c5fd', fontSize: '0.75rem', fontWeight: 600 }}>
              ↓ {Math.round(data.main?.temp_min)}°
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Divider */}
      <Box sx={{ mx: 3, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)' }} />

      {/* Stats grid */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 1,
          p: { xs: 2, sm: 3 },
        }}
      >
        <StatCard
          icon={<WaterDropIcon sx={{ fontSize: 20 }} />}
          label="Humidity"
          value={`${data.main?.humidity}%`}
          accent="#60a5fa"
        />
        <StatCard
          icon={<AirIcon sx={{ fontSize: 20 }} />}
          label="Wind"
          value={`${data.wind?.speed} m/s`}
          accent="#34d399"
        />
        <StatCard
          icon={<ThermostatIcon sx={{ fontSize: 20 }} />}
          label="Pressure"
          value={`${data.main?.pressure}`}
          accent="#fbbf24"
        />
        <StatCard
          icon={<VisibilityIcon sx={{ fontSize: 20 }} />}
          label="Visibility"
          value={`${(data.visibility / 1000).toFixed(1)} km`}
          accent="#c084fc"
        />
        <StatCard
          icon={<WbTwilightIcon sx={{ fontSize: 20 }} />}
          label="Sunrise"
          value={formatTime(data.sys?.sunrise)}
          accent="#fb923c"
        />
        <StatCard
          icon={<WbTwilightIcon sx={{ fontSize: 20, transform: 'rotate(180deg)' }} />}
          label="Sunset"
          value={formatTime(data.sys?.sunset)}
          accent="#f472b6"
        />
      </Box>
    </Box>
  );
}
