import React from 'react';
import { Link } from 'react-router-dom';

const Consumer = () => {
  return (

    <>
      <div className="bg-[#B8E2B0]">

        <div className="text-black font-semibold text-center p-6">
          Predict Rice Prices Using Time Series (Imported)
        </div>

        <div className="flex flex-col items-center gap-10 w-full">

          <iframe src="public/Visualizations/Time/imported_special_time_series_plot.html"
            className="w-[95vw] h-[95vh] border rounded-lg shadow" title="Imported Special"></iframe>

        </div>

        <div className="flex flex-col items-center gap-10 w-full">

          <iframe src="public/Visualizations/Time/imported_special_time_series_plot.html"
            className="w-[95vw] h-[95vh] border rounded-lg shadow" title="Imported Special"></iframe>

          <iframe src="public/Visualizations/Time/imported_premium_time_series_plot.html"
            className="w-[95vw] h-[95vh] border rounded-lg shadow" title="Imported Premium"></iframe>

          <iframe src="public/Visualizations/Time/imported_well-milled_time_series_plot.html"
            className="w-[95vw] h-[95vh] border rounded-lg shadow" title="Imported Well-Milled"></iframe>

          <iframe src="public/Visualizations/Time/imported_regular-milled_time_series_plot.html"
            className="w-[95vw] h-[95vh] border rounded-lg shadow" title="Imported Regular-Milled"></iframe>

        </div>

        <div className="text-black font-semibold text-center p-6">
          Predict Rice Prices Using Time Series (Local)
        </div>

        <div className="flex flex-col items-center gap-10 w-full">

          <iframe src="public/Visualizations/Time/local_special_time_series_plot.html"
            className="w-[95vw] h-[95vh] border rounded-lg shadow" title="Local Special"></iframe>

          <iframe src="public/Visualizations/Time/local_premium_time_series_plot.html"
            className="w-[95vw] h-[95vh] border rounded-lg shadow" title="Local Premium"></iframe>

          <iframe src="public/Visualizations/Time/local_well-milled_time_series_plot.html"
            className="w-[95vw] h-[95vh] border rounded-lg shadow" title="Local Well-Milled"></iframe>

          <iframe src="public/Visualizations/Time/local_regular-milled_time_series_plot.html"
            className="w-[95vw] h-[95vh] border rounded-lg shadow" title="Local Regular-Milled"></iframe>

        </div>

        <div className="flex flex-col items-center justify-center py-20 pb-40 bg-gray-100 mt-16 border-t border-gray-200">
          <p className="text-gray-600 mb-6 font-medium">Finished viewing the data?</p>

          <Link to="/">
            <button className="flex items-center gap-3 bg-green-700 text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:bg-green-800 hover:scale-105 transition-all duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 9.75L12 3l9 6.75M4.5 10.5V21h6v-6h3v6h6V10.5" />
              </svg>
              Return to Main Screen
            </button>
          </Link>
        </div>

        <footer className="fixed bottom-0 left-0 w-full bg-gray-900 text-white text-center py-3 text-base font-semibold">
          Rice Price Predictor • Thesis Project • 2026
        </footer>

      </div>
    </>
  );
};

export default Consumer;