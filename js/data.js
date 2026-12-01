import axios from "axios";
const data= await axios.get("./data/plants.json")
export const plants= data.data.plants