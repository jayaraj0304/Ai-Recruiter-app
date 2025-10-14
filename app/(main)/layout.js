// app/dashboard/layout.js
import React from 'react'
import DashboardProvider from './providerr' // This should NOT contain Provider

function DashboardLayout({ children }){
    return (
        <div className='bg-secondary'>
            <DashboardProvider>
                <div className='p-10'>
                    {children} {/* ❌ Remove the Provider wrapper from here */}
                </div>
            </DashboardProvider>
        </div>
    )
}
export default DashboardLayout