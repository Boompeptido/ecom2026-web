//rafce
import React from 'react'
import HistoryCard from '../../components/card/HistoryCard'
import { useState, useEffect } from 'react'
import { getOrders } from '../../api/user'
import useEcomStore from '../../store/ecom-store'
const History = () => {



    return (
        <HistoryCard />
    )
}

export default History