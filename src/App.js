import './App.css';
import Search from './component/search/search';
import CurrentWeather from './component/current-weather/current-weather';
import { WEATHER_API_URL, WEATHER_API_KEY } from './api';
import { useState } from 'react';

function App() {

  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);

  const handleSearchChange = (searchData) => {
    const [lat, lon] = searchData.value.split(",");

    const currentWeatherFetch = fetch(`${WEATHER_API_URL}/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`);
    const forecastFetch = fetch(`${WEATHER_API_URL}/forecast?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`);

    Promise.all([currentWeatherFetch, forecastFetch])
      .then((responses) => {
        return Promise.all([responses[0].json(), responses[1].json()]);
      })
      .then((data) => {
        setCurrentWeather({city: searchData.label, ...data[0]});
        setForecast({city: searchData.label, ...data[1]});
      })
      .catch((err) => console.log(err))
  }

  console.log(currentWeather);
  console.log(forecast);

  return (
    <div className="Container">
      <Search onSearchChange={handleSearchChange}/>
      {currentWeather && <CurrentWeather data={currentWeather} />}
    </div>
  );
}

export default App;

