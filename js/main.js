import * as data_loader from "./data.js";
const plants = JSON.parse(localStorage.getItem('plants'))
function plants_storage_handeler(plants_change) {
    localStorage.setItem('plants', JSON.stringify(plants_change))
    plants_creation()

}
function plants_creation(plants_data = plants) {
    data_loader.loading_plants()

    const plants_erea = document.querySelector('#plants_erea')
    const stock_contity = document.querySelector('#stock_contity')
    const totale_holder = document.querySelector('#money')
    stock_contity.textContent = plants_data.length
    let total_value = 0;
    plants_data.forEach(element => {
        total_value += element.price;
        const plant_holder = document.createElement('div')
        const plant_buttons = document.createElement('div')
        const edit_button = document.createElement('button')
        const delete_button = document.createElement('button')
        const plant_image = document.createElement('img')
        const plant_content = document.createElement('div')
        const plant_name = document.createElement('h4')
        const plant_science = document.createElement('span')
        const plant_catégory = document.createElement('span')
        const plant_contity = document.createElement('span')
        const plant_price = document.createElement('span')

        plant_holder.classList.add('bg-white', 'rounded-md', 'shadow', 'p-3')
        plant_buttons.classList.add('flex', 'justify-between', 'gap-2', 'mb-2', 'px-4')
        edit_button.classList.add('border', 'rounded-md', 'px-2')
        delete_button.classList.add('border', 'rounded', 'px-2')
        plant_image.classList.add('w-full', 'h-32', 'rounded-md', 'object-cover')
        plant_content.classList.add('flex', 'flex-col', 'mt-2')
        plant_name.classList.add('font-bold')

        edit_button.textContent = 'Modifier'
        edit_button.id = "plant_edit"
        edit_button.dataset.id = element.id
        edit_button.value = "edit"
        delete_button.textContent = 'Supprimer'
        delete_button.id = "plant_delete"
        delete_button.value = "delete"
        delete_button.dataset.id = element.id
        plant_image.src = element.image
        plant_image.alt = element.name
        plant_name.textContent = element.name
        plant_science.textContent = element.scientificName
        plant_catégory.textContent = element.category
        plant_contity.textContent = `Stock : ${element.quantity}`
        plant_price.textContent = `${element.price} DH`

        if (element.quantity <= 5) {
            plant_contity.classList.add('text-red-600')
        }

        plants_erea.append(plant_holder)
        plant_holder.append(plant_buttons, plant_image, plant_content)
        plant_buttons.append(edit_button, delete_button)
        plant_content.append(plant_name, plant_science, plant_catégory, plant_contity, plant_price)

        plants_erea.addEventListener('click', (event) => {
            const clicked_btn = event.target.closest('button')
            if (clicked_btn.value == "edit") {
                const wizard = document.querySelector('#wizard')
                wizard.classList.toggle('hidden')
                const id = clicked_btn.dataset.id
                const plant = plants_data.find((e)=>{e.id=id})
                    plant_modify(id,plant)
            }

        })

    });
    form_choices()
    totale_holder.textContent = `${total_value}DH`
}
plants_creation()





const add_modif_form = document.querySelector('#add_modif_form')
const add_btn = document.querySelector('#new_plant')
const cancle_btn = document.querySelector('.out')
add_btn.addEventListener('click', () => {
    const wizard = document.querySelector('#wizard')
    wizard.classList.toggle('hidden')

})

cancle_btn.addEventListener('click', () => {
    const wizard = document.querySelector('#wizard')
    wizard.classList.toggle('hidden')
    add_modif_form.reset()

})



function form_choices() {
    const catégories = [];
    const expositions = [];
    const waterings = [];
    const form_category = document.querySelector('#categorie_add')
    const filter_category = document.querySelector('#categorie')
    const form_exposition = document.querySelector('#exposition_add')
    const form_watering = document.querySelector('#wateringe_add')
    plants.forEach((element) => {
        if (!catégories.includes(element.category)) {
            catégories.push(element.category)
            const category1 = document.createElement('option')
            const category2 = document.createElement('option')
            category1.textContent = element.category
            category2.textContent = element.category
            form_category.append(category1)
            filter_category.append(category2)

        }

        if (!expositions.includes(element.exposition)) {
            expositions.push(element.exposition)
            const exposition = document.createElement('option')
            exposition.textContent = element.exposition
            form_exposition.append(exposition)
        }

        if (!waterings.includes(element.watering)) {
            waterings.push(element.watering)
            const watering = document.createElement('option')
            watering.textContent = element.watering
            form_watering.append(watering)
        }

    });
}

const plant_template = {

    id: null,
    name: null,
    scientificName: null,
    category: null,
    exposition: null,
    watering: null,
    quantity: null,
    price: null,
    image: null

}

add_modif_form.addEventListener('submit', (event) => {
    event.preventDefault()
    console.log(event.submitter.value)
    if (event.submitter.value == "add") {
        const form_data = Object.fromEntries(new FormData(event.target))
        add_plants(form_data);
        const wizard = document.querySelector('#wizard')
        wizard.classList.toggle('hidden')
        add_modif_form.reset()




    } else {


    }

})
// function form_validation(form_data){


// };
function add_plants(form_data) {
    const add_plant = { ...plant_template }

    console.log(form_data)
    Object.keys(add_plant).forEach(key => {
        console.log("this is key", key);

        if (key == "id") {
            add_plant.id = Date.now();

        } else {

            console.log(form_data[key]);
            add_plant[key] = form_data[key]
        }


    });
    plants.push(add_plant)

    plants_storage_handeler(plants)




}



function plant_modify() {



}
