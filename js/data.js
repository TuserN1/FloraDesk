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
    const url =new URL('https://geocoding-api.open-meteo.com/v1/search?')
    url.search = new URLSearchParams(object_city).toString()
    
    const geo_data = await axios.get(url.toString())

    const geo={current: 'temperature_2m,wind_speed_10m,precipitation,rain'}
    if (geo_data.data.results){
        geo.latitude=geo_data.data.results[0].latitude 
        geo.longitude =geo_data.data.results[0].longitude 
    }

   return MeteoApi(geo)



}


export async function MeteoApi(geo){
    
    
     const url =new URL('https://api.open-meteo.com/v1/forecast?')
    url.search = new URLSearchParams(geo).toString()
    const City_Data=await axios.get(url.toString())
    
    return City_Data.data.current
    

}
export async function CurentMeteoApi(){
     window.navigator.geolocation.getCurrentPosition( 
    (position) => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;
      return latitude, longitude
    
    });
    

}
CurentMeteoApi()
