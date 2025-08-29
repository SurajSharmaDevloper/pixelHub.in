import { Link } from 'react-router-dom'
import Search from '../assets/Searchlogo.svg'
import cart from '../assets/CartBag.svg'
import menu from '../assets/menu.svg'
import { useState } from 'react'
import Dropdown from './Dropdown'
import SearchBox from './SearchBox'


const Navbar = () => {

    const [isMenuOpen , setisMenuOpen] = useState(false);
    const [isSearchOpen , setisSearchOpen] = useState(false);

    const closeSearch = () => setisSearchOpen(false);
    const closeModal = () => setisMenuOpen(false);

  return (
    <nav className='w-full bg-zinc-100 z-10 sticky top-0 right-0'>
        <div className='w-[95%] mx-auto flex justify-around  max-[965px]:justify-between max-[300px]:gap-[50px]  gap-[100px] items-center'>
            <div>
                <h1 className='font-semibold text-neutral-800 text-xl' >PixelHub.in</h1>
            </div>

            <div className='flex max-[965px]:hidden'>
                <ul className='flex justify-around items-center gap-8 cursor-pointer'>
                    <li className='text-sm py-4 group transition-opacity'>
                        <a className='mb-2 hover:border-b-2'>Store</a>
                    </li>
                    
                    <li className='text-sm py-4 group transition-opacity'>
                        <a className='mb-2 hover:border-b-2'>Tv & Home</a>
                    </li>
                    <li className='text-sm py-4 group transition-opacity'>
                        <a className='mb-2 hover:border-b-2'>Entertainment</a>
                    </li>
                    <li className='text-sm py-4 group transition-opacity'>
                        <a className='mb-2 hover:border-b-2'>Accessories</a>
                    </li>
                    <li className='text-sm py-4 group transition-opacity'>
                        <a className='mb-2 hover:border-b-2'>Support</a>
                    </li>
                </ul>
            </div>
            {/* user credentials */}
            <div className='flex justify-around items-center gap-5   cursor-pointer '>
                <button className='cursor-pointer' onClick={()=>{setisSearchOpen(!isSearchOpen) , setisMenuOpen(false)}}>
                    <img className='w-8' src={Search} alt="" />
                </button>
                <button className='cursor-pointer'>
                    <img className='w-4' src={cart} alt="" />
                </button>
                <button className='hidden max-[965px]:block cursor-pointer' onClick={()=>{  setisMenuOpen(!isMenuOpen) , setisSearchOpen(false)} }>
                    <img className='w-5' src={menu} alt="" />
                </button>
            </div>

           {isMenuOpen && <Dropdown/>}
           {isSearchOpen && <SearchBox /> }


        </div>
    </nav>
  )
}

export default Navbar