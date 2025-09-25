import { assets, infoList, toolsData } from '@/assets/assets'
import React from 'react'
import Image from 'next/image'   
import { motion } from "motion/react"



const About = () => {
  return (
    <motion.div id = 'about' className='w-full px-[12%] py-10 scroll-mt-15'
    initial={{opacity: 0}}
    whileInView={{opacity: 1}}
    transition={{duration: 1}}
    >
      <motion.h4 
      initial={{opacity: 0, y: -20}}
      whileInView={{opacity: 1, y: 0}}
      transition={{duration: 0.5, delay: 0.3}}
      className='text-center mb-2 text-lg font-Ovo'>
          Introduction</motion.h4>
      <motion.h2 
      initial={{opacity: 0, y: -20}}
      whileInView={{opacity: 1, y: 0}}
      transition={{duration: 0.5, delay: 0.5}}
      className='text-center text-5xl font-Ovo'>
          About me</motion.h2>

          <motion.div 
          initial={{opacity: 0}}
          whileInView={{opacity: 1}}
          transition={{duration: 0.8}}
          className='flex w-full flex-col lg:flex-row items-center 
          gap-20 my-5'>
              <motion.div 
              initial={{opacity: 0, scale: 0.9}}
              whileInView={{opacity: 1, scale: 1}}
              transition={{duration: 0.6}}
              className='w-64 sm:w-80 rounded-3xl max-w-none'>
                  <Image src={assets.user_image} alt='user' className='w-full h-full rounded-3xl'/>
              </motion.div>
              <motion.div 
              initial={{opacity: 0}}
              whileInView={{opacity: 1}}
              transition={{duration: 0.8, delay: 1}}
              className='flex-1'>
                    <p className='mb-10 max-w-2xl font-Ovo'
                    >I am a Computer Science student at California State University, Long Beach! On my free time,
                    I love playing basketball, go rock climbing, study Japanese, and probably make travel plans.
                    </p>

                    <motion.ul 
                    initial={{opacity: 0}}
                    whileInView={{opacity: 1}}
                    transition={{duration: 0.8}}
                    
                    className='grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl'>
                        {infoList.map(({icon, iconDark, title, description}, 
                        index)=>(
                            <motion.li 
                            whileHover={{scale: 1.05}}
                            className='border-[0.5px] border-gray-400 rounded-xl p-6 cursor-pointer 
                            hover:bg-lightHover
                            hover:-translate-y-1 duration-500 hover:shadow-black'
                            key={index}>
                                <Image src={icon} alt={title} className='w-7 mt-3'/>
                                <h3 className='my-4 font-semibold text-gray-700'>{title}</h3>
                                <p className='text-gray-600 text-sm'>{description}</p>
                            </motion.li>
                        ))}
                          
                          {/* LINKS SECTION */}
                          <motion.li
                            whileHover={{ scale: 1.01 }}
                            className="rounded-2xl p-4 border border-gray-300"
                            >
                            <motion.div className="flex flex-col gap-4">
                                {/* LinkedIn */}
                                <a
                                href="https://www.linkedin.com/in/kmod24"
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white/70
                                            px-4 py-3 shadow-sm transition hover:bg-lightHover/80"
                                >
                                <Image src={assets.linkedinimg} alt="LinkedIn" className="w-5 h-5" />
                                <span className="text-sm font-medium">LinkedIn</span>
                                </a>

                                {/* GitHub */}
                                <a
                                href="https://github.com/kmod24"
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white/70
                                            px-4 py-3 shadow-sm transition hover:bg-lightHover/80"
                                >
                                <Image src={assets.githubimg} alt="GitHub" className="w-5 h-5" />
                                <span className="text-sm font-medium">GitHub</span>
                                </a>

                                {/* Spotify */}
                                <a
                                href="https://open.spotify.com/user/kwlsn2w8kn5r7d7jbxedhoyir"
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white/70
                                            px-4 py-3 shadow-sm transition hover:bg-lightHover/80"
                                >
                                <Image src={assets.spotifyimg} alt="Spotify" className="w-5 h-5" />
                                <span className="text-sm font-medium">Spotify</span>
                                </a>

                                {/* Discord */}
                                <a
                                href="https://discordapp.com/users/kmod."
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white/70
                                            px-4 py-3 shadow-sm transition hover:bg-lightHover/80"
                                >
                                <Image src={assets.discordimg} alt="Discord" className="w-5 h-5" />
                                <span className="text-sm font-medium">Discord</span>
                                </a>
                            </motion.div>
                            </motion.li>


                    </motion.ul>

                    <motion.h4 
                    initial={{y: 0, opacity: 0}}
                    whileInView={{y: 0, opacity: 1}}
                    transition={{delay: 1.3, duration: 0.5}}
                    className='my-2 text-gray-700 font-Ovo'>Tools I use:</motion.h4>

                    <motion.ul 
                    initial={{opacity: 0}}
                    whileInView={{opacity: 1}}
                    transition={{delay: 1.5, duration: 0.6}}
                    className='flex items-center gap-3 sm:gap-5'>
                        {toolsData.map((tool, index)=>(
                            <motion.li 
                            whileHover={{scale: 1.1}}
                            className='flex items-center justify-center 
                            w-12 sm:w-14 aspect-square border border-gray-400
                            rounded-lg cursor-pointer hover:-translate-y-1 duration-500'
                            key={index}>
                                <Image src={tool} alt='Tool' className='w-5
                                smL:w-7'/>
                            </motion.li>
                        ))}
                    </motion.ul>
              </motion.div>
          </motion.div>
    </motion.div>
  )
}

export default About
