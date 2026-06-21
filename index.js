//WEATHER APP

const weatherForm = document.querySelector(".weatherForm");
const addressInput= document.querySelector(".addressInput");
const card = document.querySelector(".card");
const APIKEY ="9645d7d7aaf092acf4108dc388992019";
const humidityDisplay = document.querySelector(".humidityDisplay");
const descriptionDisplay = document.querySelector(".discriptionDisplay");
const tempDisplay = document.querySelector(".tempDisplay");
const weatherImoji = document.querySelector(".weatherImoji");

weatherForm.addEventListener("submit", async event =>{
    event.preventDefault();
    const address=addressInput.value;

    if(address){
        try{
            const weatherData=await getWeatherData(address);
            displayWeatherInfo(weatherData);

        }
        catch(error){
            console.error(error);
            displayError(error);
        }

    }
    else{
        displayError("please enter address")
    }
});
async function getWeatherData(address) {
    
    const apiurl =`https://api.openweathermap.org/data/2.5/weather?q=${address}&appid=${APIKEY}`;
    const response=await fetch(apiurl);
    console.log(response);

    if(!response.ok){
        throw new Error("address not exists!");
    }
    return await response.json();
}
async function displayWeatherInfo(data) {
    const{name:address, main : {temp,humidity}, weather:[{description,id}]}=data;

    card.textContent="";
    card.style.display="flex";

    const addressDisplay=document.createElement("h1");
    const tempDisplay=document.createElement("p");
    const humidityDisplay=document.createElement("p");
    const descriptionDisplay=document.createElement("p");
    const weatherImoji=document.createElement("p");

    addressDisplay.textContent=address;
    const tempInCelsius = (temp - 273.15).toFixed(1); 
    tempDisplay.textContent = `${tempInCelsius}°C`;
    humidityDisplay.textContent =`Humidity:${humidity}`;
    descriptionDisplay.textContent=description;
    weatherImoji.textContent=getWeatherImoji(id);

    addressDisplay.classList.add("addressDisplay");
    tempDisplay.classList.add("tempDisplay");
    humidityDisplay.classList.add("humidityDisplay");
    descriptionDisplay.classList.add("descriptionDisplay");
    weatherImoji.classList.add("weatherImoji");

  

    card.appendChild(addressDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(humidityDisplay);
    card.appendChild(descriptionDisplay);
    card.appendChild(weatherImoji);


}
function getWeatherImoji(weatherId){
    switch(true){
        case(weatherId>=200 && weatherId<300):
            return"⚡";

        case(weatherId>=300 && weatherId<400):
            return"🌧️";

        case(weatherId>=500 && weatherId<600):
            return"⛈️";

        
        case(weatherId>=600 && weatherId<700):
            return"🌨️";
        
        case(weatherId>=700 && weatherId<800):
            return"🌫️";
         
        case(weatherId===800):
            return"🌞";
        case(weatherId>=801 && weatherId<809):
            return"😶‍🌫️";
        default:
            return"Unknown";
        
    }

}
function displayError(message){
    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = message;
    errorDisplay.classList.add("errorDisplay");

    card.textContent="";
    card.style.display=  "flex";
    card.appendChild(errorDisplay);


}