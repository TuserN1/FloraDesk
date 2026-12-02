import axios from "axios";
export async function loading_plants() {
    const data = await axios.get("./data/plants.json")
    const plants = data.data.plants
    if (!localStorage.getItem('plants')) {


        localStorage.setItem('plants', JSON.stringify(plants))
    }
}