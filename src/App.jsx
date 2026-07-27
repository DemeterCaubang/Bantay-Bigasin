import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';

function App() {
  const [showPopup, setShowPopup] = useState(true);
  const [greeting, setGreeting] = useState("Loading greeting...");
  
  // FIXED: State variable now correctly sits at the top level of the component!
  const [prediction, setPrediction] = useState(null);

  useEffect(() => {
    const hours = new Date().getHours();
    if (hours < 12) setGreeting("Good Morning! Welcome to our platform.");
    else if (hours < 18) setGreeting("Good Afternoon! Welcome to our platform.");
    else setGreeting("Good Evening! Welcome to our platform.");
  }, []);

  // FIXED: Function sits cleanly inside App now
  async function handlePredictClick() {
    try {
      const response = await fetch('http://127.0.0.1:5000/api/data', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ rice_type: 'Premium' }) 
      });

      const result = await response.json();
      setPrediction(result.prediction);
      
      // Temporary alert so you can immediately see it working!
      alert(`The prediction came back! Price: ₱${result.prediction}`);

    } catch (error) {
      console.error("Oh no, the walkie-talkie broke!", error);
    }
  }

  return (
    <>
    <div className="min-h-screen bg-[#228B22] relative pb-16">
      {showPopup && (
        <div id="welcomePopup" className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white rounded-xl shadow-xl p-8 text-center max-w-md w-[90%]">
            <h2 className="text-2xl font-bold text-green-700 mb-4">Welcome</h2>
            <p id="greetingMessage" className="text-lg text-gray-700 mb-6">{greeting}</p>
            <button 
              onClick={() => setShowPopup(false)} 
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
            >
              Continue
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-col items-center justify-center min-h-[80vh] gap-6 text-3xl">
        <div className="text-white font-semibold justify-center text-center p-6">
          Welcome to my page! What is your role?
        </div>

        <Link to="/Consumer">
          <button className="bg-white text-green-800 text-xl px-6 py-2 rounded shadow hover:bg-[#B8E2B0] hover:text-black transition">
            Consumer
          </button>
        </Link>

        <Link to="/Business">
          <button className="bg-white text-green-800 text-xl px-6 py-2 rounded shadow hover:bg-[#B8E2B0] hover:text-black transition">
            Business
          </button>
        </Link>

        {/* FIXED: Single button tag setup */}
        <button 
          className="bg-white text-green-800 text-xl px-6 py-2 rounded shadow hover:bg-[#B8E2B0] hover:text-black transition" 
          onClick={handlePredictClick}>
            Magic Button
        </button>

        {/* Optional UI display for your data */}
        {prediction && (
          <div className="text-white text-xl mt-4">
            Latest Prediction: ₱{prediction}
          </div>
        )}
      </div>

      <footer className="fixed bottom-0 left-0 w-full bg-gray-900 text-white text-center py-3 text-base font-semibold">
        Rice Price Predictor • Thesis Project • 2026
      </footer>
    </div>
    </>
  );
}

export default App;