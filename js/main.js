import * as data_loader from "./data.js";
const plants = JSON.parse(localStorage.getItem('plants'))
const CITY_HOLDER=document.querySelector('#city_select')

export function plants_creation(plants_data = plants) {
    data_loader.loading_plants()
    data_loader.cityData()
    addCityOptions()
    kpi_manager(plants)

    const plants_erea = document.querySelector('#plants_erea')
    plants_erea.textContent = ""
    const totale_holder = document.querySelector('#money')
    let total_value = 0;
    plants_data.forEach(element => {
        
        total_value += Number(element.price);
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


    });
    plants_erea.addEventListener('click', (event) => {
        const clicked_btn = event.target.closest('button')
        if (clicked_btn.value == "edit") {
            const wizard = document.querySelector('#wizard')
            wizard.classList.toggle('hidden')
            const id = clicked_btn.dataset.id
            const plant = plants_data.find((e) => { return e.id == id })


            const form_modif_btn = document.querySelector('#modif')
            const form_save_btn = document.querySelector("#add")
            form_save_btn.classList.add('hidden')
            form_modif_btn.classList.remove('hidden')

            document.querySelector('#hidden_id').value = plant.id
            document.querySelector('#Commun').value = plant.name
            document.querySelector('#scientific_add').value = plant.scientificName
            document.querySelector('#categorie_add').value = plant.category
            document.querySelector('#wateringe_add').value = plant.watering
            document.querySelector('#exposition_add').value = plant.exposition
            document.querySelector('#Quantity').value = plant.quantity
            document.querySelector('#price').value = plant.price
            document.querySelector('#img_url').value = plant.image

        } else {
            const plantID = clicked_btn.dataset.id
            deletePlant(plantID)
        }

    })
    form_choices()
    totale_holder.textContent = `${total_value}DH`
}
plants_creation()




function addCityOptions(){
    const citys=JSON.parse(localStorage.getItem('citys'))
        citys.forEach(city => {
            const option=document.createElement('option')
             option.textContent=city.names.en
             option.value=city.names.en
             CITY_HOLDER.append(option)
            
        });

    
}




const form_modif_btn = document.querySelector('#modif')
const form_save_btn = document.querySelector("#add")
const add_modif_form = document.querySelector('#add_modif_form')
const add_btn = document.querySelector('#new_plant')
const cancle_btn = document.querySelector('.out')
add_btn.addEventListener('click', () => {
    const wizard = document.querySelector('#wizard')
    wizard.classList.toggle('hidden')
    form_modif_btn.classList.add('hidden')
    form_save_btn.classList.remove('hidden')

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
    const form_data = Object.fromEntries(new FormData(event.target))
    if (event.submitter.value == "add") {
        add_plants(form_data);
        const wizard = document.querySelector('#wizard')
        wizard.classList.toggle('hidden')
        add_modif_form.reset()




    }
    if (event.submitter.value == "modif") {
        const id_to_modify = document.querySelector('#hidden_id').value
        const plant_index = plants.findIndex((element) => {
            if (element.id == id_to_modify) {
                return element

            }

        })

        modif_plant(plant_index, form_data)
        const wizard = document.querySelector('#wizard')
        wizard.classList.toggle('hidden')
        add_modif_form.reset()




    }

})
// function form_validation(form_data){


// };
function add_plants(form_data) {
    const add_plant = { ...plant_template }

    Object.keys(add_plant).forEach(key => {


        if (key == "id") {
            add_plant.id = Date.now();

        } else {

            add_plant[key] = form_data[key]
        }


    });
    plants.push(add_plant)

    data_loader.plants_storage_handeler(plants)




}



function modif_plant(object_index, plant_object) {

    const edited_plant = { ...plant_template }

    Object.keys(edited_plant).forEach(key => {



        if (key != 'id') { edited_plant[key] = plant_object[key] }

    });


    plants[object_index].name = edited_plant.name
    plants[object_index].scientificName = edited_plant.scientificName
    plants[object_index].category = edited_plant.category
    plants[object_index].exposition = edited_plant.exposition
    plants[object_index].watering = edited_plant.watering
    plants[object_index].quantity = edited_plant.quantity
    plants[object_index].price = edited_plant.price
    plants[object_index].image = edited_plant.image
    data_loader.plants_storage_handeler(plants)
    plants_creation()




}


function kpi_manager(plants) {
    const critique_stock = plants.filter((e) => {
        return e.quantity <= 5
    })

    const cretique_counter = document.querySelector('#critique')
    cretique_counter.textContent = critique_stock.length

    const stock_reference = plants.length
    const reference_holder = document.querySelector('#reference')
    reference_holder.textContent = stock_reference


    let stock_totale = 0
    plants.forEach((e) => {

        stock_totale += Number(e.quantity)
    })
    const stock_contity = document.querySelector('#stock_contity')
    stock_contity.textContent = stock_totale
}








function deletePlant(plantID) {
    const DeletePlantId = plants.findIndex((element) => {
        if (element.id == plantID) {
            return element

        }
    })
    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"



    }).then((result) => {



        if (result.isConfirmed) {
            Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success"

            }


            )
            plants.splice(DeletePlantId, 1)
            data_loader.plants_storage_handeler(plants)

        };

    });

}

const filter = {}

const filter_input_category = document.querySelector('#categorie')
filter_input_category.addEventListener('change', () => {
    filter.category = filter_input_category.value
    Filltering_plants(filter, plants)

})
const filter_input_search = document.querySelector('#search_input')
filter_input_search.addEventListener('input', () => {
    filter.name = filter_input_search.value
    console.log('this is the filter', filter);

    Filltering_plants(filter, plants)

})
function Filltering_plants(filter, plants) {
    const filltered_plantes = plants.filter((element) => {
        if (Object.keys(filter).length != 0) {
            console.log(filter);

            if (Object.keys(filter).length == 1) {

                console.log('in1');

                if (element.category == filter.category || element.name.toLowerCase() == filter.name.toLowerCase()) {
                    console.log('in2');

                    return element
                }

            } else {
                if (element.category == filter.category && element.name.toLowerCase() == filter.name.toLowerCase()
                ) {
                    return element
                }
            }
        } else return plants


    })
    plants_creation(filltered_plantes)
    console.log('filterd data', filltered_plantes, filter);



}

const reset_filter = document.querySelector('#reset_filter')
reset_filter.addEventListener('click', () => {

    plants_creation()
})



const sorting_input=document.querySelector('change',sortingPlants)
function sortingPlants(method){
    const sortedPlants= plants.toSorted((a,b)=>{
        a.method-b.method

    })


}





//wether select city detection

CITY_HOLDER.addEventListener('change',async(e)=>{
    const object_city={count: 1}
    object_city.name=e.currentTarget.value
    const curentWither= data_loader.geo_api_ByName(object_city)

    
     witherDisplay(await curentWither)
})

 function witherDisplay( wetherData){
    console.log(  wetherData
    );
    
    const TEMP_HOLDER=document.querySelector('#temp')
    const WIND_HOLDER=document.querySelector('#wind')
    const PRECIPITATION_HOLDER=document.querySelector('#PRECIPITATION')
    const RAIN_HOLDER=document.querySelector('#rain')
    TEMP_HOLDER.textContent=`${wetherData.temperature_2m}%`
    WIND_HOLDER.textContent=`${wetherData.wind_speed_10m}%`
    PRECIPITATION_HOLDER.textContent=`${wetherData.precipitation}%`
    RAIN_HOLDER.textContent=`${wetherData.rain}%`

}