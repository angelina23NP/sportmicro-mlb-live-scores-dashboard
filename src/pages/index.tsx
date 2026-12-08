import React from 'react';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold mb-4">MLB Live Scores Dashboard</h1>
      <p className="text-lg">Powered by Sportmicro API</p>
    </div>
  );
};

export default Home;