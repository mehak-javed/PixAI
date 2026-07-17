"use client"
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import logo from '../public/snapnestlogo.png'
import { usePathname } from 'next/navigation'
const Header = () => {
    const path = usePathname();
  return (
    <header className='fixed top-6 left-1/2 transform -translate-x-1/2 z-50 text-nowrap'>
        
        <div className='backdrop-blur-md bg-white/10 border border-white/20 rounded-full px-8 py-0 flex items-center justify-center gap-5'>
        <Link href = "/" className = "mr-10 md:mr-20">
        <Image src= {logo} width={96} height={24} alt="Logo" className='min-w-24 object-cover'/>
        </Link>
            {path === "/" && <div className='hidden md:flex space-x-6'>
                <Link
                    href="#features"
                    className='text-white font-medium transition-all duration-300 hover:text-cyan-400 cursor-pointer'>
                        Features 
                </Link>
                <Link
                    href="#pricing"
                    className='text-white font-medium transition-all duration-300 hover:text-cyan-400 cursor-pointer'>
                        Pricing
                </Link>
                <Link
                    href="#contact"
                    className='text-white font-medium transition-all duration-300 hover:text-cyan-400 cursor-pointer'>
                        Contact
                </Link>
                
                </div>}
        </div>
    </header>
  )
}

export default Header