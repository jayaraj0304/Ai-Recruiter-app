"use client"
import Image from "next/image"
import { Plus, Moon, Sun } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenu
} from "@/components/ui/sidebar"
import { sideBarOptions } from "@/services/Constants"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "@/app/provider"

export default function AppSidebar() {
  const path = usePathname();
  const { isDark, toggleTheme } = useTheme();
  
  return (
    <Sidebar>
      <SidebarHeader className="flex flex-col gap-3 mt-5">
        <div className="flex items-center gap-3">
          <Image
            src={"/logo.png"}
            alt="logo"
            width={200}
            height={100}
            className={`w-[120px] transition-colors ${isDark ? 'filter invert' : ''}`}
          />
        </div>

        <Link href="/dashboard/create-interview" className="w-full">
          <button className="w-full flex items-center justify-center gap-1 px-4 py-3 text-sm rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors">
            <Plus size={20} />
            Create New Interview
          </button>
        </Link>

        {/* Dark Mode Toggle Button */}
        <button
          onClick={toggleTheme}
          className={`w-full flex items-center justify-center gap-2 px-4 py-3 text-sm rounded-md border transition-colors ${
            isDark
              ? 'bg-gray-700 border-gray-600 text-gray-200 hover:bg-gray-600'
              : 'bg-gray-100 border-gray-300 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {isDark ? (
            <>
              <Sun size={18} className="text-yellow-400" />
              <span>Light Mode</span>
            </>
          ) : (
            <>
              <Moon size={18} className="text-blue-600" />
              <span>Dark Mode</span>
            </>
          )}
        </button>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
            <SidebarContent>
                <SidebarMenu>
                    {sideBarOptions.map((option,index) => (
                        <SidebarMenuItem key={index} className='p-1'>
                            <SidebarMenuButton 
                              asChild 
                              className={`p-5 transition-colors ${
                                path === option.path 
                                  ? isDark 
                                    ? 'bg-blue-900/30 text-blue-300 border-r-2 border-blue-500' 
                                    : 'bg-blue-50 text-primary border-r-2 border-blue-500'
                                  : isDark
                                    ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
                                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                              }`}
                            >
                                <Link href={option.path}>
                                <option.icon className={`transition-colors ${
                                  path === option.path 
                                    ? isDark ? 'text-blue-300' : 'text-primary'
                                    : isDark ? 'text-gray-400' : 'text-gray-500'
                                }`}/>
                                <span className={`text-[16px] font-medium transition-colors ${
                                  path === option.path 
                                    ? isDark ? 'text-blue-300' : 'text-primary'
                                    : isDark ? 'text-gray-300' : 'text-gray-700'
                                }`}>
                                  {option.name}
                                </span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarContent>
        </SidebarGroup >
      </SidebarContent>

      <SidebarFooter />
    </Sidebar>
  )
}