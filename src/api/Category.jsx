import axios from 'axios'
// import { createCategory } from '../pages/admin/Category'

export const createCategory = async (token, form) => {
    //code body
    return await axios.post('https://ecom2026-api-9yqo.vercel.app/api/category', form, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

}

export const listCategory = async (token) => {
    //code body
    return await axios.get('https://ecom2026-api-9yqo.vercel.app/api/category')

}

export const removeCategory = async (token, id) => {
    //code body
    return await axios.delete('https://ecom2026-api-9yqo.vercel.app/api/category/' + id, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

}