'use client';
import React from 'react'
import Link from 'next/link'
import { Phone, Video } from 'lucide-react'
import { useTheme } from "@/app/provider";

function CreateOptions() {
  const { isDark } = useTheme();

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 gap-5 w-full'>
        {/* Create New Interview Card */}
        <Link 
          href={'/dashboard/create-interview'} 
          className={`border rounded-lg p-5 cursor-pointer transition-all duration-300 hover:shadow-md group ${
            isDark 
              ? 'bg-gray-800 border-gray-700 hover:border-gray-600 hover:bg-gray-750' 
              : 'bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50'
          }`}
        >
            <div className={`p-3 rounded-lg h-12 w-12 transition-colors ${
              isDark 
                ? 'bg-blue-900/30 text-blue-400 group-hover:bg-blue-900/50' 
                : 'bg-blue-50 text-primary group-hover:bg-blue-100'
            }`}>
              <Video className="h-6 w-6" />
            </div>
            
            <h2 className={`font-bold mt-3 transition-colors ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Create New Interview
            </h2>
            <p className={`mt-2 transition-colors ${
              isDark ? 'text-gray-400' : 'text-gray-500'
            }`}>
              Create AI Interviews and Schedule them with Candidates
            </p>
        </Link>

        {/* Create Phone Screening Call Card */}
        <div className={`border rounded-lg p-5 cursor-pointer transition-all duration-300 hover:shadow-md group ${
          isDark 
            ? 'bg-gray-800 border-gray-700 hover:border-gray-600 hover:bg-gray-750' 
            : 'bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50'
        }`}>
            <div className={`p-3 rounded-lg h-12 w-12 transition-colors ${
              isDark 
                ? 'bg-purple-900/30 text-purple-400 group-hover:bg-purple-900/50' 
                : 'bg-purple-50 text-purple-600 group-hover:bg-purple-100'
            }`}>
              <Phone className="h-6 w-6" />
            </div>
            
            <h2 className={`font-bold mt-3 transition-colors ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Create Phone Screening Call
            </h2>
            <p className={`mt-2 transition-colors ${
              isDark ? 'text-gray-400' : 'text-gray-500'
            }`}>
              Schedule Phone Screening Call with Candidates
            </p>
        </div>
    </div>
  )
}

export default CreateOptions