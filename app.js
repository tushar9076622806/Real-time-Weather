
let url = "https://api.openweathermap.org/data/2.5/weather?q="
let api = "187bbe60fd359143708cad864f86e6f3";
let box1 = document.querySelector(".box1");
let box2 = document.querySelector(".box2");
let box3 = document.querySelector(".box3");
let startBtn = document.querySelector(".start");
let goBtn = document.querySelector(".btn");
let input = document.querySelector("input");
let searchBtn = document.querySelector(".searchicon");
let desc = document.querySelector("#desc");
let temp = document.querySelector("#temp");
let cityName = document.querySelector("#cityName");
let icons = document.querySelector(".description > img");
let humidity = document.querySelector("#humidity");
let wind = document.querySelector("#windSpeed");

function changeIcon(condition){
   let icon = {
    Clouds :"/assets/cloudy.webp",
    Rain : "/assets/rain.webp",
    Haze: "/assets/haze.png",
    Mist:"/assets/mist.png",
    Clean: "/assets/Clean.webp",
    Snow : "/assets/snow.webp"
   }
   icons.src = icon[condition] || "/assets/Clean.webp";
}

//login for using same login on different element
let isLoading = false;

let searchHandle = async () =>{
  let city = input.value;
    if( city && !isLoading){
      isLoading = true;

      await getWeather(city);

      isLoading = false;
    }
}

searchBtn.addEventListener("click",searchHandle);
input.addEventListener("keydown",(e)=>{
  if(e.key == "Enter")
    searchHandle();
});

startBtn.addEventListener("click",()=>{
  box1.classList.add("isActive");
  box2.classList.remove("isActive");
});
goBtn.addEventListener("click",()=>{
  box1.classList.remove("isActive");
  box3.classList.add("isActive");
});


async function getWeather(city){

  let finalUrl = `${url}${city}&appid=${api}`;
 let weather = await fetch(finalUrl).then(res=>res.json());
 console.log(weather);

 if(weather.cod == 404){
  box2.classList.add("isActive");
  box3.classList.remove("isActive");
  desc.textContent ="Description";
  temp.textContent = 0+"°C";
  cityName.textContent = "City Name";
  humidity.textContent = 0+"%";
  wind.textContent = 0+"km/hrs";
  input.value = "";
  icons.src = "/sunny.webp";
  return;
 }

  desc.textContent = weather.weather[0].description;
  temp.textContent = Math.round(weather.main.temp-273.15)+"°C";
  cityName.textContent = weather.name;
  humidity.textContent = weather.main.humidity+"%";
  wind.textContent = weather.wind.speed+"km";
  
  changeIcon(weather.weather[0].main);

}
