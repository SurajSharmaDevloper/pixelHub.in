import React from "react";
import { useRef } from "react";
import Box from "./Box";
import Mobile from "../assets/Phones.png";
import camera from "../assets/Cameras.png";
import Game from "../assets/Gaming.png";
import Head from "../assets/Headphones.png";
import Computers from "../assets/Computers.png";
import SmartWathes from "../assets/Smart Watches.png";

export default function Categories() {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({
      left: -200, // scroll amount in px
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({
      left: 200,
      behavior: "smooth",
    });
  };

  return (
    <div className="w-full pt-[50px] bg-[#EDEDED]">
      <div className="w-[80%] mx-auto flex flex-col gap-5">
        <div className="w-full flex justify-between items-center">
          <h2 className="font-semibold text-2xl">Browse by Categories</h2>
          
          <div className="flex max-[650px]:gap-2 gap-10">
            <button
              onClick={scrollLeft}
              className=""
            >
              <i className='bxr  bx-chevrons-left text-4xl font-thin' ></i> 
            </button>
            <button
              onClick={scrollRight}
              className=""
            >
              <i className='bxr  bx-chevrons-right text-4xl font-thin' ></i> 
            </button>
          </div>
        </div>
        <hr className="w-full" />

        <div
          ref={scrollRef}
          className="w-full flex justify-center items-center gap-5 max-[650px]:overflow-visible  max-[650px]:flex-wrap  overflow-x-scroll no-scrollbar bg-red-40 scroll-smooth"
        >
          <Box Img={Mobile} content="phones" />
          <Box Img={camera} content="Camera" />
          <Box Img={Game} content="Gaming" />
          <Box Img={Head} content="Headphones" />
          <Box Img={Computers} content="Computers" />
          <Box Img={SmartWathes} content="Smart Watches" />
        </div>
      </div>
    </div>
  );
}