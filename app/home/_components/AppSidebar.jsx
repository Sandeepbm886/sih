import { Calendar, Home, Inbox, Search, Settings } from "lucide-react"

import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import { LayoutDashboard } from "lucide-react"
import { UserRoundPen } from "lucide-react"
import { Newspaper } from "lucide-react"
import { BriefcaseBusiness } from "lucide-react"
import { FileUser } from "lucide-react"
import { CircleUserRound } from "lucide-react"
import Image from "next/image"
import { CircleCheckBig } from "lucide-react"

// Menu items.
const items = [
    {
        title: "Dashboard",
        url: "/home/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Manage Alumni",
        url: "/home/managealumini",
        icon: UserRoundPen,
    },
    {
        title: "News Dashboard",
        url: "/home/newsdashboard",
        icon: Newspaper,
    },
    {
        title: "Job Posting",
        url: "/home/jobposting",
        icon: BriefcaseBusiness,
    },
    {
        title: "Manage Documents",
        url: "/home/managedocuments",
        icon: FileUser,
    },
    {
        title: "Approvals",
        url: "/home/approvals",
        icon: CircleCheckBig,
    },
    {
        title: "User Account",
        url: "/home/useraccount",
        icon: CircleUserRound,
    },
    
]

export function AppSidebar() {
    return (
        <Sidebar>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel className={"p-18 flex justify-center flex-col mb-2 bg-amber-50"}>
                        <Image width={120} height={120} alt="logo" src={"/images/schoollogo.png"}/>
                        <p className=" text-black font-bold text-nowrap">WelCome, Admin!</p>
                    </SidebarGroupLabel>
                    <SidebarGroupContent >
                        <SidebarMenu>
                            {items.map((item) => (
                                <SidebarMenuItem  key={item.title}>
                                    <SidebarMenuButton asChild>
                                        <a className=" text-white flex  gap-4 px-8 py-8" href={item.url}>
                                            <item.icon style={{ width: "24px", height: "32px" }} />
                                            <span className="text-[17px]">{item.title}</span>
                                        </a>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    )
}