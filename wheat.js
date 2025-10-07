let h=document.querySelector("h2");
let forecast= document.querySelector(".forecast");
let humidity= document.getElementById("humidity");
let btn= document.getElementById("searchBtn");
btn.addEventListener("click",function(e){
    e.preventDefault();
    const myapi="54bdf0b1aabae3b55c421541f4a5b25f";
    let city= document.getElementById("city").value;
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${myapi}`)
    .then(response=> response.json())
    .then(data => {
        console.log(data);
        h.innerHTML=data.name;
        let max=document.getElementById("max").innerHTML=`${data.main.temp_max} °F`;
        let description= document.getElementById("description").innerHTML=`${data.weather[0].description}`;
        humidity.innerHTML=` humidity: ${data.main.humidity} %`;
        let wind= document.getElementById("wind").innerHTML=`Wind Speed: ${data.wind.speed} mph`;
        let temp= document.getElementById("temp").innerHTML=`temp: ${data.main.temp}`;
        const iconUrl=`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
        const imgEl = document.getElementById("weatherIcon");
        imgEl.setAttribute("src", iconUrl);
         const iconrl=`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
        const imgE = document.getElementById("weatherIcons");
        imgE.setAttribute("src", iconrl);
        let high= document.getElementById("high").innerHTML= `H: ${data.main.temp_max}°C`;
        let low= document.getElementById("low").innerHTML= `L: ${data.main.temp_min}°C`;
        })
    .catch(err =>{
        console.log("error: "+err);
    });
    fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${myapi}`)
    .then(response => response.json())
    .then(data => {
        console.log(data);
         const iconrls=`https://openweathermap.org/img/wn/${data.list[0].weather[0].icon}@2x.png`;
        const imgEes = document.getElementById("weatherIcones");
        imgEes.setAttribute("src", iconrls);
        let highs= document.getElementById("highs").innerHTML= `H: ${data.list[0].main.temp_max}°C`;
        let lows= document.getElementById("lows").innerHTML= `L: ${data.list[0].main.temp_min}°C`;
        
    })
    .catch(error =>{
        console.log("err: "+error);
    });
});