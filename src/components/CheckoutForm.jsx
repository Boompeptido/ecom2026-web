import React, { useState } from "react";
import {
    PaymentElement,
    useStripe,
    useElements,
} from "@stripe/react-stripe-js";
import "../stripe.css";
import { saveOrder } from '../api/user'
import useEcomStore from "../store/ecom-store";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function CheckoutForm() {
    const token = useEcomStore((state) => state.token);
    const clearCart = useEcomStore((state) => state.clearCart);

    const navigate = useNavigate();

    const stripe = useStripe();
    const elements = useElements();

    const [message, setMessage] = useState(null);      //ต่อไปเวลาเกิดErrมาเขาก็จะมีmessage ให้ 
    const [isLoading, setIsLoading] = useState(false); //เวลกดเขาจะมีช่วงจังหวะLoading

    const handleSubmit = async (e) => {   //ก็จะมีfn ตัวนี้เวลากดปุ่ม Pay now
        e.preventDefault();                //ก็คือเมื่อเรากดปุ่มSubmit  เขาจะpreventDefaultให้ จะไม่Refresh

        if (!stripe || !elements) {  //แล้วก็เข็คว่ามีstripe ไหม  มีelement ไหม  ถ้าไม่มีก็จบreturn จบ
            return;
        }

        setIsLoading(true);   //อันนี้คือเริ่มจ่ายเงินแล้ว

        const payload = await stripe.confirmPayment({   //เมื่อผู้ใช้กรอกข้อมูลบัตรหรือเลือกวิธีชำระเงินผ่าน Stripe แล้ว 
            elements,                                   //คำสั่งนี้จะส่งข้อมูลการชำระเงินไปให้ Stripe ดำเนินการตรวจสอบ
            redirect: "if_required",                    //และยืนยันการชำระเงิน
        });

        console.log("payload", payload);
        if (payload.error) {
            setMessage(payload.error.message);
            console.log("error");
            toast.error(payload.error.message);
        } else if (payload.paymentIntent.status === "succeeded") { //ถ้าจ่ายเงินสำเร็จให้เข้าเงื่อนไขนี้
            console.log("Ready or Saveorder");
            // Create Order
            saveOrder(token, payload)  //ตัวนี้คือหลังจากจ่ายเงินเสร็จให้save Order
                .then((res) => {
                    console.log(res);
                    clearCart()
                    toast.success("Payment Success!!!");
                    navigate("/user/history");
                })
                .catch((err) => {
                    console.log(err);
                });
            // .catch((err) => {
            //     console.log("SAVE ORDER ERROR:", err);
            //     console.log("ERROR RESPONSE:", err.response?.data);
            // });
        } else {//ถ้าเกิดขึ้นก็คือจ่ายเงินไม่สำเร็จนั่นแหละให้เข้าเงื่อนไขนี้
            console.log("Something wrong!!!");
            toast.warning("ชำระเงินไม่สำเร็จ");
        }

        setIsLoading(false);
    };

    const paymentElementOptions = {
        layout: "tabs",
    };

    return (
        <>
            <form className="space-y-6" id="payment-form" onSubmit={handleSubmit}>
                <PaymentElement id="payment-element" options={paymentElementOptions} />
                <button
                    className="stripe-button"
                    disabled={isLoading || !stripe || !elements}
                    id="submit"
                >
                    <span id="button-text">
                        {isLoading ? (
                            <div className="spinner" id="spinner"></div>
                        ) : (
                            "Pay now"
                        )}
                    </span>
                </button>
                {/* Show any error or success messages */}
                {message && <div id="payment-message">{message}</div>}
            </form>
        </>
    );
}