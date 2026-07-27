import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Business = () => {

  return (
    <>

      <div className="flex flex-col items-center justify-center min-h-screen bg-[#228B22] gap-6 text-3xl pb-16">
        <div className="text-white font-semibold justify-center text-center p-6">
          <p>Welcome to the Home Screen of the Business account! </p>
          <p>What would you like to do today? </p>
        </div>

        <Link to="/TimeSeries">
          <button className="bg-white text-green-800 text-xl px-6 py-2 rounded shadow hover:bg-[#B8E2B0] hover:text-black transition">
            Predict Price Using Time Series
          </button>
        </Link>

        <Link to="/Factors">
          <button className="bg-white text-green-800 text-xl px-6 py-2 rounded shadow hover:bg-[#B8E2B0] hover:text-black transition">
            See Other Rice Price Predictors
          </button>
        </Link>

        <Link to="/Optimized">
          <button className="bg-white text-green-800 text-xl px-6 py-2 rounded shadow hover:bg-[#B8E2B0] hover:text-black transition">
            Optimized Rice Price Prediction Model
          </button>
        </Link>

        <Link to="/">
          <button className="flex items-center gap-3 bg-white text-green-800 text-xl px-6 py-2 rounded shadow hover:bg-[#B8E2B0] hover:text-black transition">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
            </svg>
            Go back to Main Screen
          </button>
        </Link>

      <footer className="fixed bottom-0 left-0 w-full bg-gray-900 text-white text-center py-3 text-base font-semibold">
        Rice Price Predictor • Thesis Project • 2026
      </footer>
      </div>
    </>

  );
}

export default Business;