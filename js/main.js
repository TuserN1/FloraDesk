import * as data_loader from "./data.js";




const plants = JSON.parse(localStorage.getItem('plants'))
const cityHolder = document.querySelector('#city_select')
const formModifBtn = document.querySelector('#modif')
const formSaveBtn = document.querySelector("#add")
const addModifForm = document.querySelector('#add_modif_form')
const addBtn = document.querySelector('#new_plant')
const cancleBtn = document.querySelector('.out')
const filterInputSearch = document.querySelector('#search_input')
const filterInputCategory = document.querySelector('#categorie')
const sortingInput = document.querySelector('#tri')
const resetFilter = document.querySelector('#reset_filter')
const cretiqueCounter = document.querySelector('#critique')
const outOfStockCounter = document.querySelector('#out_of_stock')



const filter = {}
const plantsTemplate = {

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




    const plantsErea = document.querySelector('#plants_erea')
    plantsErea.textContent = ""
    plants_data.forEach(element => {



        const plantHolder = document.createElement('div')
        const plantButtons = document.createElement('div')
        const editButton = document.createElement('button')
        const deleteButton = document.createElement('button')
        const plantImage = document.createElement('img')
        const plantContent = document.createElement('div')
        const creticBanner = document.createElement('span')
        const plantName = document.createElement('h4')
        const plantScience = document.createElement('span')
        const plantCatégory = document.createElement('span')
        const plantQuantity = document.createElement('span')
        const plantPrice = document.createElement('span')


        plantHolder.classList.add('bg-white', 'rounded-md', 'shadow', 'p-3')
        plantButtons.classList.add('flex', 'justify-between', 'w-full', 'mb-2', 'px-1', 'h-8')
        editButton.classList.add('border', 'rounded-md', 'px-2','text-xs', 'bg-gray-100', 'hover:bg-gray-300')
        deleteButton.classList.add('shadow-2xl', 'rounded', 'px-2', 'bg-red-100', 'hover:bg-red-300')
        plantImage.classList.add('w-full', 'h-45', 'rounded-xl', 'object-cover')
        plantContent.classList.add('flex', 'flex-col', 'mt-2', 'p-2')
        plantName.classList.add('text-2xl', 'font-medium', 'text-heading', 'font-extrabold', 'pb-2')

        editButton.textContent = 'Modifier'
        editButton.id = "plant_edit"
        editButton.dataset.id = element.id
        editButton.value = "edit"
        deleteButton.textContent = 'X'
        deleteButton.id = "plant_delete"
        deleteButton.value = "delete"
        deleteButton.dataset.id = element.id
        plantImage.src = element.image
        plantImage.alt = element.name
        plantName.textContent = element.name
        plantScience.textContent = element.scientificName
        plantCatégory.textContent = element.category
        plantQuantity.textContent = `Stock : ${element.quantity}`
        plantPrice.textContent = `${element.price} DH`

        if (element.quantity <= 5) {
            plantQuantity.classList.add('text-red-600')
            creticBanner.classList.add('bg-red-300', 'w-full','md:text-xs', 'rounded-md', 'flex', 'items-center', 'justify-center', 'mx-2')
            if (element.quantity == 0) {
                creticBanner.textContent = "out of stock"


            } else {
                creticBanner.textContent = "Stock critique"

            }


        } else {

        }

        plantsErea.append(plantHolder)
        plantHolder.append(plantButtons, plantImage, plantContent)
        plantButtons.append(editButton, creticBanner, deleteButton)
        plantContent.append(plantName, plantScience, plantCatégory, plantQuantity, plantPrice)


    });


    //add delete buttons
    plantsErea.addEventListener('click', (event) => {
        const clickedBtn = event.target.closest('button')
        if (clickedBtn.value == "edit") {
            const wizard = document.querySelector('#wizard')
            wizard.classList.toggle('hidden')
            const id = clickedBtn.dataset.id
            const plant = plants_data.find((e) => { return e.id == id })


            const formModifBtn = document.querySelector('#modif')
            const formSaveBtn = document.querySelector("#add")
            formSaveBtn.classList.add('hidden')
            formModifBtn.classList.remove('hidden')

            const idHiddenInput = document.querySelector('#hidden_id')
            idHiddenInput.value = plant.id

            const communName = document.querySelector('#Commun')
            communName.value = plant.name
            communName.setAttribute('readonly', 'true')


            const scientificName = document.querySelector('#scientific_add')
            scientificName.value = plant.scientificName
            scientificName.setAttribute('readonly', 'true')


            document.querySelector('#categorie_add').value = plant.category


            const plantWatering = document.querySelector('#wateringe_add')
            plantWatering.ariaPlaceholder = plant.watering
            plantWatering.setAttribute('readonly', 'true')


            const plantExposition = document.querySelector('#exposition_add')
            plantExposition.value = plant.exposition
            plantExposition.setAttribute('readonly', 'true')

            document.querySelector('#Quantity').value = plant.quantity

            document.querySelector('#price').value = plant.price

            const plantImage = document.querySelector('#img_url')
            plantImage.value = plant.image
            plantImage.setAttribute('readonly', 'true')

        } else {
            const plantID = clickedBtn.dataset.id
            deletePlant(plantID)
        }

    })
    form_choices()
}
plants_creation()







// delete function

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






addBtn.addEventListener('click', () => {
    const wizard = document.querySelector('#wizard')
    wizard.classList.toggle('hidden')
    formModifBtn.classList.add('hidden')
    formSaveBtn.classList.remove('hidden')
    document.querySelector('#Commun').removeAttribute('readonly', 'true')
    document.querySelector('#scientific_add').removeAttribute('readonly', 'true')
    document.querySelector('#img_url').removeAttribute('readonly', 'true')

})

cancleBtn.addEventListener('click', () => {
    const wizard = document.querySelector('#wizard')
    wizard.classList.toggle('hidden')
    addModifForm.reset()

})


//form function

addModifForm.addEventListener('submit', (event) => {
    event.preventDefault()
    if (validation(event)) {


        const formData = Object.fromEntries(new FormData(event.target))
        if (event.submitter.value == "add") {
            add_plants(formData);
            const wizard = document.querySelector('#wizard')
            wizard.classList.toggle('hidden')
            addModifForm.reset()





        }
        if (event.submitter.value == "modif") {
            const idToModify = document.querySelector('#hidden_id').value
            const plantIndex = plants.findIndex((element) => {
                if (element.id == idToModify) {
                    return element

                }

            })

            modif_plant(plantIndex, formData)
            const wizard = document.querySelector('#wizard')
            wizard.classList.toggle('hidden')
            addModifForm.reset()




        }
    }

})





//validataion function 
function validation(event) {
    let isValid = true
    const inputs = event.target.querySelectorAll('input')
    console.log(inputs);
    

    const currentName = inputs[1].value
    const nameRegix = /^[a-zA-Z]+( [a-zA-Z]+)?$/;
    const spanMessageCurentName = inputs[1].nextElementSibling
    if (!nameRegix.test(currentName)) {
        
        
        isValid= false
    spanMessageCurentName.classList.remove('hidden')
        
    
    }else spanMessageCurentName.classList.add('hidden')

    const scientificName = inputs[2].value
    const scientificnameRegix = /^[a-zA-Z]+( [a-zA-Z]+)?$/;
     const SPAN_MESSAGE_scientificName = inputs[2].nextElementSibling
    if (!scientificnameRegix.test(scientificName)) {
        
        
        isValid= false
    SPAN_MESSAGE_scientificName.classList.remove('hidden')
        
    
    }else SPAN_MESSAGE_scientificName.classList.add('hidden')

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




    if(!nameRegix.test(currentName)){

    }

    return isValid



}



//creat the object of plant and add

function add_plants(formData) {
    const add_plant = { ...plantsTemplate }

    Object.keys(add_plant).forEach(key => {


        if (key == "id") {
            add_plant.id = Date.now();

        } else {

            add_plant[key] = formData[key]
        }


    });
    plants.push(add_plant)

    data_loader.plants_storage_handeler(plants)




}


// applay modifs to the original aray in the local storage and refreshes the affichage
function modif_plant(object_index, plant_object) {

    const edited_plant = { ...plantsTemplate }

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





function addCityOptions() {
    const citys = JSON.parse(localStorage.getItem('citys'))
    citys.forEach(city => {
        const option = document.createElement('option')
        option.textContent = city.names.en
        option.value = city.names.en
        cityHolder.append(option)

    });


}




function form_choices() {
    const catégories = [];
    const expositions = [];
    const waterings = [];
    const formCategory = document.querySelector('#categorie_add')
    formCategory.textcontent = ""
    const filterCategory = document.querySelector('#categorie')
    filterCategory.textcontent = ""
    const formExposition = document.querySelector('#exposition_add')
    formExposition.textContent = ""
    const formWatering = document.querySelector('#wateringe_add')
    formWatering.textcontent = ""
    plants.forEach((element) => {
        if (!catégories.includes(element.category)) {
            catégories.push(element.category)
            const category1 = document.createElement('option')
            const category2 = document.createElement('option')
            category1.textContent = element.category
            category2.textContent = element.category
            formCategory.append(category1)
            filterCategory.append(category2)

        }

        if (!expositions.includes(element.exposition)) {
            expositions.push(element.exposition)
            const exposition = document.createElement('option')
            exposition.textContent = element.exposition
            formExposition.append(exposition)
        }

        if (!waterings.includes(element.watering)) {
            waterings.push(element.watering)
            const watering = document.createElement('option')
            watering.textContent = element.watering
            formWatering.append(watering)
        }

    });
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

    cretiqueCounter.textContent = critique_stock.length
    if (out_of_stock.length) {
        outOfStockCounter.parentElement.classList.remove('hidden')
    }
    outOfStockCounter.textContent = out_of_stock.length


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






filterInputCategory.addEventListener('change', () => {
    filter.category =filterInputCategory.value
    Filltering_plants(filter, plants)

})
filterInputSearch.addEventListener('input', () => {
    filter.name = filterInputSearch.value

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

resetFilter.addEventListener('click', () => {

    plants_creation()
})



sortingInput.addEventListener('change', (e) => {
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


cityHolder.addEventListener('change', async (e) => {
    const objectCity = { count: 1 }
    if (!e.target.value) {
        const selectedWither = data_loader.CurentMeteoApi()
        witherDisplay(selectedWither)
    } else {
        objectCity.name = e.currentTarget.value

        const selectedWither = data_loader.geo_api_ByName(objectCity)
        witherDisplay(await selectedWither)
    }

})
cityHolder.dispatchEvent(new Event('change'));



function witherDisplay(wetherData) {


    const tempHolder = document.querySelector('#temp')
    const windHolder = document.querySelector('#wind')
    const percipitationHolder = document.querySelector('#PRECIPITATION')
    const rainHolder = document.querySelector('#rain')
    tempHolder.textContent = `${wetherData.temperature_2m} C°`
    windHolder.textContent = `${wetherData.wind_speed_10m} km/h`
    percipitationHolder.textContent = `${wetherData.precipitation} %`
    rainHolder.textContent = `${wetherData.rain} mm`

}