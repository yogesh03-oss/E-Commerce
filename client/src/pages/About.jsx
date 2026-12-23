import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div className='my-10 px-5 md:px-10 lg:px-20'>
    <div className='text-2xl text-center pt-8'>
        <Title text1={'ABOUT'} text2={'US'}/>
    </div>

    <div className='my-10 flex flex-col md:flex-row gap-16'>
      <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
      <div className=' flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
         <p>We are dedicated to bringing you high-quality products at honest prices. Our goal is to make online shopping simple, safe, and enjoyable. Each product is carefully selected to meet our quality standards. We focus on comfort, durability, and modern design. Customer satisfaction is at the heart of everything we do. We offer secure payments and a smooth checkout experience. Fast and reliable delivery is our promise to you. Easy returns make shopping worry-free. Thousands of customers trust us for their everyday needs. Thank you for choosing us as your shopping destination.</p>
         <p>Since Our committed to delivering high-quality products that combine value, style, and reliability. Our mission is to make online shopping simple, secure, and enjoyable for everyone. Every product in our store is carefully selected to meet strict quality standards and modern lifestyle needs. We focus on customer satisfaction by offering secure payments, fast delivery, and easy returns. Trusted by thousands of customers, we strive to provide a seamless shopping experience you can rely on every day.</p>
         <b className='text-gray-800'>Our Mission</b>
         <p>Our mission is to empower customers with trusted products, transparent pricing, and a smooth shopping journey from start to finish.</p>
      </div>
    </div>
     
     <div className='text-4xl py-4'>
          <Title text1={'WHY'} text2={'CHOOSE US'}/>
     </div>

     <div className='flex flex-col md:flex-row text-sm mb-20'>
       <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
        <b>Quality Assurance:</b>
        <p className='text-gray-600'>We carefully check every product to ensure it meets our quality standards. Only reliable, durable, and well-tested items are delivered to our customers.</p>
       </div>
       <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
        <b>Convenience:</b>
        <p className='text-gray-600'>We make online shopping easy and hassle-free with smooth navigation, quick checkout, and fast delivery. Secure payments and easy returns ensure a comfortable shopping experience every time.</p>
       </div>
       <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
        <b>Exceptional Customer Service:</b>
        <p className='text-gray-600'>We are dedicated to providing friendly, responsive, and reliable support at every step. Our team is always ready to assist you and ensure a smooth, satisfying shopping experience.</p>
       </div>
     </div>
  
     <NewsletterBox />
    </div>
  )
}

export default About
