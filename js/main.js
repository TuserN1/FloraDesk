import * as plants_data from './data.js'
const plants =plants_data.plants

function plants_creation(plants){
    
    plants.forEach(element => {
        console.log(element);
        const plant_holder=document.createElement('div')
        const plant_image=document.createElement('img')
        const plant_catégory=document.createElement('span')
        const plant_science=document.createElement('span')
        const plant_contity=document.createElement('div')

        
        
    });

}
plants_creation(plants)
