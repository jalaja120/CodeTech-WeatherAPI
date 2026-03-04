document.getElementById("city").addEventListener("keypress",function(e){
if(e.key==="Enter"){
getWeather();
}
});

async function getWeather(){

const city=document.getElementById("city").value;

if(city===""){
alert("Please enter city");
return;
}

try{

// Get coordinates
const geo=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
const geoData=await geo.json();

const lat=geoData.results[0].latitude;
const lon=geoData.results[0].longitude;
const location=geoData.results[0].name;


// Get weather
const weather=await fetch(
`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,weathercode&current_weather=true&timezone=auto`
);

const data=await weather.json();

const temp=data.current_weather.temperature;
const wind=data.current_weather.windspeed;
const code=data.current_weather.weathercode;


// Weather condition logic
let icon="☀️";
let condition="Sunny";

if(code>1 && code<4){
icon="⛅";
condition="Cloudy";
document.body.style.background="linear-gradient(120deg,#757f9a,#d7dde8)";
}

if(code>60){
icon="🌧";
condition="Rain";
document.body.style.background="linear-gradient(120deg,#4e54c8,#8f94fb)";
}

if(code<=1){
icon="☀️";
condition="Sunny";
document.body.style.background="linear-gradient(120deg,#f6d365,#fda085)";
}


// Display location
document.getElementById("location").innerText=location;


// Show today's date
const today=new Date();

const options={
weekday:'long',
year:'numeric',
month:'long',
day:'numeric'
};

document.getElementById("todayDate").innerText=
today.toLocaleDateString("en-US",options);


// Display weather
document.getElementById("temperature").innerText="🌡 "+temp+" °C";
document.getElementById("wind").innerText="💨 Wind "+wind+" km/h";
document.getElementById("condition").innerText=condition;
document.getElementById("icon").innerText=icon;


// Previous 5 days
let forecastHTML="";

const days=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

for(let i=5;i>=1;i--){

let prevDay=new Date();
prevDay.setDate(today.getDate()-i);

let dayName=days[prevDay.getDay()];

forecastHTML+=`
<div class="day">
<p>${dayName}</p>
<p>${data.daily.temperature_2m_max[0]}°C</p>
</div>
`;

}

document.getElementById("forecast").innerHTML=forecastHTML;

}

catch{
alert("City not found");
}

}