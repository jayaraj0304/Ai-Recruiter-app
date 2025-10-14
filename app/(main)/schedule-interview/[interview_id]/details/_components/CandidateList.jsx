'use client';
import React from "react";
import moment from "moment";
import CandidateListFeedbackDialog from "./CandidateFeedbackDialog";
import exportToCSV from '@/lib/exportToCSV';
import { useTheme } from "@/app/provider";

function CandidateList({ candidateList }) {
  const { isDark } = useTheme();

  // Function to calculate average rating (e.g., 6/10)
  const calculateRating = (candidate) => {
    const rating = candidate?.feedback?.feedback?.rating;
    if (!rating) return "N/A";

    const values = Object.values(rating);
    if (!values.length) return "N/A";

    const average = Math.round(values.reduce((a, b) => a + b, 0) / values.length);
    return `${average}/10`;
  };

  return (
    <div>
      <h2 className={`font-bold text-lg transition-colors ${
        isDark ? 'text-white' : 'text-gray-900'
      }`}>
        Candidates ({candidateList?.length || 0})
      </h2>
      
      {candidateList?.length > 0 && (
        <button
          onClick={() => exportToCSV(candidateList)}
          className={`mt-4 px-4 py-2 rounded-lg transition-colors ${
            isDark 
              ? 'bg-blue-600 hover:bg-blue-700 text-white' 
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          Download CSV
        </button>
      )}
      
      {candidateList?.length > 0 ? (
        candidateList.map((candidate, index) => (
          <div
            key={index}
            className={`p-5 flex gap-3 items-center justify-between border rounded-lg shadow-sm mt-5 transition-colors ${
              isDark 
                ? 'bg-gray-800 border-gray-700 hover:bg-gray-750' 
                : 'bg-white border-gray-200 hover:bg-gray-50'
            }`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center overflow-hidden transition-colors ${
              isDark ? 'bg-gray-700' : 'bg-gray-200'
            }`}>
              <span className={`text-lg font-bold w-full h-full flex items-center justify-center rounded-full transition-colors ${
                isDark ? 'bg-blue-600 text-white' : 'bg-primary text-white'
              }`}>
                {candidate?.userName?.[0]?.toUpperCase() || "?"}
              </span>
            </div>
            
            <div className="flex-1">
              <h2 className={`font-bold transition-colors ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                {candidate?.userName || 'Unnamed Candidate'}
              </h2>
              <h2 className={`text-sm transition-colors ${
                isDark ? 'text-gray-400' : 'text-gray-500'
              }`}>
                Completed on: {moment(candidate?.created_at).format("MMM DD, yyyy")}
              </h2>
            </div>
            
            <h2 className={`font-medium transition-colors ${
              candidate?.feedback?.feedback?.rating 
                ? isDark ? 'text-green-400' : 'text-green-600'
                : isDark ? 'text-gray-500' : 'text-gray-500'
            }`}>
              {calculateRating(candidate)}
            </h2>
            
            <CandidateListFeedbackDialog candidate={candidate} />
          </div>
        ))
      ) : (
        <div className={`p-8 text-center rounded-lg border-2 border-dashed mt-5 transition-colors ${
          isDark 
            ? 'bg-gray-800 border-gray-700' 
            : 'bg-gray-50 border-gray-300'
        }`}>
          <h2 className={`font-medium transition-colors ${
            isDark ? 'text-gray-300' : 'text-gray-700'
          }`}>
            No candidates found
          </h2>
          <p className={`text-sm mt-2 transition-colors ${
            isDark ? 'text-gray-500' : 'text-gray-600'
          }`}>
            Candidates who complete interviews will appear here.
          </p>
        </div>
      )}
    </div>
  );
}

export default CandidateList;