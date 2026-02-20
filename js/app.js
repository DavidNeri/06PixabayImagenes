import { form} from "./domElements.js"
import {showResults} from "../Controllers/utilities.js"

document.addEventListener('DOMContentLoaded', async ()=>{
    form.addEventListener('submit', async e =>{
        e.preventDefault();
        showResults(1);

    })

})
