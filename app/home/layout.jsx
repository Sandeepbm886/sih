import { SidebarProvider } from '@/components/ui/sidebar'
import React from 'react'
import { AppSidebar } from './_components/AppSidebar'
import Navbar from './_components/Navbar'

const layout = ({children}) => {
    return (
        <>
            <SidebarProvider>
                <AppSidebar />
                <main className="flex-1">
                    <Navbar />
                    {children}
                </main>
            </SidebarProvider>
        </>
    )
}

export default layout