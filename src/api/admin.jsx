import axios from "axios";

//https://ecom2026-api-9yqo.vercel.app/api/admin/orders


export const getOrdersAdmin = async (token) => {
    //code body
    return await axios.get('https://ecom2026-api-9yqo.vercel.app/api/admin/order', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

}

export const changeOrderStatus = async (token, orderId, orderStatus) => {
    //code body
    return await axios.put('https://ecom2026-api-9yqo.vercel.app/api/admin/order-status', {
        orderId,
        orderStatus,
    }, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

}

export const getListAllUsers = async (token) => {
    //code body
    return await axios.get('https://ecom2026-api-9yqo.vercel.app/api/users', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

}

export const changeUserStatus = async (token, value) => {
    //code body
    return await axios.post('https://ecom2026-api-9yqo.vercel.app/api/change-status', value, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

}

export const changeUserRole = async (token, value) => {
    //code body
    return await axios.post('https://ecom2026-api-9yqo.vercel.app/api/change-role', value, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

}