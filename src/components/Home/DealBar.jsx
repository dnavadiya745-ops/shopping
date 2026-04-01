import React, { useEffect, useState } from 'react'
import DealCard from '../../Ui/DealCard'
import axios from 'axios'
import { Link } from 'react-router-dom'

const DealBar = () => {
    const [Deal, setDeal] = useState([])

    useEffect (() => {
        const fetchdeal = async () => {
            try {
                let res = await axios.get('https://dummyjson.com/products?limit=10&skip=5');
                console.log(res.data.products);
                setDeal (res.data.products);
            } catch (error) {
                console.log(error)
            }
        };
        fetchdeal();
    }, [])
    return (
        <>
            <section className='px-10 overflow-x-auto w-[80%] mx-auto'>

                <div className='flex gap-6'>
                    {Deal.map((data) => {
                        return (
                        <Link to={`/product/${data.id}`}key={data.id}>
                        
                        <DealCard productdata={data}/>
                        </Link>
                        )
                    })}
                 
                    
                </div>
            </section>
        </>
    )
}

export default DealBar;