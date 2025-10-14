'use client';
import React from 'react'
import WelcomeContainer from './_components/WelcomeContainer'
import CreateOptions from './_components/CreateOptions'
import LatestInterviewsList from './_components/LatestInterviewsList'
import { useTheme } from '@/app/provider'

function Dashboard() {
  const { isDark } = useTheme();
  
  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      {/*<WelcomeContainer />*/}
      <h2 className={`my-3 font-bold text-2xl transition-colors ${
        isDark ? 'text-white' : 'text-gray-900'
      }`}>
        Dashboard
      </h2>
      <CreateOptions />
      <LatestInterviewsList/>
    </div>
  )
}

export default Dashboard