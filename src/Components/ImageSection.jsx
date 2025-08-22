import { useEffect, useRef } from "react";
import React from 'react'
import gsap, { Linear,  ScrollTrigger } from "gsap/all"

function ImageSection() {
  const parent = useRef();
  const first = useRef();
  const second = useRef();
  const third = useRef();
  const fourth = useRef();

  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger)
    var tl = gsap.timeline({
      scrollTrigger:{
        trigger: parent.current,
        start:"0 80%",
        scrub:1,
        

      }
    })
    tl
    .to(first.current, {
      x: "50%",
      ease: Linear,
    } ,"a")

    .to(second.current, {
      x: "-50%",
      ease: Linear,
    },"a")
    .to(third.current,{
        x: "-50%",
        ease: Linear,
      },"a")
    
    
    .to(fourth.current, {
        x: "50%",
        ease: Linear,
      },"a");
    })

  return (
    <div ref={parent} className="w-full h-[80vh] bg-white max-w-screen-2xl mx-auto px-5 sm:px-10  sm:h-[130vh] flex items-center justify-center py-20">
      <div className="w-[40%] h-1/2 relative sm:relative">
        <div ref={first} className="absolute w-20 h-[7rem] -right-1/3 top-3 sm:absolute sm:w-33 sm:h-[12rem] sm:-right-2/24 sm:z-[999] sm:top-[-15%]">
          <img
            className="h-full w-full object-cover"
            src="https://a.storyblok.com/f/133769/348x494/21becfd449/home-news-3.jpg/m/1200x1703/filters:quality(90)"
            alt=""
          />
        </div>

        <div  ref={second} className="absolute w-[8rem] aspect-video  top-1/6 -left-1/3  sm:absolute sm:w-[18rem] sm:-left-1/3 sm:z-[999] sm:top-1/32">
          <video
            autoPlay
            loop
            muted
            className="h-full w-full  absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            src="https://a.storyblok.com/f/133769/x/9c433c7aac/home-news-diesel-be-a-follower.mp4"
          ></video>
        </div>

        <div ref={third} className="absolute w-[7rem] aspect-video  bottom-[-25%] -left-[40%] sm:absolute sm:w-[16rem] sm:bottom-[-50%]  sm:-left-1/4 sm:z-[999]">
          <img
            className="h-full w-full object-cover"
            src="https://a.storyblok.com/f/133769/758x508/8a1ff60d00/home-news-4.jpg/m/1200x804/filters:quality(90)"
            alt=""
          />
        </div>

        <div ref={fourth} className="absolute w-[8rem] aspect-[1.5/1]  bottom-[-60%] -right-[50%] sm:absolute sm:w-[17rem] sm:-right-1/3 sm:bottom-[-70%] sm:z-[999]">
          <video
            autoPlay
            muted
            loop
            className="h-full w-full  absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            src="https://a.storyblok.com/f/133769/x/9c433c7aac/home-news-diesel-be-a-follower.mp4"
          ></video>
        </div>

        <img
          className="w-full h-[150%] object-cover sm:h-[90vh] sm:w-[50vh] sm:absolute sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2"
          src="https://a.storyblok.com/f/133769/748x1278/5784aa7150/home-news-1.jpg/m/1200x2050/filters:quality(90)"
          alt=""
        />
      </div>
    </div>
  );
}

export default ImageSection
