import React, { useState } from 'react'
import { IoMenu } from "react-icons/io5";
import { IoClose } from "react-icons/io5";
import { motion } from "framer-motion"

const Navbar = () => {
  const [menu, setMenu] = useState(false);
  const circle = {
  open: {
    clipPath: "circle(1200px at 32px 39px)",
    transition: {
      type: "spring",
      duration: 2
    }
  },
  closed: {
    clipPath: "circle(20px at 32px 39px)",
    transition: {
      type: "spring",
      duration: 2
    }
  }
};


  const items = [
    { id: 1, text: "About" },
    { id: 2, text: "Services" },
    { id: 3, text: "Work" },
    { id: 4, text: "Contact" }
  ];

  return (
    <div >
      <motion.div 
      initial = {{opasity:0, y: -100}}
      animate ={{opasity:1, y:0}}
      transition={{duration:0.5}}
      className='container mx-auto hidden md:flex justify-between items-center py-6'>
        <div className='text-2xl lg:text:3xl font-bold flex items-center gap-1.5 pl-5'>
          <span className='text-white'>AMAN</span>
          <span className='text-purple-500'>YADAV</span>
        </div>
        <div>
          <ul className='hidden md:flex items-center space-x-10 list-none lg:text-lg text-white md:text-base'>
            {items.map(({ id, text }) => (
              <li
                className='hover:text-purple-400 duration-200 cursor-pointer hover:underline'
                key={id}>{text}
              </li>
            ))}
          </ul>
        </div>
        <a className='md:text-base lg:text-lg bg-purple-500 hover:bg-purple-400 text-white px-4 py-2 rounded-full mr-6 cursor-pointer'> Download CV</a>
      </motion.div>
{/* THis part is making it responsive to smaller screens */}
      <div className='flex md:hidden justify-between'>
        <motion.div
        animate={menu? "open" : "closed"}
        initial = "closed"
        >
          <motion.div
            variants = {circle}
            onClick={() => setMenu((prev) => !prev)}
            className='bg-white w-2/3 h-screen text-black fixed z-10 '>
            <div className='px-4 py-6'>
              {menu ? (<IoClose size={30} />) : <IoMenu size={30} />}
            </div>
            {menu && (
              <div className='flex flex-col justify-center items-center'>
                <ul className='space-y-6 text-black text-lg'>
                  {items.map(({ id, text }) => (
                    <li
                      key={id}
                      className='hover:text-purple-500 duration-200 cursor-pointer'>{text}
                    </li>
                  ))}
                </ul>
                <a className='text-lg bg-purple-500 hover:bg-purple-400 duration-700 text-white px-4 py-2 mt-6 rounded-full'>Download CV</a>
              </div>
            )}
          </motion.div>
        </motion.div>

        <div className='text-xl font-bold flex items-center gap-2 py-6 px-4'>
          <span className='text-white'>AMAN</span>
          <span className='text-purple-500'>YADAV</span>
        </div>
      </div>
    </div>
  )
}

export default Navbar
