import axios from 'axios'


export const createProduct = async (token, form) => {
    //code body
    return await axios.post('https://ecom2026-api-9yqo.vercel.app/api/product', form, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

}

export const listProduct = async (count = 20) => {
    //code body
    return await axios.get('https://ecom2026-api-9yqo.vercel.app/api/products/' + count)
}

export const readProduct = async (token, id) => {
    //code body
    return await axios.get('https://ecom2026-api-9yqo.vercel.app/api/product/' + id, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
}

export const deleteProduct = async (token, id) => {
    //code body
    return await axios.delete('https://ecom2026-api-9yqo.vercel.app/api/product/' + id, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
}

export const updateProduct = async (token, id, form) => {
    //code body
    return await axios.put('https://ecom2026-api-9yqo.vercel.app/api/product/' + id, form, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
}


export const uploadFiles = async (token, form) => {
    //code body
    // console.log('from api frontend', form)
    return await axios.post('https://ecom2026-api-9yqo.vercel.app/api/images', {
        image: form
    }, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

}

export const removeFiles = async (token, public_id) => {
    //code body
    // console.log('from api frontend', form)
    return await axios.post('https://ecom2026-api-9yqo.vercel.app/api/removeimages', {
        public_id
    }, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

}

export const searchFilters = async (arg) => {
    //code body
    return await axios.post('https://ecom2026-api-9yqo.vercel.app/api/search/filters', arg)
}

export const listProductBy = async (sort, order, limit) => {
    //code body
    return await axios.post('https://ecom2026-api-9yqo.vercel.app/api/productby',
        {
            sort,
            order,
            limit,
        }
    )
}   