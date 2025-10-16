'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useUser } from '@/app/provider';
import { useTheme } from '@/app/provider';
"use client";
import React from 'react';
import Image from 'next/image';
import { useUser } from '@/app/provider';
import { supabase } from '@/services/supabaseClient';

function WelcomeContainer() {
  const { user } = useUser();
  const { isDark } = useTheme();
  const [credits, setCredits] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchCredits() {
      if (!user?.email) return;

      try {
        const { data, error } = await supabase
          .from('Users')
          .select('credits')
          .eq('email', user.email)
          .single();

        if (error) throw error;
        setCredits(data?.credits ?? 0);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchCredits();
  }, [user]);

  return (
    <div className={`p-5 rounded-xl flex justify-between items-center w-full transition-colors duration-300 ${
      isDark 
        ? 'bg-gray-800 border border-gray-700' 
        : 'bg-white border border-gray-200'
    }`}>
      <div className='w-full'>
        <h2 className={`text-lg font-bold transition-colors ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}>
          Welcome Back, {user?.name}
        </h2>
        <p className={`transition-colors ${
          isDark ? 'text-gray-400' : 'text-gray-500'
        }`}>
          AI-Driven Interviews, Hassle-Free Hiring
        </p>
        
        {/* Credits Display */}
        {credits !== null && (
          <div className={`mt-3 p-3 rounded-lg transition-colors ${
            isDark ? 'bg-gray-700' : 'bg-blue-50'
          }`}>
            <p className={`text-sm font-medium transition-colors ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Available Credits: 
              <span className={`ml-2 font-bold ${
                isDark ? 'text-blue-400' : 'text-blue-600'
              }`}>
                {loading ? 'Loading...' : error ? 'Error' : credits}
              </span>
            </p>
            {error && (
              <p className={`text-xs mt-1 transition-colors ${
                isDark ? 'text-red-400' : 'text-red-600'
              }`}>
                {error}
              </p>
            )}
          </div>
        )}
      </div>
      
      {user && (
        <div className="flex items-center gap-3">
          {/* Credit indicator if you want it near the profile picture */}
          {credits !== null && !loading && !error && (
            <div className={`hidden sm:flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              isDark 
                ? 'bg-blue-900/30 text-blue-300 border border-blue-800' 
                : 'bg-blue-100 text-blue-700 border border-blue-200'
            }`}>
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              {credits} credits
            </div>
          )}
          
          <Image 
            src={user?.picture} 
            alt="Profile Picture" 
            width={50} 
            height={50} 
            className='rounded-full border-2 transition-colors duration-300'
            style={{
              borderColor: isDark ? '#374151' : '#e5e7eb'
            }}
          />
        </div>
  const { data, error } = await supabase
  .from('Users')
  .select('credits')
    .eq('email', user.email)  // user.email should come from the auth session
  .single();

const credits = data.credits;

  return (
    <div className='bg-white p-5 rounded-xl flex justify-between items-center w-full'>
      <div className='w-full'>
        <h2 className='text-lg font-bold'>
          Welcome Back, {user?.name}
        </h2>
        <h2 className='text-gray-500'>
          AI-Driven Interviews, Hassle-Free Hiring
        </h2>
        {user?.credits !== undefined && (
          <p className='mt-2 text-sm text-blue-600 font-medium'>
            Credits Available: <span className='font-semibold'>{user.credits}</span>
          </p>
        )}
      </div>

      {user?.picture && (
        <Image
          src={user.picture}
          alt="Profile Picture"
          width={40}
          height={40}
          className='rounded-full mt-5'
        />
      )}
    </div>
  );
}

export default WelcomeContainer;
export default WelcomeContainer;
