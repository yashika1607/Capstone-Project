import { useState, useEffect, useContext } from "react";
import { AppContext } from "../context/AppContext";
import {
  Sun,
  Cloud,
  CloudRain,
  Wind,
  Droplets,
  Eye,
  Gauge,
  MapPin,
  Search,
} from "lucide-react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
} from "chart.js";
import "./weather.css";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip);

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const WeatherDashboard = () => {
  const { user } = useContext(AppContext);
  const [city, setCity] = useState("Mumbai");
  const [inputCity, setInputCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);

  const fetchWeather = async (cityName) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      setWeather({
        city: data.name,
        temperature: data.main.temp,
        humidity: data.main.humidity,
        wind: data.wind.speed,
        visibility: data.visibility / 1000,
        pressure: data.main.pressure,
        condition: data.weather[0].main,
      });

      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${API_KEY}&units=metric`
      );
      const forecastData = await forecastRes.json();

      const dailyTemps = forecastData.list
        .filter((_, index) => index % 8 === 0)
        .slice(0, 6)
        .map((item) => ({
          day: new Date(item.dt_txt).toLocaleDateString("en-US", {
            weekday: "short",
          }),
          temp: item.main.temp,
        }));

      setForecast(dailyTemps);
    } catch (error) {
      console.warn("Weather fetch failed:", error);
      alert("City not found");
    }
  };

  useEffect(() => {
    if (user?.city && user.city.trim()) {
      setCity(user.city.trim());
      fetchWeather(user.city.trim());
    } else {
      fetchWeather(city);
    }
  }, [user, city]);

  const handleSearch = () => {
    if (!inputCity.trim()) return;
    setCity(inputCity);
    fetchWeather(inputCity);
    setInputCity("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  if (!weather) return null;

  return (
    <div className="weather-wrapper">
      <div className="weather-container">
        {/* Header */}
        <div className="header">
          <div>
            <h1>Weather Dashboard</h1>
            <p>
              <MapPin size={16} /> {weather.city}
            </p>
          </div>

          {/* Search Bar */}
          <div className="search-bar">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search city..."
              value={inputCity}
              onChange={(e) => setInputCity(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button onClick={handleSearch}>Search</button>
          </div>
        </div>

        {/* Current Temp */}
        <div className="current-weather">
          <h2>{weather.temperature}°C</h2>
          <p>{weather.condition}</p>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <Droplets size={22} />
            <h4>Humidity</h4>
            <p>{weather.humidity}%</p>
          </div>

          <div className="stat-card">
            <Wind size={22} />
            <h4>Wind</h4>
            <p>{weather.wind} m/s</p>
          </div>

          <div className="stat-card">
            <Eye size={22} />
            <h4>Visibility</h4>
            <p>{weather.visibility} km</p>
          </div>

          <div className="stat-card">
            <Gauge size={22} />
            <h4>Pressure</h4>
            <p>{weather.pressure} hPa</p>
          </div>
        </div>

        {/* Chart */}
        <div className="chart-section">
          <h3>6-Day Temperature Forecast</h3>

          <Bar
            data={{
              labels: forecast.map((d) => d.day),
              datasets: [
                {
                  data: forecast.map((d) => d.temp),
                  backgroundColor: "rgba(37,99,235,0.7)",
                  borderRadius: 8,
                  barThickness: 28,
                },
              ],
            }}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: { legend: { display: false } },
              scales: {
                x: { grid: { display: false } },
                y: { grid: { color: "rgba(0,0,0,0.05)" } },
              },
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default WeatherDashboard;
