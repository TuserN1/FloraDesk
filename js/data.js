import axios from "axios";
import {plants_creation} from "./main.js"
export async function loading_plants() {
    const data = await axios.get("./data/plants.json")
    const plants = data.data.plants
    if (!localStorage.getItem('plants')) {


        localStorage.setItem('plants', JSON.stringify(plants))
    }
}
export function plants_storage_handeler(plants_change) {
    localStorage.setItem('plants', JSON.stringify(plants_change))
    return plants_creation()

}