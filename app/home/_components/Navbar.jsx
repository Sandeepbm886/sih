"use client"
import {  SidebarTrigger } from '@/components/ui/sidebar';
import { UserButton, useUser } from '@clerk/nextjs';
import React from 'react'

const Navbar = () => {
    const { user } = useUser()
    return (
        <nav className=' h-15 bg-amber-600 justify-between items-center p-4 flex'>
            
            <div className='flex items-center gap-2'>
                <SidebarTrigger className={"text-white w-8 h-8 sm:w-10 sm:h-10 cursor-pointer border-2"}  />
                <p className='font-bold text-white sm:text-2xl'>GraduateTracer</p>
            </div>
            <div className='flex items-center gap-2 font-light text-white sm:text-[24px]'>
                <UserButton />
                {user ? (user.firstName) : "None"}
            </div>
        </nav>
    )
}

export default Navbar