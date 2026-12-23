import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='pt-10 px-10 pb-10'>
       <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 text-sm'>

        <div>
            <img src={assets.logo} alt="" className='mb-5 w-32' />
            <p className='w-full md:w-2/3 text-gray-600'>
               All rights reserved. Shop quality products at the best prices. 
               Secure payments and easy checkout. Fast delivery and simple returns. 
               We’re here to help whenever you need us.</p>
        </div>

        <div>
            <p className='text-xl font-medium mb-5'>COMPANY</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy policy</li>
            </ul>
        </div>

        <div>
            <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>+91 84892 00481</li>
                <li>yogesh030204@gmail.com</li>
            </ul>
        </div>

       </div>

          <div>
            <hr />
            <p className='py-5 text-sm text-center'>© 2025 Your Store. All rights reserved.</p>
          </div>

    </div>
  )
}

export default Footer;
