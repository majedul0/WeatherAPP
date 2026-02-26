# 🌤 WeatherNow — React Weather App

A sleek, modern weather application built with **React 19** and **Material UI**, featuring a stunning dark-themed UI with animated gradients. Search any city worldwide and get real-time weather data powered by the **OpenWeatherMap API**.

🔗 **Live Repo:** [github.com/majedul0/WeatherAPP](https://github.com/majedul0/WeatherAPP)

---

## 📸 Screenshots

![WeatherNow - Home](public/Pasted%20image.png)

![WeatherNow - Weather Result](public/Pasted%20image%20(2).png)

---

## ✨ Features

- 🔍 **City Search** — Search any city or town worldwide with a polished search bar
- ⚡ **Quick City Chips** — One-click access to popular cities (London, Tokyo, New York, Paris, Dubai, Sydney)
- 🌡️ **Detailed Weather Cards** — Temperature, humidity, wind speed, visibility, pressure, sunrise/sunset
- 🎨 **Dynamic Theming** — Weather-adaptive card gradients and accent colors based on conditions
- 🌙 **Dark Mode UI** — Beautiful dark theme with animated floating orb background
- 📱 **Fully Responsive** — Works seamlessly on desktop, tablet, and mobile
- ⚠️ **Error Handling** — Graceful error messages for invalid cities or network issues

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI framework |
| **Vite** | Build tool & dev server |
| **Material UI (MUI) v7** | Component library |
| **Emotion / Styled Components** | CSS-in-JS styling |
| **OpenWeatherMap API** | Weather data provider |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18+)
- **npm** or **yarn**
- An **OpenWeatherMap API key** — [Get one free here](https://openweathermap.org/api)

### Installation

```bash
# Clone the repository
git clone https://github.com/majedul0/WeatherAPP.git
cd WeatherAPP

# Install dependencies
npm install
```

### Environment Setup

Create a `.env` file in the project root:

```env
VITE_WEATHER_API_KEY=your_openweathermap_api_key_here
```

### Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
WeatherAPP/
├── public/                  # Static assets & screenshots
├── src/
│   ├── components/
│   │   ├── SearchBox.jsx    # City search input with glow effect
│   │   ├── WeatherCard.jsx  # Weather display card with stats
│   │   ├── ErrorDisplay.jsx # Error message component
│   │   └── EmptyState.jsx   # Default state before search
│   ├── App.jsx              # Main app with theme, layout & API logic
│   ├── main.jsx             # Entry point
│   └── *.css                # Stylesheets
├── .env                     # API key (not committed)
├── index.html
├── vite.config.js
└── package.json
```

---

## 👨‍💻 Author

**Majedul**

---

## 📄 License

This project is open source and available for personal and educational use.
