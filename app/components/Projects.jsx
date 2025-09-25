import { assets, serviceData } from '@/assets/assets'
import React from 'react'
import Image from 'next/image';
import { motion } from "motion/react"

//Projects tab
// projects to include: brainrotGPT, 


const Services = () => {
  return (
    <motion.div 
    initial={{opacity: 0}}
    whileInView={{opacity: 1}}
    transition={{duration: 1}}
    id="services" className='w-full px-[12%] py-20 scroll-mt-20'>
       
      <motion.h2 
      initial={{y: -20, opacity: 0}}
      whileInView={{y: 0, opacity: 1}}
      transition={{delay: 0.5, duration: 0.5}}
      className='text-center text-5xl font-Ovo'>
            Projects</motion.h2>

            
            <motion.div 
            initial={{opacity: 0}}
            whileInView={{opacity: 1}}
            transition={{delay: 0.9, duration: 0.6}}
            className='grid grid-cols-auto gap-6 my-10 '>
                {serviceData.map(({title, description, link}, index)=>(
                    <motion.div 
                    whileHover={{scale: 1.05}}
                    key={index}
                    className='border border-gray-400 rounded-lg px-8 py-12 hover:shadow-black cursor-pointer
                    hover:bg-lightHover hover:-translate-y-1 duration-500'>
                        {/* <Image src={icon} alt='' className='w-10'/> */}
                        <h3 className='text-lg my-4 text-gray-700'>{title}</h3>
                        <p className='text-sm text-gray-600 leading-5'>
                            {description}
                        </p>
                        <a href={link} className='flex items-center gap-2 text-sm mt-5'>
                            Click me to see! <Image alt = '' src={assets.right_arrow} className='w-4' />
                        </a>
                    </motion.div>
                ))}
            </motion.div>
            <motion.a 
        initial={{opacity: 0}}
        whileInView={{opacity: 1}}
        transition={{delay: 1.1, duration: 0.5}}
        
        href='' className='w-max flex items-center justify-center gap-2
        text-gray-700 border-[0.5px] border-gray-700 rounded-full py-3 px-10 mx-auto
        my-20 hover:bg-lightHover duration-500'>
            Show more <Image src={assets.right_arrow_bold} alt='Right arrow'
            className='w-4'/>
        </motion.a>
    </motion.div>
  )
}

export default Services