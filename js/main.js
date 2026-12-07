import * as data_loader from "./data.js";




const plants = JSON.parse(localStorage.getItem('plants'))
const CITY_HOLDER = document.querySelector('#city_select')
const FORM_MODIF_BTN = document.querySelector('#modif')
const FORM_SAVE_BTN = document.querySelector("#add")
const ADD_MODIF_FORM = document.querySelector('#add_modif_form')
const ADD_BTN = document.querySelector('#new_plant')
const CANCLE_BTN = document.querySelector('.out')
const FILTER_INPUT_SEARCH = document.querySelector('#search_input')
const FILTER_INPUT_CATEGORY = document.querySelector('#categorie')
const SORTING_INPUT = document.querySelector('#tri')
const RESET_FILTER = document.querySelector('#reset_filter')
const cretique_counter = document.querySelector('#critique')
const OUT_OF_STOCK_COUNTER = document.querySelector('#out_of_stock')



const filter = {}
const PLANT_TEMPLATE = {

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






export function plants_creation(plants_data = plants) {
    data_loader.loading_plants()
    data_loader.cityData()
    addCityOptions()
    kpi_manager(plants)




    const plants_erea = document.querySelector('#plants_erea')
    plants_erea.textContent = ""
    plants_data.forEach(element => {



        const plant_holder = document.createElement('div')
        const plant_buttons = document.createElement('div')
        const edit_button = document.createElement('button')
        const delete_button = document.createElement('button')
        const plant_image = document.createElement('img')
        const plant_content = document.createElement('div')
        const CRETIC_BANER = document.createElement('span')
        const plant_name = document.createElement('h4')
        const plant_science = document.createElement('span')
        const plant_catégory = document.createElement('span')
        const plant_contity = document.createElement('span')
        const plant_price = document.createElement('span')


        plant_holder.classList.add('bg-white', 'rounded-md', 'shadow', 'p-3')
        plant_buttons.classList.add('flex', 'justify-between', 'w-full', 'mb-2', 'px-1', 'h-8')
        edit_button.classList.add('border', 'rounded-md', 'px-2','text-xs', 'bg-gray-100', 'hover:bg-gray-300')
        delete_button.classList.add('shadow-2xl', 'rounded', 'px-2', 'bg-red-100', 'hover:bg-red-300')
        plant_image.classList.add('w-full', 'h-45', 'rounded-xl', 'object-cover')
        plant_content.classList.add('flex', 'flex-col', 'mt-2', 'p-2')
        plant_name.classList.add('text-2xl', 'font-medium', 'text-heading', 'font-extrabold', 'pb-2')

        edit_button.textContent = 'Modifier'
        edit_button.id = "plant_edit"
        edit_button.dataset.id = element.id
        edit_button.value = "edit"
        delete_button.textContent = 'X'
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
            CRETIC_BANER.classList.add('bg-red-300', 'w-full','md:text-xs', 'rounded-md', 'flex', 'items-center', 'justify-center', 'mx-2')
            if (element.quantity == 0) {
                CRETIC_BANER.textContent = "out of stock"


            } else {
                CRETIC_BANER.textContent = "Stock critique"

            }


        } else {

        }

        plants_erea.append(plant_holder)
        plant_holder.append(plant_buttons, plant_image, plant_content)
        plant_buttons.append(edit_button, CRETIC_BANER, delete_button)
        plant_content.append(plant_name, plant_science, plant_catégory, plant_contity, plant_price)


    });



    plants_erea.addEventListener('click', (event) => {
        const clicked_btn = event.target.closest('button')
        if (clicked_btn.value == "edit") {
            const wizard = document.querySelector('#wizard')
            wizard.classList.toggle('hidden')
            const id = clicked_btn.dataset.id
            const plant = plants_data.find((e) => { return e.id == id })


            const FORM_MODIF_BTN = document.querySelector('#modif')
            const FORM_SAVE_BTN = document.querySelector("#add")
            FORM_SAVE_BTN.classList.add('hidden')
            FORM_MODIF_BTN.classList.remove('hidden')

            const ID_HIDDEN_INPUT = document.querySelector('#hidden_id')
            ID_HIDDEN_INPUT.value = plant.id

            const COMMUN_NAME = document.querySelector('#Commun')
            COMMUN_NAME.value = plant.name
            COMMUN_NAME.setAttribute('readonly', 'true')


            const SCIENTIFIC_NAME = document.querySelector('#scientific_add')
            SCIENTIFIC_NAME.value = plant.scientificName
            SCIENTIFIC_NAME.setAttribute('readonly', 'true')


            document.querySelector('#categorie_add').value = plant.category


            const PLANT_WATERING = document.querySelector('#wateringe_add')
            PLANT_WATERING.ariaPlaceholder = plant.watering
            PLANT_WATERING.setAttribute('readonly', 'true')


            const PLANT_EXPOSITION = document.querySelector('#exposition_add')
            PLANT_EXPOSITION.value = plant.exposition
            PLANT_EXPOSITION.setAttribute('readonly', 'true')

            document.querySelector('#Quantity').value = plant.quantity

            document.querySelector('#price').value = plant.price

            const PLANT_IMAGE = document.querySelector('#img_url')
            PLANT_IMAGE.value = plant.image
            PLANT_IMAGE.setAttribute('readonly', 'true')

        } else {
            const plantID = clicked_btn.dataset.id
            deletePlant(plantID)
        }

    })
    form_choices()
}
plants_creation()




function addCityOptions() {
    const citys = JSON.parse(localStorage.getItem('citys'))
    citys.forEach(city => {
        const option = document.createElement('option')
        option.textContent = city.names.en
        option.value = city.names.en
        CITY_HOLDER.append(option)

    });


}




ADD_BTN.addEventListener('click', () => {
    const wizard = document.querySelector('#wizard')
    wizard.classList.toggle('hidden')
    FORM_MODIF_BTN.classList.add('hidden')
    FORM_SAVE_BTN.classList.remove('hidden')
    document.querySelector('#Commun').removeAttribute('readonly', 'true')
    document.querySelector('#scientific_add').removeAttribute('readonly', 'true')
    document.querySelector('#img_url').removeAttribute('readonly', 'true')

})

CANCLE_BTN.addEventListener('click', () => {
    const wizard = document.querySelector('#wizard')
    wizard.classList.toggle('hidden')
    ADD_MODIF_FORM.reset()

})



function form_choices() {
    const catégories = [];
    const expositions = [];
    const waterings = [];
    const form_category = document.querySelector('#categorie_add')
    form_category.textcontent = ""
    const filter_category = document.querySelector('#categorie')
    filter_category.textcontent = ""
    const form_exposition = document.querySelector('#exposition_add')
    form_exposition.textContent = ""
    const form_watering = document.querySelector('#wateringe_add')
    form_watering.textcontent = ""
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






ADD_MODIF_FORM.addEventListener('submit', (event) => {
    event.preventDefault()
    if (validation(event)) {


        const form_data = Object.fromEntries(new FormData(event.target))
        if (event.submitter.value == "add") {
            add_plants(form_data);
            const wizard = document.querySelector('#wizard')
            wizard.classList.toggle('hidden')
            ADD_MODIF_FORM.reset()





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
            ADD_MODIF_FORM.reset()




        }
    }

})




//validataion function 
function validation(event) {
    let isValid = true
    const inputs = event.target.querySelectorAll('input')
    console.log(inputs);
    

    const CURENT_NAME = inputs[1].value
    const NAME_REGIX = /^[a-zA-Z]+( [a-zA-Z]+)?$/;
    const SPAN_MESSAGE_CURENT_NAME = inputs[1].nextElementSibling
    if (!NAME_REGIX.test(CURENT_NAME)) {
        
        
        isValid= false
    SPAN_MESSAGE_CURENT_NAME.classList.remove('hidden')
        
    
    }else SPAN_MESSAGE_CURENT_NAME.classList.add('hidden')

    const SCIENTIFIC_NAME = inputs[2].value
    const SCIENTIFIC_NAME_REGIX = /^[a-zA-Z]+( [a-zA-Z]+)?$/;
     const SPAN_MESSAGE_SCIENTIFIC_NAME = inputs[2].nextElementSibling
    if (!SCIENTIFIC_NAME_REGIX.test(SCIENTIFIC_NAME)) {
        
        
        isValid= false
    SPAN_MESSAGE_SCIENTIFIC_NAME.classList.remove('hidden')
        
    
    }else SPAN_MESSAGE_SCIENTIFIC_NAME.classList.add('hidden')

    const PRICE = inputs[4].value
    const PRICE_REGIX = /^(0\.(0[1-9]|[1-9]\d?)|[1-9]\d*(\.\d{1,2})?)$/
     const SPAN_MESSAGE_PRICE = inputs[4].nextElementSibling
    if (!PRICE_REGIX.test(PRICE)) {
        
        
        isValid= false
    SPAN_MESSAGE_PRICE.classList.remove('hidden')

     }else SPAN_MESSAGE_PRICE.classList.add('hidden')
    const QUANTITY = inputs[3].value
    const QUANTITY_REGIX= /^[1-9]\d*$/
    const SPAN_MESSAGE_QUANTITY = inputs[3].nextElementSibling
    if (!QUANTITY_REGIX.test(QUANTITY)) {
        
        
        isValid= false
    SPAN_MESSAGE_QUANTITY.classList.remove('hidden')
    }else SPAN_MESSAGE_QUANTITY.classList.add('hidden')

    const URL= inputs[5].value
    const SPAN_MESSAGE_URL=inputs[5].nextElementSibling
    const URL_REGIX=/^https?:\/\/[^\s/$.?#].[^\s]*\.(jpg|jpeg|png|webp)(\?.*)?$/
    if (!URL_REGIX.test(URL)) {
        
        
        isValid= false
    SPAN_MESSAGE_URL.classList.remove('hidden')
    }else SPAN_MESSAGE_URL.classList.add('hidden')




    if(!NAME_REGIX.test(CURENT_NAME)){

    }

    return isValid



}
// function form_validation(form_data){


// };
function add_plants(form_data) {
    const add_plant = { ...PLANT_TEMPLATE }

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


// applay modifs to the original aray in the local storage and refreshes the affichage
function modif_plant(object_index, plant_object) {

    const edited_plant = { ...PLANT_TEMPLATE }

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



// dashboard control et affichage des calcule
function kpi_manager(plants) {
    let total_value = 0;
    total_value += plants.reduce((a, b) => {
        return a + b.price * b.quantity

    }, Number())
    const totale_holder = document.querySelector('#money')
    totale_holder.textContent = `${total_value}DH`


    const critique_stock = plants.filter((e) => {
        return e.quantity <= 5
    })
    const out_of_stock = critique_stock.filter((e) => {
        return e.quantity == 0
    })

    cretique_counter.textContent = critique_stock.length
    if (out_of_stock.length) {
        OUT_OF_STOCK_COUNTER.parentElement.classList.remove('hidden')
    }
    OUT_OF_STOCK_COUNTER.textContent = out_of_stock.length


    const stock_reference = plants.filter((e) => {
        if (e.quantity != 0) {
            return e
        }
    })
    const reference_holder = document.querySelector('#reference')
    reference_holder.textContent = stock_reference.length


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
FILTER_INPUT_CATEGORY.addEventListener('change', () => {
    filter.category = FILTER_INPUT_CATEGORY.value
    Filltering_plants(filter, plants)

})
FILTER_INPUT_SEARCH.addEventListener('input', () => {
    filter.name = FILTER_INPUT_SEARCH.value

    Filltering_plants(filter, plants)

})
function Filltering_plants(filter, plants) {
    const filltered_plantes = plants.filter((element) => {

        const match_category = !filter.category || element.category == filter.category

        const match_name = !filter.name || element.name.toLowerCase().includes(filter.name.toLowerCase())

        return match_category && match_name

    })
    plants_creation(filltered_plantes)



}

RESET_FILTER.addEventListener('click', () => {

    plants_creation()
})



SORTING_INPUT.addEventListener('change', (e) => {
    sortingPlants(e.target.value, plants)




})


function sortingPlants(method, plants) {
    let sortedPlants = [];

    if (method == 'Toutes') {
        plants_creation()

    } else if (method == 'Prix décroissant') {
        sortedPlants = plants.toSorted((a, b) => {
            return b.price - a.price
        }



        )

    } else if (method == 'most') {
        sortedPlants = plants.toSorted((a, b) => {
            return b.quantity - a.quantity
        }



        )

    } else if (method == 'least') {
        sortedPlants = plants.toSorted((a, b) => {
            return a.quantity - b.quantity
        }



        )

    } else if (method == 'Prix croissant') {

        sortedPlants = plants.toSorted(
            (a, b) => {
                return a.price - b.price

            }

        )

    } else if (method == 'a_z') {

        sortedPlants = plants.toSorted(
            (a, b) => {
                return a.name.localeCompare(b.name)

            }

        )

    } else if (method == 'z_a') {

        sortedPlants = plants.toSorted(
            (a, b) => {
                return b.name.localeCompare(a.name)

            }

        )

    }



    plants_creation(sortedPlants)

}





//wether select city detection


CITY_HOLDER.addEventListener('change', async (e) => {
    const object_city = { count: 1 }
    if (!e.target.value) {
        const selectedWither = data_loader.CurentMeteoApi()
        witherDisplay(selectedWither)
    } else {
        object_city.name = e.currentTarget.value

        const selectedWither = data_loader.geo_api_ByName(object_city)
        witherDisplay(await selectedWither)
    }

})
CITY_HOLDER.dispatchEvent(new Event('change'));



function witherDisplay(wetherData) {


    const TEMP_HOLDER = document.querySelector('#temp')
    const WIND_HOLDER = document.querySelector('#wind')
    const PRECIPITATION_HOLDER = document.querySelector('#PRECIPITATION')
    const RAIN_HOLDER = document.querySelector('#rain')
    TEMP_HOLDER.textContent = `${wetherData.temperature_2m} C°`
    WIND_HOLDER.textContent = `${wetherData.wind_speed_10m} km/h`
    PRECIPITATION_HOLDER.textContent = `${wetherData.precipitation} %`
    RAIN_HOLDER.textContent = `${wetherData.rain} mm`

}