import React from 'react'
import { motion } from "framer-motion";
import { Power4, Expo } from "gsap/all";

function Landing() {
  return (
    <div className="relative w-full h-[135vh] sm:h-[270vh]  ">
      <div className="picture w-full h-full overflow-hidden">
        <img data-scroll data-scroll-speed="-1"
          className="h-full w-full object-cover"
          src="https://a.storyblok.com/f/133769/1920x2716/5c24d6b467/exo-ape-hero-1.jpg/m/2400x3395/filters:quality(90)"
          alt=""
        />
      </div>

      <div className="absolute top-0 w-full  ">
        <div className="  h-full text max-w-screen-2xl mx-auto  px-5 sm:px-25 text-white">
          <div className="para  mt-72 sm:mt-[25rem]">
            {[
              "Global digital design studio partnering with",
              "brands and business that create exceptional",
              " experiences where people Live, work , and unwind.",
            ].map((items,index)=>{
              return (
                <p key={index} className="text-md masker sm:text-3xl overflow-hidden  ">
                  <motion.span
                    initial={{ rotate: 90, y: "100%", opacity: 0 }}
                    animate={{ rotate: 0, y: 0, opacity: 1 }}
                    transition={{ ease:[0.22, 1, 0.36, 1], duration:1 , delay:index*.2}}
                    className="inline-block origin-left "
                  >
                    {items}
                    
                  </motion.span>
                </p>
              );
            })}
          </div>

          <div className="headings mt-5 sm:mt-10 ">
            {["digital" ," Design" , "Experience"].map((item ,index)=>{
              return (
                <h1 key={index} className="text-6xl sm:text-[11rem] font-semibold sm:py-7 sm:-mt-2  mt-2 overflow-hidden traking-tighter leading-none ">
                  <motion.span
                    initial={{ rotate: 90, y: "100%", opacity: 0 }}
                    animate={{ rotate: 0, y: 0, opacity: 1 }}
                    transition={{ ease: [0.22, 1, 0.36, 1], duration: 1 , delay:1+index*.15 }}
                    className="inline-block  origin-left  "
                  >
                    {item}
                  </motion.span>
                </h1>
              );
            })}
            
            
          </div>

          <div className="para2 mt-10   sm:mt-20  sm:w-1/2">
            <p className="sm:text-xl">
              We help experience-driven companies thrive by making their
              audience feel the refined intricacies of their brand and product
              in the digital space. Unforgettable journeys start with a click.
            </p>
          </div>

          <a
            className="sm:text-xl  border-b-[.3px] sm:border-b-[1px] border-zinc-100 pb-1 inline-block mt-10 "
            href="#"
          >
            The Studio
          </a>
        </div>
      </div>
    </div>
  );
}

export default Landing
