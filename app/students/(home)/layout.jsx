

import Navbar from '@/app/home/_components/Navbar'
import { SidebarProvider } from '@/components/ui/sidebar'
import React from 'react'
import { StudentAppSidebar } from '../_components/StudentAppSidebar'



const layout = ({children}) => {
    return (
        <>
            <SidebarProvider>
                <StudentAppSidebar/>
                <main className="flex-1">
                    <Navbar />
                    {children}
                </main>
            </SidebarProvider>
        </>
    )
}

export default layout