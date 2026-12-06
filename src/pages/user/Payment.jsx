//rafce
import React, { useState, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { payment } from '../../api/stripe'
import useEcomStore from '../../store/ecom-store'
import CheckoutForm from "../../components/CheckoutForm";
const stripePromise = loadStripe("pk_test_51UXLgb008UaLJ408c9PqlcIFp6biwMeBJxS6bUitWV7aApj2lO0W00ZEVJx7Sp2lv4WDCVOV9DWmGSyf95J4Fqr100CnFiEfON");

const Payment = () => {
    const token = useEcomStore((s) => s.token)
    const [clientSecret, setClientSecret] = useState("");

    useEffect(() => {
        payment(token)  //ในpayment เขาต้องการtoken ซึ่งเราต้องไปเขียนcode จัดการ token ก่อน  ก็คือtoken มันมาก็ตัวเมื่อถ้าเราlogin
            //จริงๆ ไม่ได้มั่วเข้ามา
            .then((res) => {  //หลังthen ก็ รับparameter ชื่อres  และให้เราเขียนcallback function หน่อยหลังthen
                console.log(res);
                setClientSecret(res.data.clientSecret)  //ก็วาง setClientSecret และเราอยากได้อะไรขึ้นไปเก็บก็คือ 
                //res.data.clientSecret
            })  //ถ้าทำงานสำเร็จก็ทำใน .then  
            .catch((err) => {
                console.log(err)
            }) //ถ้าทำงานไม่สำเร็จก็ทำใน .catch  
    }, [token])

    const appearance = {
        theme: "stripe",
    };
    // Enable the skeleton loader UI for optimal loading.
    const loader = "auto";

    return (

        <div>
            {
                clientSecret && ( //logic นี้คือเช็คว่ามีclientSecret ไหม ถ้ามีมันจะทำในวงเล็บ
                    <Elements
                        options={{ clientSecret, appearance, loader }}
                        stripe={stripePromise}
                    >
                        <CheckoutForm />
                    </Elements>
                )
            }
        </div>
    )
}

export default Payment