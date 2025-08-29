import React from "react";
import iphone from "../assets/iphone.png";
import iphone2 from "../assets/iphone13Mobile.png";
import Button from "../Component/Button";
import headphone1 from "./LandingPageAssets/headDesktop.png";
import headphone2 from "./LandingPageAssets/headMobile.png";
import macDesktop from "./LandingPageAssets/macDesktop.png";
import macMobile from "./LandingPageAssets/macMobile.png";
import playDesktop from "./LandingPageAssets/playDesktops.png";
import playMobile from "./LandingPageAssets/playMobile.png";
import visionDesktop from "./LandingPageAssets/visionDesktop.png";
import visionMobile from "./LandingPageAssets/visionMobile.png";
import Navbar from "../Component/Navbar";
import Categories from "../Component/Categories";

const LandingPage = () => {
  return (
    <>
    <Navbar/>
      <main className="w-full bg-[#211C24] flex justify-center items-center ">
        <div className="flex w-[90%] max-[885px]:flex-col max-[885px]:mt-10 max-[885px]:w-full max-[885px]:gap-1   justify-center items-center gap-[50px]">
          <div className="w-[55%] grid place-items-center max-[885px]:w-full max-[885px]:p-10">
            <div className="w-full max-[885px]:text-center">
              <div className="w-full">
                <h4 className="font-[inter] font-semibold text-zinc-400 text-2xl max-[400px]:text-xl">
                  Pro.Beyond.
                </h4>
              </div>
              <div className="text-white text-8xl font-thin w-full max-[400px]:text-6xl">
                <h1>
                  IPhone 14 <span className="font-semibold">Pro</span>
                </h1>
              </div>
              <div className="text-white text-lg mt-5  max-[400px]:text-sm">
                <p>Created to change everything for the better. For everyone</p>
              </div>
              <div className="text-white text-md mt-4">
                <Button>Shop now</Button>
              </div>
            </div>
          </div>
          <div className="w-[40%] max-[885px]:w-full ">
            <div className="flex justify-items-center items-center px-5 w-full">
              <div className="grid place-content-center w-full ">
                <img className="max-[885px]:hidden" src={iphone} alt="" />
                <img
                  className="hidden max-[885px]:block"
                  src={iphone2}
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      <main className="w-full flex flex-wrap max-[1060px]:flex-col max-[650px]:pt-10">
        <div className="w-[50%] h-[600px] max-[650px]:h-auto  max-[1060px]:w-full">
          <div className="w-full flex max-[650px]:flex-col justify-center items-center h-[328px]">
            <div className="flex justify-center items-end h-[100%] max-[650px]:w-full" >
              <img className="max-w-[300px] max-[650px]:hidden " src={playDesktop} alt="" />
              <img className="hidden max-[650px]:block" src={playMobile} alt="" />
            </div>
            <div className="flex pr-3 flex-col justify-center items-center text-center max-[650px]:p-5 max-[650px]:w-full">
              <h1 className="text-5xl max-[650px]:text-3xl " >Playstation 5</h1>
              <p className="text-sm max-[650px]:text-xs text-zinc-400 mt-5">
                Incredibly powerful CPUs, GPUs, and an SSD with integrated I/O
                will redefine your PlayStation experience.
              </p>
            </div>
          </div>

          <div className="  flex max-[650px]:flex-col  w-full max-[650px]:h-auto h-[272px]">
            <div className="w-[50%] max-[650px]:w-full flex justify-between max-[650px]:flex-col max-[650px]:justify-center bg-[#EDEDED] items-center">
              <div className="max-[650px]:w-full max-[650px]:flex max-[650px]:justify-center max-[650px]:items-center">
                <img className="max-[650px]:hidden  " src={headphone1} alt="" />
                <img className="hidden max-[650px]:block mt-5" src={headphone2} alt="" />

              </div>
              <div className="w-[65%] p-5 max-[650px]:w-full max-[650px]:text-center ">
                <h1 className="text-3xl">Apple AirPods <span className="font-semibold"> Max</span></h1>
                <p className="text-sm text-zinc-400">
                  Computational audio. Listen, it's powerful.
                </p>
              </div>
            </div>

            <div className="w-[50%] max-[650px]:w-full bg-[#353535] max-[650px]:flex-col max-[650px]:justify-center flex justify-between items-center">
                <div className="max-[650px]:w-full text-center max-[650px]:flex max-[650px]:justify-center max-[650px]:items-center">
                    <img className="max-[650px]:hidden " src={visionDesktop} alt="" />
                    <img className="hidden max-[650px]:block" src={visionMobile} alt="" />
                </div>
                <div className="p-5 w-[65%] max-[650px]:w-full max-[650px]:text-center">
                    <h1 className="text-3xl text-white font-light">Apple Vision <span className="font-semibold">Pro</span></h1>
                    <p className="text-sm text-zinc-400">An immersive way to experience entertainment.</p>
                </div>
            </div>

          </div>
        </div>

        <div className="w-[50%] bg-[#EDEDED] h-[600px] max-[650px]:h-auto flex justify-center items-center  max-[1060px]:w-full">
          <div className="flex max-[650px]:flex-col-reverse max-[650px]:justify-center justify-between items-center max-[650px]:text-center">
            <div className="p-5 w-[60%] max-[650px]:w-full max-[650px]:flex max-[650px]:flex-col max-[650px]:justify-center max-[650px]:items-center" >
                <h1 className="text-7xl font-light max-[650px]:text-4xl ">Macbook <span className="font-semibold"> Air</span></h1>
                <p className="text-sm text-zinc-400 mb-5 max-[650px]:xs ">The new 15‑inch MacBook Air makes room for more of what you love with a spacious Liquid Retina display.</p>
                <Button textColor ='#211C24' borderColor='#211C24'>Shop now</Button>
            </div>
            <div className=" w-[40%] flex items-center justify-end max-[650px]:w-full max-[650px]:justify-center">
                <img className="max-[650px]:hidden " src={macDesktop} alt="" />
                <img className="hidden max-[650px]:block" src={macMobile} alt="" />
            </div>
          </div>
        </div>
      </main>
      <Categories />
      
      
    </>
  );
};

export default LandingPage;
