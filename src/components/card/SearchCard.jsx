//rafce
import React, { useEffect, useState } from 'react'
import useEcomStore from '../../store/ecom-store'
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';
import { numberFormat } from '../../utils/number'


const SearchCard = () => {
    const getProduct = useEcomStore((state) => state.getProduct)
    const products = useEcomStore((state) => state.products)
    const actionSearchFilters = useEcomStore((state) => state.actionSearchFilters)

    const getCategory = useEcomStore((state) => state.getCategory)
    const categories = useEcomStore((state) => state.categories)

    const [text, setText] = useState('')
    const [categorySelected, setCategorySeleted] = useState([])

    const [price, setPrice] = useState([1000, 30000])
    const [ok, setOk] = useState(false)


    // console.log(categories)
    useEffect(() => {
        getCategory()
    }, [])



    //Step1 Search Text
    // console.log(text)
    useEffect(() => {
        //code
        const delay = setTimeout(() => {

            if (text) {
                actionSearchFilters({ query: text })  //ถ้ามีtext หรือมีการพิมพ์ให้ไป Search
            }
            else {
                getProduct()  //ถ้าไม่มีtext เราจะใช้เขาไปgetProductใหม่
            }
        }, 300)

        return () => clearTimeout(delay)
    }, [text])

    //Step2 Search by Category
    const handleCheck = (e) => {
        // console.log(e.target.value)
        const inCheck = e.target.value  //ค่าที่เรา ติ๊ก
        const inState = [...categorySelected] //[] arr ว่าง  แต่เดี๋ยวเวลาเราติ๊กarray มันก็จะไม่ว่างแล้ว
        const findCheck = inState.indexOf(inCheck) //ถ้าไม่เจอ จะ return -1  indexOf คือเขาจะไปค้นหาในarray
        //ถ้าเจอก็จะ return ตำแหน่งที่เจอของarray สมมุติใน array มี[1,2,3] ถ้าเข้าไปค้นหาแล้วมีเลข2 เขาก็จะreturn ตำแหน่งของ
        //เขาออกมา ตำแหน่งเลข2 คือ 1 

        if (findCheck === -1) {
            inState.push(inCheck) //พูดง่ายๆคือ ถ้าไม่มีก็เพิ่มๆ 
        }
        else { //แล้วถ้ามีละ
            inState.splice(findCheck, 1) //splice คือ การลบ  ลบอะไรก็ลบในวงเล็บ คือ ตัวที่1 findCheck คือจะลบอะไร
            //ตัวที่2 ของparameter คือ ลบจำนวนกี่เท่าไหร่ ตามตัวแย่างนี้ลบแค่1
        }
        setCategorySeleted(inState)

        if (inState.length > 0) {
            actionSearchFilters({ category: inState }) //ไอ่คำว่า category  ตัวนี้มันคือkey ของobject ที่เราสร้างไว้ในPostman
        }
        else {
            getProduct()
        }
    }
    // console.log(categorySelected)
    //Step3 Search by Price
    useEffect(() => {
        actionSearchFilters({ price })
    }, [ok])
    const handlePrice = (value) => {
        console.log(value)
        setPrice(value)

        setTimeout(() => {
            setOk(!ok)
        }, 300)
    }


    return (
        <div>
            <h1 className='text-xl font-bold mb-4'>ค้นหาสินค้า</h1>
            {/*Search by Text */}
            <input
                onChange={(e) => setText(e.target.value)}
                type='text'
                placeholder='ค้นหาสินค้า'
                className='border rounded-md w-full mb-4 px-2' />
            <hr />
            {/*  Search cy Category */}
            <div>
                <h1>หมวดหมู่สินค้า</h1>
                <div>
                    {
                        categories.map((item, index) =>
                            <div className='flex gap-2' key={index}>
                                <input type='checkbox'
                                    onChange={handleCheck}
                                    value={item.id} />
                                <label>{item.name}</label>
                            </div>
                        )
                    }
                </div>
            </div>
            <hr />
            {/*  Search by Price */}

            <div>
                <h1>ค้นหาด้วยราคา</h1>
                <div>
                    <div className='flex justify-between'>
                        <span>Min:{numberFormat(price[0])}</span>
                        <span>Max:{numberFormat(price[1])}</span>
                    </div>
                    <Slider
                        onChange={handlePrice}
                        range
                        min={0}
                        max={100000}
                        defaultValue={[1000, 30000]}
                    />
                </div>
            </div>


        </div>
    )
}

export default SearchCard