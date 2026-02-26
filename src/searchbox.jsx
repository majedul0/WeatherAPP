import './searchbox.css';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import { useState } from 'react';

export default function SearchBox() {
    const GEO_URL = "https://api.openweathermap.org/geo/1.0/direct";
    const WEATHER_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = 'b09ce1220db31c94cdca420ab3ed7a21'
    let [city , setCity] = useState('');
    let [weatherData, setWeatherData] = useState(null);
    let [error, setError] = useState('');
    let handlechange =(event)=>{
        setCity(event.target.value);
    };
    let handlesubmit = async (event)=>{
        event.preventDefault();
        console.log(city);
        await getweather();
        setCity('');
    }
    let getweather = async()=>{
        try {
            // Step 1: Get coordinates from city name
            let geoResponse = await fetch(`${GEO_URL}?q=${city}&limit=1&appid=${API_KEY}`);
            let geoData = await geoResponse.json();
            console.log("Geo data:", geoData);

            if (!geoData || geoData.length === 0) {
                setError("City not found!");
                setWeatherData(null);
                return;
            }

            const { lat, lon } = geoData[0];

            // Step 2: Get weather using coordinates
            let weatherResponse = await fetch(`${WEATHER_URL}?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`);
            let weatherJson = await weatherResponse.json();
            console.log("Weather data:", weatherJson);
            setWeatherData(weatherJson);
            setError('');
        } catch (err) {
            console.error("API Error:", err);
            setError("Failed to fetch weather data.");
            setWeatherData(null);
        }
    }
    return (
        <div className="search-box">
            <form action="#" onSubmit={handlesubmit}>
                <h2>Search for the weather</h2>

                <TextField id="outlined-basic" label="Enter the City " variant="outlined" required value={city} onChange={handlechange}/>

                <br /><br />
                <Button variant="outlined" color='success' endIcon={<SendIcon />} type='submit'>Search</Button>
            </form>

            {error && <p style={{ color: 'red' }}>{error}</p>}

            {weatherData && (
                <div className="weather-info">
                    <h3>{weatherData.name}, {weatherData.sys?.country}</h3>
                    <p>Temperature: {weatherData.main?.temp}°C</p>
                    <p>Feels like: {weatherData.main?.feels_like}°C</p>
                    <p>Humidity: {weatherData.main?.humidity}%</p>
                    <p>Weather: {weatherData.weather?.[0]?.description}</p>
                </div>
            )}
        </div>
    );
    };