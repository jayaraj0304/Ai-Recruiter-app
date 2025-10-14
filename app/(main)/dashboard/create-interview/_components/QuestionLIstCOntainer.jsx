'use client';
import React from 'react'
import { useTheme } from "@/app/provider";

function QuestionLIstCOntainer({questionsList}) {
  const { isDark } = useTheme();

  return (
    <div>
        <h2 className={`font-bold text-lg transition-colors ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}>
          Generated Interview Questions:
        </h2>
        <div className={`p-5 border rounded-xl transition-colors ${
          isDark 
            ? 'bg-gray-800 border-gray-700' 
            : 'bg-white border-gray-300'
        }`}>
          {questionsList.map((item, index) => (
            <div 
              key={index} 
              className={`p-3 border rounded-xl mb-3 transition-colors ${
                isDark 
                  ? 'bg-gray-700 border-gray-600 hover:bg-gray-600' 
                  : 'bg-white border-gray-200 hover:bg-gray-50'
              }`}
            >
              <h2 className={`font-medium transition-colors ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                {item.question}
              </h2>
              <h2 className={`text-sm transition-colors ${
                isDark ? 'text-blue-400' : 'text-primary'
              }`}>
                Type: {item.type}
              </h2>
            </div>
          ))}
        </div>
    </div>
  )
}

export default QuestionLIstCOntainer