import React from 'react'

const Dropdown = () => {
  return (
    <>
          <div className={`fixed top-[39.525px] z-50 hidden max-[965px]:block  left-0 bg-zinc-200 w-full h-[510px] `}>
                    <ul className='flex flex-col justify-around w-full items-center p-5 '>
                    <li className='text-sm hover:bg-zinc-300 w-full p-3 group hover:p-4'>
                        <a className='pl-10'><i className='bxr  bx-arrow-down-right-stroke group-hover:rotate-315'></i>  Store</a>
                    </li>
                    <li className='text-sm hover:bg-zinc-300 w-full p-3 group hover:p-4 '>
                        <a className='pl-10'><i className='bxr  bx-arrow-down-right-stroke group-hover:rotate-315'></i>  Mac</a>
                    </li>
                    <li className='text-sm hover:bg-zinc-300 w-full p-3 group hover:p-4'>
                        <a className='pl-10'><i className='bxr  bx-arrow-down-right-stroke group-hover:rotate-315'></i>  iPad</a>
                    </li>
                    <li className='text-sm hover:bg-zinc-300 w-full p-3 group hover:p-4'>
                        <a className='pl-10'><i className='bxr  bx-arrow-down-right-stroke group-hover:rotate-315'></i>  iPhone</a>
                    </li>
                    <li className='text-sm hover:bg-zinc-300 w-full p-3 group hover:p-4'>
                        <a className='pl-10'><i className='bxr  bx-arrow-down-right-stroke group-hover:rotate-315'></i>  Watch</a>
                    </li>
                    <li className='text-sm hover:bg-zinc-300 w-full p-3 group hover:p-4'>
                        <a className='pl-10'><i className='bxr  bx-arrow-down-right-stroke group-hover:rotate-315'></i>  AirPods</a>
                    </li>
                    <li className='text-sm hover:bg-zinc-300 w-full p-3 group hover:p-4'>
                        <a className='pl-10'><i className='bxr  bx-arrow-down-right-stroke group-hover:rotate-315'></i>  Tv & Home</a>
                    </li>
                    <li className='text-sm hover:bg-zinc-300 w-full p-3 group hover:p-4'>
                        <a className='pl-10'><i className='bxr  bx-arrow-down-right-stroke group-hover:rotate-315'></i>  Entertainment</a>
                    </li>
                    <li className='text-sm hover:bg-zinc-300 w-full p-3 group hover:p-4'>
                        <a className='pl-10'><i className='bxr  bx-arrow-down-right-stroke group-hover:rotate-315'></i>  Accessories</a>
                    </li>
                    <li className='text-sm hover:bg-zinc-300 w-full p-3 group hover:p-4'>
                        <a className='pl-10'><i className='bxr  bx-arrow-down-right-stroke group-hover:rotate-315'></i>  Support</a>
                    </li>
                </ul>
            </div>
    </>
  )
}

export default Dropdown