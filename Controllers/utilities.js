import { PixabayAPI } from "../Controllers/PixabayAPI.js";
import { searchTerm, cmb_per_page, results, card, pages} from "../js/domElements.js"
export const getPages  = async (totalHits, per_page) =>  Math.ceil(totalHits / per_page)

export function* paging (pages){
    for (let i = 1; i <= pages; i++) {        
        yield i 
    }    
}

export async function showResults(pageNumber){
    results.innerHTML=''
    pages.innerHTML=''
    const per_page = parseInt(cmb_per_page.options[cmb_per_page.selectedIndex].value)
    const result = await PixabayAPI.getImages(searchTerm.value, pageNumber,per_page );
    const {totalHits} = result
    const total_pages = await getPages(totalHits, per_page)

    let pagingGenerator = paging(total_pages)
    let _done
    pages.classList.add('flex','space-x-1', 'justify-center', 'items-center')

    do{
        const {done, value} = pagingGenerator.next()
        if (!done && value !== undefined) {

            const btnPage = document.createElement('button')

            btnPage.className=`bg-yellow-${value == pageNumber ?'600' : '400' } rounded-md border border-slate-300 py-2 px-3 text-center 
            text-sm transition-all shadow-sm hover:shadow-lg text-black-600 hover:bg-yellow-600 
            hover:border-slate-800 focus:bg-red-500 focus:border-slate-800 
            active:border-slate-800 focus:font-extrabold active:bg-slate-800 disabled:pointer-events-none 
            disabled:opacity-50 disabled:shadow-none ml-2`

            btnPage.textContent=value
            pages.appendChild(btnPage)

            btnPage.onclick =async function (e){
                e.preventDefault();
                pages.innerHTML=''
                await showResults(value);
            }
        }
        _done = done

    }while(!_done)

    result.hits.forEach(
        hit => {
            const {largeImageURL,previewURL,views,user} = hit
            const _card = card(largeImageURL, previewURL,views,user)

            results.appendChild(_card)
        }
    )
}