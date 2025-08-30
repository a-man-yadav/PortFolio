import React from 'react'
import { FaAppStore } from 'react-icons/fa'
import {motion} from 'motion/react'
import { useInView } from 'react-intersection-observer'

const Services = () => {

  const ServicesData = [
    {
      title: "App Data",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente, adipisci."
    },
    {
      title: "App Data",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente, adipisci."
    },
    {
      title: "App Data",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente, adipisci."
    },
    {
      title: "App Data",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente, adipisci."
    },
    {
      title: "App Data",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente, adipisci."
    },
    {
      title: "App Data",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente, adipisci."
    }
  ]

  const { ref, inView } = useInView({
    threshold: 0.1
  })

  return (
    <div>
      <motion.div
      // ref = {ref}
      // initial ={{opacity:0, y:50}}
      // animate={inView?{opacity:1, y:0}: {}}
      // transition={{
      //   duration:0.5
      // }}

      className='container mx-auto text-center'>
        <motion.h2
        ref={ref}
        initial = {{opacity:0, y:50}}
        animate = {inView?{opacity:1, y:0} : {}}
        transition={{
          // delay:0.3,
          duration: 0.5
        }}
        className='text-3xl lg:text-5xl  text-white mb-4 underline font-bold'>Services</motion.h2>
        <motion.p
        ref={ref}
        initial = {{opacity:0, y:50}}
        animate = {inView?{opacity:1, y:0} : {}}
        transition={{
          delay:0.3,
          duration: 0.5
        }}
        className='text-gray-400 mb-8'>These are the services provided by me</motion.p>
      </motion.div>


      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'>
        {ServicesData.map((service, index) => (
          <motion.div
          ref={ref}
          initial={{opacity:0,scale:0.5}}
          animate={inView? {opacity:1, scale:1} : {}}
          transition={{
            delay:0.5,
            duration:0.5
          }}
          className='bg-[#35305a] rounded-2xl m-6 p-6 text-center text-white hover:border-b-8 hover:border-white hover:shadow-lg hover:shadow-white'
          key={index}>
            <FaAppStore className='text-black text-4xl sm:text-5xl lg:text-6xl mx-auto my-2'/>
            <h3 className='text-sm lg:text-2xl md:text-lg mb-4 font-semibold'>{service.title}</h3>
            <p className='text-sm sm:text-base lg:text-lg text-gray-300 p-4'>{service.description}</p>
          </motion.div>
        ))}
      </div>

    </div>
  )
}

export default Services
