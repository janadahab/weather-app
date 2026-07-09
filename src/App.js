import './App.css';
import Search from './component/search/search';
import CurrentWeather from './component/current-weather/current-weather';

function App() {

  const handleSearchChange = (searchData) => {
    console.log(searchData);
  }

  return (
    <div className="Container">
      <Search onSearchChange={handleSearchChange}/>
      <CurrentWeather />
    </div>
  );
}

export default App;
