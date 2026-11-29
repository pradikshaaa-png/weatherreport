import { useState } from "react";
import axios from "axios";

function Weather()
{
    const[city,setcity]=useState("")

    const[weather,setweather]=useState("")

    const[temp,settemp]=useState("")

    const[desc,setdesc]=useState("")

    const [error, seterror] = useState("");

      const [bgImage, setbgImage] = useState(
        "https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=1600&q=80"
    );

    function handlecity (evt){
    setcity(evt.target.value)
    }
    function getWeather(evt){
        evt.preventDefault();

        if (city.trim() === "") {
            seterror("Please enter a city name");
            return;
        }
        seterror("");

        var weatherData = axios(
    `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city.trim())}&appid=0c33270c49a47672cfc2a1531d25679e&units=metric`
)
    weatherData.then (function(success){console.log(success.data)
        var condition = success.data.weather[0].main
        setweather(condition)
        settemp(success.data.main.temp)
        setdesc(success.data.weather[0].description)

        if (condition === "Clear") {
                setbgImage(
                    "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1600&q=80"
                );
            }
            else if (condition === "Clouds") {
                setbgImage(
                    "https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=1600&q=80"
                );
            }
            else if (condition === "Rain" || condition === "Drizzle") {
                setbgImage(
                    "https://images.unsplash.com/photo-1519692933481-e162a57d6721?auto=format&fit=crop&w=1600&q=80"
                );
            }
            else if (condition === "Thunderstorm") {
                setbgImage(
                    "https://images.unsplash.com/photo-1501691223387-dd0500403074?auto=format&fit=crop&w=1600&q=80"
                );
            }
            else if (
                condition === "Mist" ||
                condition === "Fog" ||
                condition === "Haze"
            ) {
                setbgImage(
                    "https://images.unsplash.com/photo-1485236715568-ddc5ee6ca227?auto=format&fit=crop&w=1600&q=80"
                );
            }
            else if (condition === "Snow") {
                setbgImage(
                    "https://images.unsplash.com/photo-1418985991508-e47386d96a71?auto=format&fit=crop&w=1600&q=80"
                );
            }
            else {
                setbgImage(
                    "https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=1600&q=80"
                );
            }
        })

    .catch(function() {

            seterror("City not found! Please enter a valid city name.");

            setweather("");
            settemp("");
            setdesc("");

        })
}

    return(
        <div className="relative min-h-screen bg-cover bg-center bg-no-repeat flex justify-center items-center p-5 sm:p-10"  style={{backgroundImage: `url(${bgImage})`}}>
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 bg-white/80 backdrop-blur-md p-10 rounded-xl shadow-lg w-full max-w-xl">
            <h1 className="text-3xl font-bold text-blue-900"> Weather Report</h1>
            <p> I can give you a weather report about your city ! </p>
            <input onChange={handlecity} type="text" placeholder="Enter city name" className="mt-2 border border-blue-300 rounded-md p-3 w-full"></input>
            {error && (<p className="text-red-600 text-sm font-medium mt-2">{error} </p>)}
            <button onClick={getWeather} className="bg-blue-600 text-white p-3 rounded-md mt-2 hover:bg-blue-800">Get Report </button>
            
            <div className="mt-5 bg-blue-50 p-5 rounded-lg text-blue-900">      
            <p><b>Weather : </b>{weather}</p>
            <p><b>Temperature :{temp} °C</b></p>
            <p><b>Description :{desc} </b> </p>
            </div>
        </div>
         </div>
    )
}

export default Weather