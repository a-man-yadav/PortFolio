import React from 'react'
import me from '../assets/me.png'
import { motion } from 'motion/react'
import { useInView } from 'react-intersection-observer'

const About = () => {
    const { ref, inView } = useInView({
        threshold: 0.2, // triggers earlier
    })

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2 // delay each child slightly
            }
        }
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    }

    return (
        <div className='text-white py-16'>
            <div className='container mx-auto px-4 text-center'>
                <motion.div
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                >
                    <motion.h2
                        variants={itemVariants}
                        className='text-3xl lg:text-4xl font-bold mb-8 underline'
                    >
                        About Me
                    </motion.h2>

                    <motion.p
                        variants={itemVariants}
                        className='mb-12 text-gray-400 text-center'
                    >
                        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Libero animi sequi quibusdam consequatur impedit non
                    </motion.p>

                    {/* Image + Text */}
                    <div className="flex flex-col md:flex-row justify-center items-center gap-10 md:gap-16">
                        <motion.div
                            variants={itemVariants}
                            className="flex justify-center md:justify-start"
                        >
                            <img
                                src={me}
                                className="w-40 sm:w-56 md:w-64 lg:w-72"
                            />
                        </motion.div>

                        <motion.div
                            variants={itemVariants}
                            className="md:w-2/3 text-center space-y-6"
                        >
                            <p className="text-gray-400 text-base sm:text-lg md:text-xl">
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Harum voluptas laudantium a dolores numquam possimus tempore illo, eius corrupti! Ut consequuntur sunt soluta, architecto cum sequi repellat sed veniam doloremque id tenetur quo impedit atque dolore odio nobis vel officiis Lorem ipsum, dolor sit amet consectetur adipisicing elit. Porro, officiis sunt? Minus nulla aliquam id iure! Facilis cupiditate rem ea?
                            </p>
                        </motion.div>
                    </div>

                    {/* Stats Section */}
                    <div className='flex flex-col sm:flex-row justify-around items-center mt-12 space-y-6 sm:space-y-0'>
                        <motion.div variants={itemVariants} className='text-center'>
                            <h3 className='text-3xl md:text-8xl font-bold md:my-6 text-purple-500'>5+</h3>
                            <p className='text-sm sm:text-base text-gray-300'>Years of experience</p>
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <h3 className='text-3xl md:text-8xl font-bold md:my-6 text-purple-500'>50+</h3>
                            <p className='text-sm sm:text-base text-gray-300'>Overall Global Clients</p>
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <h3 className='text-3xl md:text-8xl font-bold md:my-6 text-purple-500'>90+</h3>
                            <p className='text-sm sm:text-base text-gray-300'>Projects I have Done</p>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default About
