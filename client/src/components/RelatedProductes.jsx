import React, { useContext, useEffect, useState } from 'react'
import { ShopContact } from '../context/ShopContact'
import ProductItem from './ProductItem';
import Title from './Title';

const RelatedProductes = ({category, subCategory}) => {

    const { products } = useContext(ShopContact)
    const [related, setRelated] = useState([]);

    useEffect(() => {

        if(products.length > 0) {
            let productsCopy = products.slice();

            productsCopy = productsCopy.filter((item) => category === item.category);
            productsCopy = productsCopy.filter((item) => subCategory === item.subCategory);

            setRelated(productsCopy.slice(0, 8));
            
        }
    },[products])

  return (
    <div className='my-24'>
       <div className='text-center text-3xl py-2'>
        <Title text1={'RELATED'} text2={'PRODUCTS'}></Title>
       </div>

       <div className='grid grid-col-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
        {related.map((item, index) => (
            <ProductItem key={index} id={item._id} name={item.name} price={item.price} image={item.image}/>
        ))}
       </div>
    </div>
  )
}

export default RelatedProductes;
