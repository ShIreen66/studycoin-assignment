import { useEffect, useState } from "react";

function App() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setProgress(75), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-sm p-6 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
        
        {/* User info */}
        <div className="flex items-center gap-4 mb-6">
          <img
            // src="https://i.pravatar.cc/100"
            src="https://i.pravatar.cc/100?img=12"
            alt="User Avatar"
            className="w-14 h-14 rounded-full border-2 border-indigo-500"
          />
          <div>
            <h2 className="text-lg font-semibold text-gray-800">Rahul Sharma</h2>
            <p className="text-sm text-gray-500">Student</p>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-5">
          <p className="text-gray-700 font-medium mb-2">Learning Progress</p>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-indigo-500 h-3 rounded-full transition-all duration-1000 ease-in-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-right text-sm text-gray-600 mt-1">
            {progress}% completed
          </p>
        </div>

        {/* StudyCoins */}
        <div className="flex justify-between items-center mb-6">
          <span className="text-gray-700 font-medium">Earned StudyCoins:</span>
          <span className="text-indigo-600 font-bold text-lg">120 SC</span>
        </div>

        {/* Button */}
        <button className="w-full bg-indigo-500 text-white py-2.5 rounded-xl font-medium text-lg transition-all duration-300 hover:bg-indigo-600">
          Continue Learning
        </button>
      </div>
    </div>
  );
}

export default App;
