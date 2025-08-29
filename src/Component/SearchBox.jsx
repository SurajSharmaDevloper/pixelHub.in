import React from "react";
import Search from "../assets/Searchlogo.svg";

const SearchBox = () => {
  return (
    <>
      <div
        className={`fixed top-[39.525px] z-50  left-0 bg-zinc-200 w-full py-5 `}
      >
        
        <div className="flex items-center justify-start gap-3 w-full max-[986px]:justify-center max-[415px]:p-0  px-10 flex-wrap ">
          <div className="flex bg-gray-200 items-center justify-center hover:bg-zinc-100 p-2 border-2 border-neutral-300 rounded-xl max-w-[200px]">
            <img className="w-6" src={Search} alt="" />
            <input className=" outline-hidden border-0 max-w-[150px]" type="text" placeholder="Search here.... " />
          </div>
          <button className="p-[8px] text-md text-neutral-100 rounded-xl bg-blue-500  hover:bg-blue-600 active:bg-blue-400">Search</button>
        </div>
        <div className="p-5"> 
          <hr className="text-zinc-300 h-[3px] bg-zinc-300 " />
          <ul className="flex flex-col justify-around items-center h-[260px] p-5">
          <li className="w-full group transition-all"><h3 className="flex items-center gap-3 text-3xl text-zinc-600 py-5">QuickLinks <i className='bxr  bx-link' ></i>  </h3></li>
          <li className="w-full group transition-all"><a className="flex items-center text-lg gap-3 text-zinc-900 justify-items-start hover:p-1" href="#"> <i className='bxr  bx-arrow-down-right-stroke group-hover:rotate-315'></i> Find a Store</a></li>
          <li className="w-full group transition-all"><a className="flex items-center text-lg gap-3 text-zinc-900 justify-items-start hover:p-1" href="#"> <i className='bxr  bx-arrow-down-right-stroke group-hover:rotate-315'></i> Accessories</a></li>
          <li className="w-full group transition-all"><a className="flex items-center text-lg gap-3 text-zinc-900 justify-items-start hover:p-1" href="#"> <i className='bxr  bx-arrow-down-right-stroke group-hover:rotate-315'></i> AirPods</a></li>
          <li className="w-full group transition-all"><a className="flex items-center text-lg gap-3 text-zinc-900 justify-items-start hover:p-1" href="#"> <i className='bxr  bx-arrow-down-right-stroke group-hover:rotate-315'></i> Apple Intelligence</a></li>
          <li className="w-full group transition-all"><a className="flex items-center text-lg gap-3 text-zinc-900 justify-items-start hover:p-1" href="#"> <i className='bxr  bx-arrow-down-right-stroke group-hover:rotate-315'></i> Apple Trade In</a></li>
        </ul>
        </div>
        
        
      </div>
    </>
  );
};

export default SearchBox;
