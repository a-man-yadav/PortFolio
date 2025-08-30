import React from 'react'
import {motion} from 'motion/react'
import {animate} from 'motion'

const Companies = () => {

  const company = [
    "Oracle",
    "Google",
    "Yahoo",
    "YOLO",
    "Accenture",
    "TCS",
    "Infosys"

  ];

  const companyList =[...company, ...company, ...company]

  const scroll1 = {
    animate:{
      x:[0,-2000],
      transition:{
        x:{
          repeat: Infinity,
          repeatType: "loop",
          duration: 20,
          easy: "linear"
        }
      }
    }
  }
  const scroll2 = {
    animate:{
      x:[-2000,0],
      transition:{
        x:{
          repeat: Infinity,
          repeatType: "loop",
          duration: 20,
          easy: "linear"
        }
      }
    }
  }


  return (
    <div className='text-white py-16'>
            <div className='container mx-auto text-center'>
                <h2 className='text-3xl md:text-4xl font-semibold mb-8 text-white'>Companies I have Worked With</h2>
                <div className='overflow-hidden relative w-full'>
                    <motion.div
                    variants={scroll1}
                    animate="animate"
                    className='whitespace-nowrap flex space-x-10'>
                        {companyList.map((company, index) => (
                            <div
                            className='text-lg bg-gray-800 px-6 py-3 rounded-full inline-block'
                            key={index}>{company}</div>
                        )
                        )}
                    </motion.div>
                </div>
                <div className='mt-4 overflow-hidden relative w-full'>
                    <motion.div
                    variants={scroll2}
                    animate="animate"
                    className='whitespace-nowrap flex space-x-10'>
                        {companyList.map((company, index) => (
                            <div
                            className='text-lg bg-gray-800 px-6 py-3 rounded-full inline-block'
                            key={index}>{company}</div>
                        )
                        )}
                    </motion.div>
                </div>
            </div>
        </div>
  )
}

export default Companies
