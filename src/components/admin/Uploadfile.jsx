//rafce
import React, { useState } from 'react'
import { toast } from 'react-toastify'
// import Resizer from 'react-image-file-resizer'
import ResizerModule from 'react-image-file-resizer'
import { removeFiles, uploadFiles } from '../../api/product'
import useEcomStore from '../../store/ecom-store';
import { Loader } from 'lucide-react';


const Uploadfile = ({ form, setForm }) => {
    //javascript
    const token = useEcomStore((state) => state.token)
    const [isLoading, setIsLoading] = useState(false)
    const handleOnChange = (e) => {
        //code
        setIsLoading(true)
        const files = e.target.files
        if (files) {
            setIsLoading(true)
            let allFiles = form.images   // [] empty array
            for (let i = 0; i < files.length; i++) {
                // console.log(files[i])

                //Validate
                const file = files[i]
                if (!file.type.startsWith('image/')) //startWith ก็คือคุณต้องเริ่มต้นด้วย start image
                //แต่เงื่อนไขนี้เขียนเช็คว่าถ้าไม่start ด้วยimage(ก็คือถ้าไม่ใช่image นั่นเอง)
                {
                    toast.error(`File ${file.name} ไม่ใช่รูป`)
                    continue
                }
                //Image Resize
                console.log(ResizerModule)
                ResizerModule.default.imageFileResizer(
                    files[i], //Object รูปที่1   Object รูปที่2  Object รูปที่3
                    720,      //maxWidth
                    300,      //maxHigh                    
                    "JPEG",      //compressFormat
                    100,      //quanlity
                    0,        //rotation
                    (data) => {
                        //endpoint Backend   // เป็นcallback function ที่เราจะส่งไปยังcloudinary

                        uploadFiles(token, data)
                            .then((res) => {
                                console.log(res)

                                allFiles.push(res.data)
                                setForm({
                                    ...form,
                                    images: allFiles
                                })
                                setIsLoading(false)
                                toast.success('Upload image Success!!!')
                            })
                            .catch((err) => {
                                console.log(err)
                                setIsLoading(false)
                            })
                    },
                    "base64"  //ประเภทการแปลงรหัส file  แปลงรูปแบบfile ให้มันอยู่ในสรูปแบบbinary
                )
            }
        }

    }
    console.log(form)

    const handleDelete = (public_id) => {
        const images = form.images
        removeFiles(token, public_id)
            .then((res) => {

                const filterImages = images.filter((item, index) => {
                    return item.public_id !== public_id  //ก็คือpublic_id อันไหนเข้ารอบ
                })
                console.log('filterImages', filterImages)
                setForm({
                    ...form,
                    images: filterImages
                })
                toast.error(res.data)
            })
            .catch((err) => {
                console.log(err)
            })
    }
    return (
        <div className='my-4'>
            <div className='flex mx-4 gap-4 my-4'>
                {
                    isLoading && <Loader className='w-12 h-12 animate-spin' />
                }

                {/* Image */}
                {
                    form.images.map((item, index) =>
                        <div className='relative' key={index}>
                            <img
                                className='w-24 h-24 hover:scale-105'
                                src={item.url} />
                            <span
                                onClick={() => handleDelete(item.public_id)}
                                className='absolute top-0 right-0 bg-red-500 p-1 rounded'>X</span>
                        </div>
                    )
                }
            </div>
            <div>
                <input
                    onChange={handleOnChange}
                    type='file'
                    name='images'
                    multiple
                />
            </div>
        </div>
    )
}

export default Uploadfile