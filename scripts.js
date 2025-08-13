//step-1 : Just wire DOM and click handler

const cityInput =document.getElementById('city-input');
const searchBtn= document.getElementById('search-btn');
const statusEle =document.getElementById('status');
const weatherEle=document.getElementById('weather');
const API_KEY ='14c490db9734850e2a61d0ee1cc6ec40';

async function getWeather(city) {
    try {
        statusEle.textContent = 'Loading...';
        weatherEle.textContent ='';
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
        const response = await fetch(url);
        if(!response.ok) {
            throw new Error(`City not found (${response.status})`);
        }
        const data =await response.json();
        //show weather data
        statusEle.textContent =`Weather for ${data.name} , ${data.sys.country}`;
        weatherEle.innerHTML =`
        <p>Temperature : ${data.main.temp} °C</p>
        <p>Condition : ${data.weather[0].description}</p>
        <p>Humidity : ${data.main.humidity}%</p>
        <p>Wind Speed : ${data.wind.speed} m/s</p>
        <p>Pressure : ${data.main.pressure} hPa</p>
        `;
    }
    catch (error){
        statusEle.textContent =`Error: ${error.message}`;
    } 
}


searchBtn.addEventListener('click', () =>{
    const city =cityInput.value.trim();
    if(!city){
        statusEle.textContent ='Please enter a city name';
        weatherEle.textContent='';
        return;
    }
    cityInput.value='';
    getWeather(city);
});