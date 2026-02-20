export const form = document.getElementById('formulario');
export const searchTerm = document.getElementById('termino');
export const cmb_per_page = document.getElementById('per_page');
export const results = document.getElementById('resultado')
export const pages = document.getElementById('paginacion')


export function card(largeImageURL, previewURL,views,user){
    const cardContainer = document.createElement('div');
    cardContainer.className='m-2 max-w-sm max-h-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700'

    cardContainer.innerHTML=
    `<a href=${largeImageURL}>
        <img class="h-48 object-cover w-full rounded-t-lg block" src=${previewURL} alt="" />
    </a>
     <div class="pl-2 p-3 bg-gray-300 mt-2 rounded-b-lg">
        <div>
            <p class="font-normal text-gray-700 dark:text-gray-400">Autor: ${user}</p>
            <div class="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-eye-fill" viewBox="0 0 16 16">
                    <path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0"/>
                    <path d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8m8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7"/>
                </svg> 
                <span class=" pl-2 font-normal text-gray-700 dark:text-gray-400">${views}</span>
            </div>
        </div>
    </div>`

    return cardContainer
        
}