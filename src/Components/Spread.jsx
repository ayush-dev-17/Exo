import React from 'react'
import { motion } from "framer-motion";
import { Power4, Expo } from "gsap/all";


function Spread() {
  return (
    <div className="w-full  bg-white ">
      <div className="max-w-screen-2xl mx-auto px-5 sm:px-10  flex justify-center flex-col sm:flex sm:items-center sm:justify-center sm:flex-col text-black py-20">
        <div className="svg flex gap-3 justify-center">
          <svg
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 "
            data-v-669b4a84=""
          >
            <path
              d="M7.41908 4.56679L6.13722 0L4.85418 4.92566L0 6L4.85418 7.25435L6.13722 12L7.3276 7.25435L12 6L7.41908 4.56679Z"
              fill="currentColor"
              data-v-669b4a84=""
            ></path>
          </svg>

          <h3 className="text-sm ">In the media</h3>
        </div>

        {["Spread" , "the News"].map((items, index)=>{
          return <h1 key={index} className=" overflow-hidden text-center mt-5 text-6xl  tracking-tighter  leading-none sm:text-9xl sm:tracking-tighter sm:font-semibold">
            <motion.span
              initial={{ rotate: 90, y: "40%", opacity: 0 }}
              whileInView={{ rotate: 0, y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transatiton={{ ease: [0.22, 1, 0.36, 1], duration:5 , delay:index*2 }}
              className="inline-block origin-left "
            >
              {items}
              
            </motion.span>
          </h1>;
        })}
        
        <p className="text-center mt-10 text-[1.3rem] leading-none  sm:text-center sm:w-[24rem] ">
          Find out more about our work on these leading design and technology
          platforms.
        </p>
        <div className="label flex justify-center flex-col items-center">
          <h5 className="mt-5 text-[1.2rem] text-center sm:mt-10  ">
            Browser all news
          </h5>
          <div className="border w-36 border-zinc-400  text-center "></div>
        </div>
      </div>
    </div>
  );
}

export default Spread
