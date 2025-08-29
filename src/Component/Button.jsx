import React, { Children  } from 'react'

const Button = ({children , textColor ='#211C24', borderColor='#ffffff' }) => {
  return (
    <button className={`border-2 border-${borderColor} rounded-lg py-2 px-10  max-[400px]:px-5  hover:bg-white hover:text-[${textColor}] active:bg-zinc-200 max-[400px]:text-sm `}>{children}</button>
  )
}

export default Button