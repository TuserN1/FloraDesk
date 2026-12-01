import axios from "axios";
const data= await axios.get("./data/plants.json")
export const plants= structuredClone(data.data.plants)
console.log(plants);


localStorage.setItem('plants',JSON.stringify(plants))
