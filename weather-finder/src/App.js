import { useState } from "react";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

  const getWeather = async () => {
    if (!city) return;

    setLoading(true);
    setErrorMessage("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();

      setWeather({
        city: data.name,
        temp: data.main.temp,
        condition: data.weather[0].main,
      });
    } catch (error) {
      setErrorMessage("City not found");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>WEATHER FINDER APP</h1>

      <div className="weather-box">
        <h2>WELCOME</h2>

        <input
          type="text"
          placeholder="Enter City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={getWeather}>SEARCH</button>

        {loading && <p className="message">Loading...</p>}

        {errorMessage && <p className="message">{errorMessage}</p>}

        {weather && (
          <div className="weather-info">
            <h3>{weather.city}</h3>
            <p>Temperature: {weather.temp}°C</p>
            <p>Condition: {weather.condition}</p>
          </div>
        )}
      </div>
    </div>
  );
}