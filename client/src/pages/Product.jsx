import React, { useContext, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContact } from '../context/ShopContact';
import { useEffect } from 'react';
import { assets } from '../assets/assets';
import RelatedProductes from '../components/RelatedProductes';

const Product = () => {

  const {productId} = useParams();
  const {products, currency, addToCart} = useContext(ShopContact);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('');


  const fecthProductData = async () => { 
     products.map((item)=>{
      if (item._id === productId) {
        setProductData(item)
        setImage(item.image[0])
        return null;
      }
     })
   }

  useEffect(() => {
      fecthProductData();
  }, [productId])
  

  return productData ? (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100 px-5 md:px-10 lg:px-20'>

      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>

        {/* Product Images */}
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll 
          justify-between sm:justify-normal sm:w-[18.7%] w-full '>
                 {
                  productData.image.map((item, index) => (
                    <img onClick={()=>setImage(item)} src={item} key={index} 
                    className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 
                    cursor-pointer' alt="" />
                  ))
                 }
          </div>
          <div className='w-full sm:w-[80%]'>
            <img className='w-full h-auto' src={image} alt="" />
          </div>
        </div>

        {/* Product Info */}
        <div className='flex-1'>
          <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>
          <div className='flex items-center gap-1 mt-2'>
            <img src={assets.star_icon} alt="" className="w-3.5" />
            <img src={assets.star_icon} alt="" className="w-3.5" />
            <img src={assets.star_icon} alt="" className="w-3.5" />
            <img src={assets.star_icon} alt="" className="w-3.5" />
            <img src={assets.star_dull_icon} alt="" className="w-3.5" />
            <p className='pl-2'>(121)</p>
          </div>
          <p className='mt-5 text-3xl font-medium'>{currency} {productData.price}</p>
          <p className='mt-5 text-gray-500 md:4/5'>{productData.description}</p>
          <div className='flex flex-col gap-4 my-8'>
            <p>Select Size</p>
            <div className='flex gap-2'>
              {productData.sizes.map((item, index) => (
                <button onClick={() => setSize(item)} 
                className={`border border-gray-300 py-2 px-4 bg-gray-100 
                  ${item === size ? 'border-orange-500' : ''}`} 
                  key={index}>{item}</button>
              ))}
            </div>
            <button onClick={() => addToCart(productData._id,size)}
            className='bg-black w-40 text-white px-8 py-4 mt-3 text-sm active:bg-gray-700'>
              ADD TO CART
            </button>
            <hr className='mt-8 sm:w-4/5'/>
            <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
              <p>100% Original product.</p>
              <p>cash on delivery is available on this product.</p>
              <p>Easy return and exchange policy within 7 days.</p>
            </div>
          </div>
        </div>
      </div> 
        {/* Description & Review section */}
        <div className='mt-20'>
          <div className='flex'>
            <b className='border px-5 py-3 text-sm'>Description</b>
            <p className='border px-5 py-3 text-sm'>Reviews(121)</p>
          </div>
          <div className='flex flex-col gap-4 border px-6 py-6 mt-2  text-sm text-gray-500'>
            <p> Premium quality product crafted for everyday use.
               Made with high-grade materials for long-lasting durability.
               Designed to deliver comfort and reliable performance.
               Modern design that suits any lifestyle.
               Easy to use and simple to maintain.
               Perfect for home, office, or outdoor use.
               Carefully tested to meet quality standards.
               Trusted by customers for consistent results.
               Great value for the price you pay.
               Upgrade your experience with confidence.</p>
            <p> Experience premium quality like never before.
               Built with attention to every detail.
               Strong, durable, and made to last.
               Designed for comfort and convenience.
               Ideal for daily use in any setting.
               Stylish look with a practical finish.
               Easy care and low maintenance.
               Loved by customers for its reliability.
               Delivers excellent value for money.
               A smart choice for everyday needs.</p>
          </div>
        </div>

        {/* Display related products */}
        <RelatedProductes category={productData.category} subCategory={productData.subCategory}/>
    </div>
  ) : <div className='opacity-0'></div>
}

export default Product
