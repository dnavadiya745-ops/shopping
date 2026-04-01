import { ArrowRight } from 'lucide-react'
import React from 'react'

const Offer = () => {
  return (
   <>
     <section className='w-full grid grid-cols-1 md:grid-cols-2 bg-gray-200'>
        {/* image */}
        <div>
            <img src="/images/home.png" alt="offer" />
        </div>
        {/* text */}
        <div className='px-6 py-3 flex flex-col justify-center'>
            <p className='text-xl font-medium py-4'>Limited Time Offers</p>
            <h1 className='text-3xl font-bold leading-normal py-4'>
                25% Off All fashion
                <br />
                Favotites - Limited Time !
            </h1>
            <p className='pt-10 text-gray-500'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                <br />
                Beatae dolores minima ullam quia repellat quidem.
            </p>
            <button className='flex items-center justify-center gap-x-4'>Shop Now <ArrowRight /> </button>
        </div>
     </section>
   </>
  )
}

export default Offer;