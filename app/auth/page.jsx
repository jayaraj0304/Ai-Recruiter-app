"use client"
import React from 'react';
import Image from 'next/image';
import { supabase } from '@/services/supabaseClient';
import {Button} from '@/components/ui/button';
import Link from "next/link";



function Login() {
  /**
   * Used to Sign with Google
   */
  const signInWithGoogle = async() => {
    const {error}=await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/dashboard`
      }
    })
    if (error) {
      console.error('Error:', error.message);
    }
  }
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white">
       <Link
        href="/"
       className="absolute top-6 left-6 z-40 flex items-center justify-center px-5 py-1.5 
           bg-gradient-to-r from-blue-500 via-blue-700 to-blue-900 
           hover:from-blue-600 hover:via-blue-700 hover:to-indigo-700
           text-white font-medium rounded-md shadow-lg shadow-blue-500/30 
           hover:shadow-blue-600/50 border border-white/10
           transition-all duration-300 transform hover:scale-105"

      >
        ← Back
      </Link>
      <div className="flex flex-col items-center border rounded-2xl p-8  shadow-lg ">
        
        {/* Logo */}
        <div className=" flex items-center">
            <Image
                src="/logo.png"
                alt="logo"
                width={400}
                height={100}
                className="w-[180px] "
            />
        </div>
        <div className="flex  items-center flex-col">
          <Image
            src="/login.png"
            alt="login"
            width={600}
            height={400}
            className="w-[400px] h-[250px] rounded-2xl"
          />
        </div>

        {/* Text Content */}
        <h2 className="text-2xl font-bold text-center mt-5">Welcome to AiCruiter</h2>
        <p className="text-gray-500 text-center">Sign In With Google Authentication</p>

        {/* Button */}
        <button className="mt-7 w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg" 
        onClick={signInWithGoogle}>
          Login with Google
        </button>
      </div>
    </div>
  );
}

export default Login;
