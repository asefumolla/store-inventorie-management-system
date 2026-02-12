import React from 'react';

const Test = () => {
  return (
    <div className="min-h-screen bg-blue-600 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-2xl">
        <h1 className="text-3xl font-bold text-red-600 mb-4">
          Tailwind CSS Test
        </h1>
        <p className="text-green-600 text-lg">
          If this text is green and background is blue, Tailwind is working!
        </p>
      </div>
    </div>
  );
};

export default Test;