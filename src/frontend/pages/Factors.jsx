import React from 'react';
import { Link } from 'react-router-dom';

const Factors = () => {
  return (
    <>
    <div className="bg-[#B8E2B0]">
    <div className="flex items-center space-x-4 bg-[#228B22] w-full h-20 pl-6 pr-6 text-lg shadow-xl top-0">

    <div className="text-white font-semibold mr-6">
      Rice Price Predictors
    </div>

    <div className="flex flex-col">
      <label className="text-white text-sm font-medium mb-1">
        Type of Rice
      </label>
      <select className="bg-[#228B22] text-white border border-white rounded px-2 py-1" id="ToR">
        <option value="i" selected>Imported</option>
        <option value="l">Local</option>
      </select>
    </div>

    <div className="flex flex-col">
      <label className="text-white text-sm font-medium mb-1">
        Variety of Rice
      </label>
      <select className="bg-[#228B22] text-white border border-white rounded px-2 py-1" id="VoR">
        <option value="S" selected>Special</option>
        <option value="P">Premium</option>
        <option value="W">Well-Milled</option>
        <option value="R">Regular-Milled</option>
      </select>
    </div>

    <div className="flex flex-col">
      <label className="text-white text-sm font-medium mb-1">
        Predictor
      </label>
      <select className="bg-[#228B22] text-white border border-white rounded px-2 py-1" id="Predictor">
        <option value="oil" selected>Brent Crude Oil (USD)</option>
        <option value="farm">Farmgate Value (PHP)</option>
        <option value="rate">Inflation Rate</option>
        <option value="exc">USD to PHP exchange rate</option>
      </select>
    </div>

    <div className="ml-auto flex items-center gap-3">

      <button className="bg-white text-green-800 px-4 py-1 rounded shadow hover:bg-gray-300" id="Search">
        Search
      </button>

      <button className="bg-red-500 text-white px-4 py-1 rounded shadow hover:bg-red-600" id="Clear">
        Clear
      </button>
    
    </div>

    <div>
      <Link to="/Business">
        <button className="flex items-center gap-2 bg-white text-green-800 font-semibold px-4 py-1 rounded shadow hover:bg-gray-300">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"
            className="w-5 h-5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 9.75L12 3l9 6.75M4.5 10.5V21h6v-6h3v6h6V10.5" />
          </svg> Home
        </button>
      </Link>
    </div>

  </div>

  <div className="flex flex-col items-center gap-8 w-85vh pt-8">

    <iframe src="Visualizations/default_graph.html" className="w-[95vw] h-[70vh] border rounded-lg shadow"
      title="Default Page" id="Graph">
    </iframe>

  </div>

  <footer className="fixed bottom-0 left-0 w-full bg-gray-900 text-white text-center py-3 text-base font-semibold">
    Rice Price Predictor • Thesis Project • 2026
  </footer>
  </div>
  </>
  );
};

export default Factors;