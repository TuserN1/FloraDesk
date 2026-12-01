import * as plants_data from './data.js'
const plants =plants_data.plants


function plants_creation(plants){

    const plants_erea=document.querySelector('#plants_erea')
    const stock_contity=document.querySelector('#stock_contity')
    stock_contity.textContent=plants.length
    
    plants.forEach(element => {
        const plant_holder=document.createElement('div')
        const plant_buttons=document.createElement('div')
        const edit_button=document.createElement('button')
        const delete_button=document.createElement('button')
        const plant_image=document.createElement('img')
        const plant_content=document.createElement('div')
        const plant_name=document.createElement('h4')
        const plant_science=document.createElement('span')
        const plant_catégory=document.createElement('span')
        const plant_contity=document.createElement('span')
        const plant_price=document.createElement('span')

        plant_holder.classList.add('bg-white','rounded-md','shadow','p-3')
        plant_buttons.classList.add('flex','justify-between','gap-2','mb-2','px-4')
        edit_button.classList.add('border','rounded-md','px-2')
        delete_button.classList.add('border','rounded','px-2')
        plant_image.classList.add('w-full','h-32','rounded-md','object-cover')
        plant_content.classList.add('flex','flex-col','mt-2')
        plant_name.classList.add('font-bold')

        edit_button.textContent='Modifier'
        edit_button.id="plant_edit"
        delete_button.textContent='Supprimer'
        delete_button.id="plant_delete"
        plant_image.src=element.image
        plant_image.alt=element.name
        plant_name.textContent=element.name
        plant_science.textContent=element.scientificName
        plant_catégory.textContent=element.category
        plant_contity.textContent=`Stock : ${element.quantity}`
        plant_price.textContent=`${element.price} DH`

        if(element.quantity<=5){
            plant_contity.classList.add('text-red-600')
        }

        plants_erea.append(plant_holder)
        plant_holder.append(plant_buttons,plant_image,plant_content)
        plant_buttons.append(edit_button,delete_button)
        plant_content.append(plant_name,plant_science,plant_catégory,plant_contity,plant_price)
    });
}
plants_creation(plants)