//rafce
import React, { useEffect, useState } from 'react'
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// import required modules
import { Pagination, Autoplay, Navigation } from 'swiper/modules';
import axios from 'axios';

// import hero from '../../assets/hero.png'
const ContentCarousel = () => {
    //Javascript
    // const data = [
    //     hero,
    // ]

    const [data, setData] = useState([])
    useEffect(() => {
        hdlGetImage()
    }, [])


    const hdlGetImage = () => {
        //code
        axios.get('https://picsum.photos/v2/list?page=1&limit=15') //เขียนแบบนี้คือเขาก็จะไปดึงข้อมูลมาจาก picsumก่อน
            .then((res) => setData(res.data))//ถ้าดึงข้อมููลสำเร็จเขาก็เข้ามาทำใน.then ต่อ
            .catch((error) => console.log(error))//ถ้ามีข้อมูลผิดพลาดมันก็จะมาทำในcatch

    };

    return (
        <div>
            <Swiper
                pagination={true}
                modules={[Pagination, Autoplay]}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                className="mySwiper h-80 object-cover rounded-md mb-4">
                {
                    data?.map((item, index) =>
                        <SwiperSlide key={index}>
                            <img src={item.download_url} />
                        </SwiperSlide>
                    )
                }
            </Swiper>

            <Swiper
                slidesPerView={5}
                spaceBetween={10}
                pagination={true}
                navigation={true}
                modules={[Pagination, Autoplay, Navigation]}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                className="mySwiper object-cover rounded-md">
                {
                    data?.map((item, index) =>
                        <SwiperSlide key={index}>
                            <img
                                className='rounded-md'
                                src={item.download_url} />
                        </SwiperSlide>
                    )
                }
            </Swiper>
        </div>
    )
}

export default ContentCarousel