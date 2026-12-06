import axios from 'axios'

export const payment = async (token) => await axios.post('https://ecom2026-api-9yqo.vercel.app/api/user/create-payment-intent', {}, {
    headers: {
        Authorization: `Bearer ${token}`
    }
})