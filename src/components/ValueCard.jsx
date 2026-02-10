import React from 'react'

export default function ValueCard({ number, title, text }) {
  return (
    <div>
      <h2 className='text-[65px] font-semibold text-[#000000]'>{number}</h2>
      <h3 className='w-81.5 text-[25px] font-semibold text-[#000000]'>{title}</h3>
      <p className='w-77.75 mt-2 text-[15px] font-normal text-[#000000]'>{text}</p>
    </div>
  )
}
