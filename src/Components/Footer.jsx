import React from 'react'

function Footer() {
  return (
    <div className="w-full text-white">
      <div className="max-w-screen-2xl mx-auto pl-5 sm:px-10 bg-black py-20">
        <div className="fvid w-full flex gap-5 relative  sm:relative">
          <h1 className="text-5xl z-[999] sm:text-9xl ">
            Our <br></br> Story
          </h1>
          <video
            autoPlay
            muted
            loop
            className="w-[18rem] absolute left-[19%]  sm:w-[52%] sm:left-[35%] "
            src="/video-6.mp4"
          ></video>
        </div>

        <p className="mt-10 text-xl text-zinc-500 font-semibold sm:w-[25rem]">
          The story behind Exo Ape is one of exploration, creativity and
          curiosity.
        </p>

        <a
          className="sm:text-xl border-b-[2px] sm:border-b-[1px] sm:hidden font-semibold border-zinc-400 text-zinc-500  inline-block mt-5"
          href="#"
        >
          Our Story
        </a>

        <div className="border-b-[.3px]   border-zinc-400 mt-10 pl-5 w-82 sm:w-full">
          {" "}
        </div>

        <div className="icons flex gap-26 mt-10 sm:gap-38">
          <div className=" flex-col text-1xl text-zinc-400 font-semibold hidden sm:block ">
            <a href="" className="inline-block leading-[2.1] ">
              Willem II Singel 8<br />
              6041 HS, Roermond
              <br />
              The Netherlands <br />
              hello@exoape.com
            </a>
          </div>

          <div className="icon flex flex-col gap-3 capitalize text-1xl text-zinc-400 font-semibold">
            
            <a href="">work</a>
            <a href="">studio</a>
            <a href="">news</a>
            <a href="">contact</a>
          </div>

          <div className="icon flex gap-3 capitalize flex-col text-1xl text-zinc-400 font-semibold">
            <a href="">Behance</a>
            <a href="">Dribble</a>
            <a href="">instagram</a>
            <a href="">linkedin</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer
