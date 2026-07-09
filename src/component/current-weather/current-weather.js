import "./current-weather.css";

const currentWeather = () => {
  return (
    <div className="weather">
      <div className="top">
        <p className="city">New York</p>
        <p className="weather-description">Sunny</p>
      </div>
      <div>
        <img alt="weather" className="weather-icon" src="icons/01d.png" />
      </div>
      <div className="bottom">
        <p className="temperature">20°C</p>
        <div className="details">
            <div ClassName="parameter-row">
                <span className="parameter-label">Details</span>
            </div>
             <div ClassName="parameter-row">
                <span className="parameter-label">Feels like</span>
                <span className="parameter-value">18°C</span>
            </div>
            <div ClassName="parameter-row">
                <span className="parameter-label">wind</span>
                <span className="parameter-value">2km/h</span>
            </div>
            <div ClassName="parameter-row">
                <span className="parameter-label">humidity</span>
                <span className="parameter-value">18%</span>
            </div>
            <div ClassName="parameter-row">
                <span className="parameter-label">pressure</span>
                <span className="parameter-value">1013 hPa</span>
            </div>
        </div>
      </div>
    </div>
  );
};
export default currentWeather;
