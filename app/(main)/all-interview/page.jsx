"use client";
import { useUser } from "@/app/provider";
import { useTheme } from "@/app/provider";
import { Button } from "@/components/ui/button";
import { supabase } from "@/services/supabaseClient";
import { Video } from "lucide-react";
import React, { useEffect, useState } from "react";
import InterviewCard from "../dashboard/_components/interviewcard";
import { useRouter } from "next/navigation";

function AllInterview() {
  const router = useRouter();
  const { isDark } = useTheme();

  const [InterviewList, setInterviewList] = useState([]);
  const { user } = useUser();

  useEffect(() => {
    user && GetInterviewList();
    // eslint-disable-next-line
  }, [user]);

  const GetInterviewList = async () => {
    let { data: Interviews, error } = await supabase
      .from("interviews")
      .select("*, interview-feedback(*)")
      .eq("userEmail", user?.email)
      .order("id", { ascending: false });

    setInterviewList(Interviews || []);
  };

  return (
    <div className={`my-5 px-2 sm:px-4 md:px-8 transition-colors duration-300 ${
      isDark ? 'bg-gray-900 min-h-screen' : 'bg-white'
    }`}>
      <h2 className={`font-bold text-2xl mb-4 text-center sm:text-left transition-colors ${
        isDark ? 'text-white' : 'text-gray-900'
      }`}>
        All Previously Created Interviews
      </h2>

      {InterviewList?.length === 0 ? (
        <div className={`p-8 flex flex-col items-center gap-4 text-center rounded-xl border-2 border-dashed transition-colors ${
          isDark 
            ? 'bg-gray-800 border-gray-700 text-gray-400' 
            : 'bg-white border-gray-300 text-gray-500'
        }`}>
          <Video className={`h-12 w-12 transition-colors ${
            isDark ? 'text-blue-400' : 'text-primary'
          }`} />
          <div>
            <h2 className={`text-lg font-medium mb-2 transition-colors ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              You don't have any interviews created
            </h2>
            <p className={`text-sm transition-colors ${
              isDark ? 'text-gray-500' : 'text-gray-600'
            }`}>
              Create your first AI-powered interview to start screening candidates
            </p>
          </div>
          <Button
            className="cursor-pointer w-full sm:w-auto mt-2 transition-colors"
            onClick={() => router.push("/dashboard/create-interview")}
          >
            + Create New Interview
          </Button>
        </div>
      ) : (
        InterviewList && (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {InterviewList.map((interview, index) => (
              <InterviewCard
                interview={interview}
                feedbackCount={Array.isArray(interview["interview-feedback"]) ? interview["interview-feedback"].length : 0}
                key={interview.id || index}
              />
            ))}
          </div>
        )
      )}
    </div>
  );
}

export default AllInterview;