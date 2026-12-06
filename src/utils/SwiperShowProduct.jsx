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

const SwiperShowProduct = ({ children }) => {
    return (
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
            breakpoints={{
                280: {
                    slidesPerView: 1,
                    spaceBetween: 5,
                },
                320: {
                    slidesPerView: 3,
                    spaceBetween: 10,
                },
                640: {
                    slidesPerView: 4,
                    spaceBetween: 20,
                },
                768: {
                    slidesPerView: 5,
                    spaceBetween: 30,
                },
                1024: {
                    slidesPerView: 6,
                    spaceBetween: 40,
                },
                1280: {
                    slidesPerView: 7,
                    spaceBetween: 50,
                },
            }}
            className="mySwiper object-cover rounded-md">
            {children}
        </Swiper>
    )
}

export default SwiperShowProduct