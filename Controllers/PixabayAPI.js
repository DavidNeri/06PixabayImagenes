export class PixabayAPI{
    static async getImages(searchTerm, page, per_page){
        return fetch(`https://pixabay.com/api/?key=51323566-abd53b0817027f7fa2d9469d3&q=${searchTerm}
            &image_type=photo&page=${page}&per_page=${per_page}&pretty=true`)
            .then(result=>  result.json())
            .then(result=>result)
            .catch(err=>err)
    }
}