import axios from "axios";
//sirve para hacer peticiones http como post, get, put, delete
const baseUrl = 'http://localhost:8080/products';

export const listProduct = () => {
    return initProducts;
}
//Funcion para obtener todos los productos y mostrarlo en la tabla
//async debe de ir acompañado de await para que espere a que se resuelva la promesa
export const findAll = async () => {
    try {
        const response = await axios.get(baseUrl);
        return response;
    } catch (error) {
        console.log(error);
    }
    return null;
}
//Funcion para crear un producto
export const create = async ({name, description, price}) => {
    try {        
        const response = await axios.post(baseUrl, {
            name,
            description,
            price
        });
        return response;
    } catch (error) {
        console.log(error);
    }
    return undefined;
}
//Funcion para actualizar un producto
export const update = async ({ id, name, description, price }) => {
    try {
        const response = await axios.put(`${baseUrl}/${id}`, {
            name,
            description,
            price
        });
        return response;
    } catch (error) {
        console.log(error);
    }
    return undefined;
}
//Funcion para eliminar un producto
export const remove = async(id) => {

    try {
        await axios.delete(`${baseUrl}/${id}`);   
    } catch (error) {
        console.log(error);
    }
}