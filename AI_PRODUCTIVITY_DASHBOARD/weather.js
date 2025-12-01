// Simple weather fetch using OpenWeatherMap (client demo).
// ⚠️ For public sites, use a backend to hide API key.
const weatherBox = document.getElementById('weather-box');
const OPENWEATHER_KEY = ''; // <- paste API key here for quick demo (not recommended for prod)

async function loadWeather(){
  if(!OPENWEATHER_KEY){ weatherBox.innerHTML = '<small class="muted">OpenWeather key not set. Add key in js/weather.js</small>'; return; }
  try{
    const ipRes = await fetch('https://ipapi.co/json/');
    const loc = await ipRes.json();
    const r = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${loc.latitude}&lon=${loc.longitude}&units=metric&appid=${OPENWEATHER_KEY}`);
    const d = await r.json();
    weatherBox.innerHTML = `<div style="font-weight:700">${d.name} ${Math.round(d.main.temp)}°C</div><div class="muted">${d.weather[0].description}</div>`;
  }catch(e){
    weatherBox.innerHTML = '<small class="muted">Weather failed to load.</small>'; console.error(e);
  }
}
loadWeather();
