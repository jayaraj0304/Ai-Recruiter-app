"use client";
import { Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import InterviewCard from "./interviewcard";
import React, { useState, useEffect } from 'react';
import { useRouter } from "next/navigation";
import { useUser } from "@/app/provider";
import { useTheme } from "@/app/provider";
import { supabase } from "@/services/supabaseClient";

function LatestInterviewsList() {
  const router = useRouter();
  const [InterviewList, setInterviewList] = useState([]);
  const [feedbackCounts, setFeedbackCounts] = useState({});
  const { user } = useUser();
  const { isDark } = useTheme();

  useEffect(() => {
    if (user) {
      GetInterviewList();
    }
    // eslint-disable-next-line
  }, [user]);

  // Fetch interviews
  const GetInterviewList = async () => {
    let { data: Interviews, error } = await supabase
      .from("interviews")
      .select("*")
      .eq("userEmail", user?.email)
      .order('id', { ascending: false })
      .limit(6);

    setInterviewList(Interviews || []);
  };

  // Fetch feedbacks and count per interview_id
  const GetFeedbackCounts = async () => {
    if (InterviewList.length === 0) return;
    
    let { data: Feedbacks, error } = await supabase
      .from("interview-feedback")
      .select("interview_id")
      .in("interview_id", InterviewList.map(i => i.interview_id));

    // Count feedbacks per interview_id
    const counts = {};
    (Feedbacks || []).forEach(fb => {
      counts[fb.interview_id] = (counts[fb.interview_id] || 0) + 1;
    });
    setFeedbackCounts(counts);
  };

  // Refetch feedback counts when interviews change
  useEffect(() => {
    if (InterviewList.length > 0) {
      GetFeedbackCounts();
    }
    // eslint-disable-next-line
  }, [InterviewList]);

  return (
    <div className='my-5'>
      <h2 className={`font-bold text-2xl py-1 transition-colors ${
        isDark ? 'text-white' : 'text-gray-900'
      }`}>
        Previously Created Interviews
      </h2>
      
      {InterviewList.length === 0 ? (
        <div className={`p-8 flex flex-col rounded-lg gap-4 items-center mt-5 text-center transition-colors ${
          isDark 
            ? 'bg-gray-800 border border-gray-700' 
            : 'bg-gray-50 border border-gray-200'
        }`}>
          <Video className={`h-12 w-12 transition-colors ${
            isDark ? 'text-blue-400' : 'text-primary'
          }`}/>
          <h2 className={`text-lg font-medium transition-colors ${
            isDark ? 'text-gray-300' : 'text-gray-700'
          }`}>
            You don't have any interviews created
          </h2>
          <p className={`text-sm max-w-md mx-auto transition-colors ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Create your first AI-powered interview to start screening candidates efficiently.
          </p>
          <Button 
            className="cursor-pointer mt-2"
            onClick={() => router.push("/dashboard/create-interview")}
          >
            + Create New Interview
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mt-5">
          {InterviewList.map((interview, index) => (
            <InterviewCard
              interview={interview}
              feedbackCount={feedbackCounts[interview.interview_id] || 0}
              key={interview.id || index}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default LatestInterviewsList;