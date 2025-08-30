import React from 'react'
import avatar from "../assets/me.png"
import { motion } from 'motion/react'

const Hero = () => {
    return (
        <div className='text-white py-10'>
            <motion.img
                initial={{opacity:0, scale:0}}
                animate={{opacity:1,scale:1}}
                transition={{
                    delay:0.5,
                    duration:0.5
                }}
                src={avatar}
                className='mx-auto w-32 md:w-40 lg:w-45 rounded-full' />

            <motion.div
            initial={{opacity:0}}
            animate={{opacity:1}}
            transition={{
                duration:0.5
            }}
            className='container text-center mx-auto mt-10'>
                <motion.h1
                initial={{opacity:0, y:-100}}
                animate={{opacity:1, y:0}}

                transition={{
                    delay:1,
                    duration:0.5
                }}
                className='text-4xl font-bold md:text-5xl flex flex-col gap-4 mb-4'>abcd abcd abcd
                    <span className='text-purple-500'>Personal PortFolio</span>
                </motion.h1>
                <motion.p
                initial={{opacity:0, y:100}}
                animate={{opacity:1, y:0}}
                transition={{
                    delay:1,
                    duration:0.5
                }}
                className='text-gray-400 text-lg mb-8'> Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolor est aliquid nesciunt eveniet </motion.p>
                <div className='flex justify-center space-x-4'>
                    <motion.button
                    initial={{opacity:0,x:-100}}
                    animate={{opacity:1,x:0}}
                    transition={{
                        delay:1.2,
                        duration:0.5
                    }}

                    className='bg-purple-500 text-white px-6 py-3 rounded-full'>Hire Me</motion.button>
                    <motion.button
                    initial={{opacity:0,x:100}}
                    animate={{opacity:1,x:0}}
                    transition={{
                        delay:1.2,
                        duration:0.5
                    }}

                    className=' text-white border  px-6 py-3 rounded-full'>My Story</motion.button>
                </div>
            </motion.div>
        </div>
    )
}

export default Hero
