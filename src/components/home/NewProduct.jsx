//rafce
import React, { useEffect, useState } from 'react'
import { listProductBy } from '../../api/product'
import ProductCard from '../card/ProductCard'
import SwiperShowProduct from '../../utils/SwiperShowProduct'
import { SwiperSlide } from 'swiper/react'
const NewProduct = () => {

    const [data, setData] = useState([])

    useEffect(() => {
        console.log('useEffect START')
        loadData()
    }, [])

    const loadData = () => {
        listProductBy('updatedAt', 'desc', 12)//sold มาจากในschema  ตัวที่2 desc เรียงจากมากไปน้อย ตัวที่3 6 คือจำนวนสินค้าที่แสดง
            .then((res) => {
                setData(res.data)
            })
            .catch((error) => {
                console.log(error)
            })
    }

    return (
        <SwiperShowProduct>
            {
                data?.map((item, index) =>
                (
                    <SwiperSlide>
                        <ProductCard item={item} key={index} />
                    </SwiperSlide>

                ))
            }
        </SwiperShowProduct>
    )
}

export default NewProduct