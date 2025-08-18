const API_KEY = 'hAwYRhxKy6Z2IqmECI6S2iKHdIxZdRp8IrJNbUcW';
const URL = 'https://images-api.nasa.gov/';


export async function getNasaData(query) {
    try {
        const response = await fetch(`${URL}search?q=${query}`);

        if (!response.ok) {
            throw new Error(`ERRO HTTP ${response.status} - ${response.statusText}`);
        }

        const { collection } = await response.json();

        const imgObj = hrefImg(collection);

        return imgObj;

    } catch (error) {
        console.error("Falha ao buscar dados da NASA:", error);
        return null;
    }
}


function hrefImg(collection) {

    const { items } = collection;

    let imgObj = [];
    let id = 1;

    items.map(item => {

        const link = item.links?.[0]?.href;
        const description = item.data?.[0]?.description;

        if ( link && description && imgObj.length < 70) {
            const obj = { id, link, description };
            imgObj.push(obj);
            id++;
        }
        
    });

    return imgObj
} 