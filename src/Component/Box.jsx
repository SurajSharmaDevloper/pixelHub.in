import React from 'react'

const Box = (props) => {
  return (
    <div className=' bg-gray-300 w-[160px] h-[128px] max-[450px]:w-[100px] max-[450px]:h-[60px] flex justify-center items-center rounded-md shrink-0  ' >
        <div className='flex justify-center items-center flex-col shrink-0'>
            <div className='h-[48px] w-[48px] max-[450px]:h-[20px] max-[450px]:w-[20px] '>
                <img src={props.Img} alt="" />
            </div>
            <div >
                <p className='font-medium text-lg max-[450px]:text-xs break-word'>{props.content}</p>
            </div>
        </div>
    </div>
  )
}

export default Box