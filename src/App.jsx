
import { useState } from 'react';

// You can use any lucide-react icon here to test the package is installed
import { CheckCircle } from "lucide-react"; 

function App() {
  const [isStyled, setIsStyled] = useState(false);

  // This function is just to show a change happened
  const toggleStyle = () => setIsStyled(!isStyled);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <div 
        // THESE are the Tailwind classes we are testing:
        className={`
          w-full max-w-md p-8 rounded-xl shadow-2xl transition-all duration-300 
          ${isStyled ? 'bg-indigo-700' : 'bg-blue-500'} 
          text-white text-center border-b-8 border-indigo-900 
          transform hover:scale-[1.02]
        `}
      >
        <CheckCircle className="w-12 h-12 mx-auto mb-4 text-white" />
        
        <h1 className="text-3xl font-bold mb-2">
          Tailwind Test Successful!
        </h1>
        
        <p className="mb-6 text-indigo-100">
          If this box is blue and rounded, your styles are running.
        </p>

        <button 
          onClick={toggleStyle}
          className="bg-white text-blue-500 font-semibold py-2 px-4 rounded-lg shadow-md hover:shadow-lg transition duration-150"
        >
          Click to Change Color
        </button>
      </div>
    </div>
  );
}

export default App;