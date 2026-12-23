import React, { useContext, useEffect, useState } from 'react'
import { ShopContact } from '../context/ShopContact'
import Title from './Title';
import ProductItem from './ProductItem';

const BestSeller = () => {

    const { products } = useContext(ShopContact);
    const [bestSeller, setBestSeller] = useState([]);


    useEffect(() => {
        const bestProduct = products.filter((item) => (item.bestseller));
        setBestSeller(bestProduct.slice(0,10))
    }, [products])

  return (
    <div className='my-10 px-5 md:px-10 lg:px-20'>
        <div className='text-center text-3xl py-8'>
            <Title text1={'BEST'} text2={'SELLERS'}/>
            <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
             Stay cool and comfortable all day with our premium cotton t-shirt.
             Designed for daily wear, built to last.
            </p>
        </div>

        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
            {
                bestSeller.map((item, index) => (
                    <ProductItem key={index} id={item._id} name={item.name} 
                    image={item.image} price={item.price}/>
                ))
            }
        </div>
      
    </div>
  )
}

export default BestSeller
