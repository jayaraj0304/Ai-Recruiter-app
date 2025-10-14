'use client';
import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { ArrowRight } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { InterviewType } from "@/services/InterviewType";
import { useTheme } from "@/app/provider";

function FormContainer({ onHandleInputChange, GoToNext }) {
  const [interviewType, setInterviewType] = useState([]);
  const { isDark } = useTheme();

  useEffect(() => {
    onHandleInputChange("type", interviewType);
  }, [interviewType]);

  const handleInterviewType = (type) => {
    const isSelected = interviewType.includes(type.title);
    if (!isSelected) {
      setInterviewType((prev) => [...prev, type.title]);
    } else {
      const result = interviewType.filter((item) => item !== type.title);
      setInterviewType(result);
    }
  };

  return (
    <div className={`p-5 rounded-xl shadow-md transition-colors duration-300 ${
      isDark 
        ? 'bg-gray-800 border border-gray-700' 
        : 'bg-white border border-gray-200'
    }`}>
      {/* Job Position */}
      <div>
        <h2 className={`text-sm font-medium transition-colors ${
          isDark ? 'text-gray-200' : 'text-gray-900'
        }`}>
          Job Position
        </h2>
        <Input
          placeholder="e.g. Full Stack Developer"
          className={`mt-2 w-full transition-colors ${
            isDark 
              ? 'border-gray-600 bg-gray-700 text-white placeholder-gray-400' 
              : 'border-gray-300 bg-white'
          }`}
          onChange={(event) =>
            onHandleInputChange("jobPosition", event.target.value)
          }
        />
      </div>

      {/* Job Description */}
      <div className="mt-5">
        <h2 className={`text-sm font-medium transition-colors ${
          isDark ? 'text-gray-200' : 'text-gray-900'
        }`}>
          Job Description
        </h2>
        <Textarea
          placeholder="Enter detailed job description"
          className={`mt-2 h-[200px] transition-colors ${
            isDark 
              ? 'border-gray-600 bg-gray-700 text-white placeholder-gray-400' 
              : 'border-gray-300 bg-white'
          }`}
          onChange={(event) =>
            onHandleInputChange("jobDescription", event.target.value)
          }
        />
      </div>

      {/* Interview Duration */}
      <div className="mt-5">
        <h2 className={`text-sm font-medium transition-colors ${
          isDark ? 'text-gray-200' : 'text-gray-900'
        }`}>
          Interview Duration
        </h2>
        <Select
          onValueChange={(value) => onHandleInputChange("duration", value)}
        >
          <SelectTrigger className={`w-full mt-2 transition-colors ${
            isDark 
              ? 'border-gray-600 bg-gray-700 text-white' 
              : 'border-gray-300 bg-white'
          }`}>
            <SelectValue placeholder="Select Duration" />
          </SelectTrigger>
          <SelectContent className={isDark ? 'bg-gray-800 border-gray-700 text-white' : ''}>
            <SelectItem 
              value="5 Min"
              className={isDark ? 'focus:bg-gray-700 focus:text-white' : ''}
            >
              5 Min
            </SelectItem>
            <SelectItem 
              value="15 Min"
              className={isDark ? 'focus:bg-gray-700 focus:text-white' : ''}
            >
              15 Min
            </SelectItem>
            <SelectItem 
              value="30 Min"
              className={isDark ? 'focus:bg-gray-700 focus:text-white' : ''}
            >
              30 Min
            </SelectItem>
            <SelectItem 
              value="45 Min"
              className={isDark ? 'focus:bg-gray-700 focus:text-white' : ''}
            >
              45 Min
            </SelectItem>
            <SelectItem 
              value="60 Min"
              className={isDark ? 'focus:bg-gray-700 focus:text-white' : ''}
            >
              60 Min
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Interview Type */}
      <div className="mt-5">
        <h2 className={`text-sm font-medium transition-colors ${
          isDark ? 'text-gray-200' : 'text-gray-900'
        }`}>
          Interview Type
        </h2>
        <div className="flex gap-3 flex-wrap mt-2">
          {InterviewType.map((type, index) => (
            <div
              key={index}
              onClick={() => handleInterviewType(type)}
              className={`flex items-center cursor-pointer gap-2 px-4 py-2 border rounded-2xl transition-all duration-200
                ${
                  interviewType.includes(type.title)
                    ? isDark
                      ? "bg-blue-900/30 text-blue-300 border-blue-700"
                      : "bg-blue-50 text-primary border-blue-200"
                    : isDark
                    ? "bg-gray-700 text-gray-300 border-gray-600 hover:bg-gray-600 hover:border-gray-500"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100 hover:border-gray-400"
                }
              `}
            >
              <type.icon className="h-4 w-4" />
              <span className="text-sm">{type.title}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Submit Button */}
      <div className="mt-5 flex justify-end">
        <Button 
          className='cursor-pointer transition-colors'
          onClick={GoToNext}
        >
          Generate Questions <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

export default FormContainer;