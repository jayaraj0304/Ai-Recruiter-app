'use client';
import { Calendar, Clock, MessageCircleQuestionIcon } from "lucide-react";
import moment from "moment";
import React from "react";
import { useTheme } from "@/app/provider";

function InterviewDetailContainer({ interviewDetail }) {
  const { isDark } = useTheme();

  const parsedQuestions = (() => {
    const raw = interviewDetail?.questionsList;

    try {
      const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
      if (Array.isArray(parsed)) return parsed;
      if (Array.isArray(parsed?.interviewQuestions)) return parsed.interviewQuestions;
      return [];
    } catch {
      return [];
    }
  })();

  return (
    <div className={`p-5 border rounded-xl shadow-sm mt-5 transition-colors duration-300 ${
      isDark 
        ? 'bg-gray-800 border-gray-700' 
        : 'bg-white border-gray-200'
    }`}>
      <h2 className={`font-bold text-lg transition-colors ${
        isDark ? 'text-white' : 'text-gray-900'
      }`}>
        {interviewDetail?.jobPosition}
      </h2>

      {/* Info row */}
      <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 lg:pr-52">
        <div>
          <h2 className={`text-sm transition-colors ${
            isDark ? 'text-gray-400' : 'text-gray-500'
          }`}>
            Duration
          </h2>
          <h2 className={`font-bold flex text-sm items-center gap-2 transition-colors ${
            isDark ? 'text-gray-200' : 'text-gray-900'
          }`}>
            <Clock className={`h-4 w-4 transition-colors ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`} />
            {interviewDetail?.duration}
          </h2>
        </div>

        <div>
          <h2 className={`text-sm transition-colors ${
            isDark ? 'text-gray-400' : 'text-gray-500'
          }`}>
            Created on
          </h2>
          <h2 className={`font-bold flex text-sm items-center gap-2 transition-colors ${
            isDark ? 'text-gray-200' : 'text-gray-900'
          }`}>
            <Calendar className={`h-4 w-4 transition-colors ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`} />
            {moment(interviewDetail?.created_at).format("MMMM Do YYYY, h:mm a")}
          </h2>
        </div>

        {interviewDetail?.type && (
          <div>
            <h2 className={`text-sm transition-colors ${
              isDark ? 'text-gray-400' : 'text-gray-500'
            }`}>
              Type
            </h2>
            <h2 className={`font-bold flex text-sm items-center gap-2 transition-colors ${
              isDark ? 'text-gray-200' : 'text-gray-900'
            }`}>
              <Clock className={`h-4 w-4 transition-colors ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`} />
              {JSON.parse(interviewDetail?.type)[0]}
            </h2>
          </div>
        )}
      </div>

      {/* Job Description */}
      <div className="mt-5">
        <h2 className={`font-bold transition-colors ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}>
          Job Description
        </h2>
        <p className={`text-sm leading-6 whitespace-pre-wrap mt-2 transition-colors ${
          isDark ? 'text-gray-300' : 'text-gray-700'
        }`}>
          {interviewDetail?.jobDescription}
        </p>
      </div>

      {/* Interview Questions */}
      <div className="mt-5">
        <h2 className={`font-bold transition-colors ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}>
          Interview Questions
        </h2>
        <div className="grid grid-cols-1 mt-3 gap-3">
          {parsedQuestions.length > 0 ? (
            parsedQuestions.map((item, index) => (
              <div 
                key={index} 
                className={`p-3 rounded-lg transition-colors ${
                  isDark 
                    ? 'bg-gray-700 border border-gray-600' 
                    : 'bg-gray-50 border border-gray-200'
                }`}
              >
                <h2 className={`text-sm flex items-start gap-2 transition-colors ${
                  isDark ? 'text-gray-200' : 'text-gray-800'
                }`}>
                  <MessageCircleQuestionIcon className={`h-4 w-4 mt-0.5 flex-shrink-0 transition-colors ${
                    isDark ? 'text-blue-400' : 'text-primary'
                  }`} />
                  <span>
                    <span className="font-medium">{index + 1}.</span> {item?.Interviewquestion || item?.question || 'No question text'}
                  </span>
                </h2>
                {item?.type && (
                  <p className={`text-xs mt-1 ml-6 transition-colors ${
                    isDark ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    Type: {item.type}
                  </p>
                )}
              </div>
            ))
          ) : (
            <div className={`p-4 text-center rounded-lg transition-colors ${
              isDark ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-500'
            }`}>
              No questions available
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default InterviewDetailContainer;