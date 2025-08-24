import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className='bg-blue-300 p-4 text-black-500 font-bold justify-between flex'>
        <Link href="/">home page</Link>
        <Link href="/about">about</Link>
        <Link href="/contact">contact</Link>
    </div>
  )
}

export default Navbar