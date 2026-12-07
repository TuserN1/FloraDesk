import axios from "axios";
import {plants_creation} from "./main.js"


export async function loading_plants() {

    const data = await axios.get("./data/plants.json")
    const plants = data.data.plants
    if (!localStorage.getItem('plants')) {


        localStorage.setItem('plants', JSON.stringify(plants))
    }

}


export async function cityData(){
    const wither_loader=document.querySelector('#meteo_loader')
    const wither_DISPLAY=document.querySelector('#meteo_display')
    wither_DISPLAY.style.display='none'
    wither_loader.style.display = 'block'
         const data = await axios.get("./data/citys.json")
    const citys = data.data.meteoData
    if (!localStorage.getItem('citys')) {


        localStorage.setItem('citys', JSON.stringify(citys))
    }

}
export function plants_storage_handeler(plants_change) {
    localStorage.setItem('plants', JSON.stringify(plants_change))
    return plants_creation()

}











export async function geo_api_ByName(object_city){
   try{ const url =new URL('https://geocoding-api.open-meteo.com/v1/search?')
    url.search = new URLSearchParams(object_city).toString()
    
    const geo_data = await axios.get(url.toString())
    const geo={current: 'temperature_2m,wind_speed_10m,precipitation,rain'}
    if (geo_data.data.results){
        geo.latitude=geo_data.data.results[0].latitude 
        geo.longitude =geo_data.data.results[0].longitude 
    }
    const wither_loader=document.querySelector('#meteo_loader')
      const wither_DISPLAY=document.querySelector('#meteo_display')
      wither_DISPLAY.style.display='block'
      wither_loader.style.display = 'none'
      return MeteoApi(geo)
    }catch(error){
        Swal.fire({
            icon: "error",
            title: `Ooops!..${error.title}`,
            text: error.message,
            
        });
    }




}


export async function MeteoApi(geo){
    
    
    try{ const url =new URL('https://api.open-meteo.com/v1/forecast?')
    url.search = new URLSearchParams(geo).toString()
    const City_Data=await axios.get(url.toString())
    return City_Data.data.current
    }catch(error){
        Swal.fire({
  icon: "error",
  title: `Ooops!..${error.message}`,
  text: "we have had trouble loading your meteo",
  
});
    }
    
    

}
export async function CurentMeteoApi(){
     window.navigator.geolocation.getCurrentPosition( 
    (position) => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;
      return latitude, longitude
    
    });
    const wither_loader=document.querySelector('#meteo_loader')
    wither_loader.style.display = 'none'
    

}
CurentMeteoApi()
