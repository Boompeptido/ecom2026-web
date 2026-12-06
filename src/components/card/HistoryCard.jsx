//rafce
import React, { useState, useEffect } from 'react'
import { getOrders } from '../../api/user'
import useEcomStore from '../../store/ecom-store'
import { numberFormat } from '../../utils/number'
import { dateFormat } from '../../utils/dateformat';

const HistoryCard = () => {

    const token = useEcomStore((state) => state.token)
    const [orders, setOrders] = useState([])   //เอาไว้เก็บข้อมูลที่มาจากBackend
    useEffect(() => {
        //code
        hdlGetOrders(token)//เรียกใช้hdlGetOrders ในuseEffect  แล้วก้ส่งtokenไป
    }, [token])

    const hdlGetOrders = (token) => {
        getOrders(token)
            .then((res) => {
                // console.log(res)  //รับresponse มาจากหน้าบ้านถ้าเขาทำงานสำเร็จ
                setOrders(res.data.orders)
            })
            .catch((err) => {
                console.log(err)
            });
    }

    const getStatusColor = (status) => {
        switch (status) {
            case "Not Process":
                return 'bg-gray-200'
            case "Processing":
                return 'bg-blue-200'
            case "Complete":
                return 'bg-green-200'
            case "Cancelled":
                return 'bg-red-200'
        }
    }

    return (
        <div className='space-y-4'>
            <h1 className='text-2xl font-bold'>ประวัติการสั่งซื้อ</h1>

            {/* คลุม */}
            <div className='space-y-4'>
                {/* Card Loop Order */}
                {
                    orders?.map((item, index) => {
                        // console.log('item', item)
                        return (
                            <div key={index} className='bg-gray-100 p-4 rounded-md shadow-md'>

                                {/* ทีมงาน header */}
                                <div className='flex justify-between'>
                                    <div>
                                        <p className='text-sm'>Order date</p>
                                        <p className='font-bold'>{dateFormat(item.updatedAt)}</p>
                                    </div>
                                    <div>
                                        <span className={`${getStatusColor(item.orderStatus)} px-2 py-1 rounded-full`}>
                                            {item.orderStatus}
                                        </span>

                                    </div>
                                </div>

                                {/* ทีมงาน table Loop Product*/}
                                <div>
                                    <table className='border w-full table-fixed'>
                                        <thead>
                                            <tr className='bg-gray-200 text-center' >
                                                <th>สินค้า</th>
                                                <th>ราคา</th>
                                                <th>จำนวน</th>
                                                <th>รวม</th>
                                            </tr>
                                        </thead>

                                        <tbody>

                                            {
                                                item.products?.map((product, index) => {
                                                    // console.log(product)
                                                    return (
                                                        <tr key={index} className='text-center'>
                                                            <td >{product.product.title}</td>
                                                            <td>{numberFormat(product.product.price)}</td>
                                                            <td>{product.count}</td>
                                                            <td>{numberFormat(product.product.price * product.count)}</td>
                                                        </tr>
                                                    )

                                                })
                                            }


                                        </tbody>
                                    </table>

                                </div>

                                {/* ทีมงานtotal */}
                                <div>
                                    <div className='text-right'>
                                        <p>ราคาสุทธิ</p>
                                        <p>{numberFormat(item.cartTotal)}</p>
                                    </div>
                                </div>

                            </div>
                        )
                    })
                }

            </div>

        </div>
    )
}

export default HistoryCard

