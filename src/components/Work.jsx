import React from 'react'
import p1 from '../assets/p1.png'
import p2 from '../assets/p2.png'
import p3 from '../assets/p3.png'
import { easeIn, motion } from 'motion/react'
import Companies from './Companies.jsx'
import { useInView } from 'react-intersection-observer'

const Work = () => {

  const { ref, inView } = useInView({
    threshold: 0.1
  })

  const works = [
    {
      id: 1,
      title: "Work 1",
      description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit.",
      img: p1,
      link: "#"
    },
    {
      id: 2,
      title: "Work 2",
      description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit.",
      img: p2,
      link: "#"
    },
    {
      id: 3,
      title: "Work 3",
      description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit.",
      img: p3,
      link: "#"
    }
  ]



  return (
    <div className='py-12'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 100 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.5,
            ease: easeIn
          }}
          className='text-4xl text-white font-bold text-center underline mb-4'>My Works</motion.h2>
        <motion.p
          ref={ref}
          initial={{ opacity: 0, y: 100 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.5,
            delay: 0.2,
            ease: 'easeIn'
          }}
          className='mb-10 text-gray-500 text-center'>Few of the works done by me...</motion.p>


        <div className='grid grid-cols-1 md:grid-cols-3 sm:grid-cols-1 gap-8'>
          {
            works.map((w) => (
              <motion.div
                ref={ref}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: w.id *0.2,
                  ease: easeIn
                }}
                className='bg-gray-900 shadow-lg rounded-lg overflow-hidden'
                key={w.id}>
                <img src={w.img} className='w-full   object-cover' />
                <div>
                  <h3 className='text-center text-slate-400 font-semibold hover:underline'>{w.title}</h3>
                  <p className='text-center text-purple-400 mb-4'>
                    {w.description}
                  </p>
                  <button className='border-2 border-purple-300 hover:border-purple-400 px-4 py-1 my-4 mx-8 hover:text-black hover:bg-purple-400 text-purple-300 rounded-2xl'>Details</button>
                </div>

              </motion.div>
            ))}
        </div>
      </div>
      <motion.div
      initial={{opacity:0, y:100}}
      animate={inView?{opacity:1, y:0}: {}}
      transition={{delay: 0.5, duration:0.5}}
      >
            <Companies/>
      </motion.div>


    </div>
  )
}

export default Work
