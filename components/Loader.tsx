
import React from 'react';

const Loader: React.FC = () => (
  <div className="flex justify-center items-center p-8">
    <div className="flex items-center space-x-2">
      <div className="w-4 h-4 rounded-full animate-pulse bg-blue-400"></div>
      <div className="w-4 h-4 rounded-full animate-pulse bg-blue-400" style={{ animationDelay: '0.2s' }}></div>
      <div className="w-4 h-4 rounded-full animate-pulse bg-blue-400" style={{ animationDelay: '0.4s' }}></div>
      <span className="ml-2 text-gray-400">Analyzing your profile...</span>
    </div>
  </div>
);

export default Loader;
