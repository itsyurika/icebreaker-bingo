'use client';

import { useState, useRef } from 'react';

export function AdminUploadSimple() {
  const [message, setMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setMessage('Processing file...');

    try {
      const fileContent = await file.text();
      const jsonData = JSON.parse(fileContent);
      
      const response = await fetch('/api/prompts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(jsonData)
      });

      if (!response.ok) {
        throw new Error('Failed to upload prompts');
      }

      const result = await response.json();
      setMessage(`Success! ${result.message}`);
      
    } catch (error) {
      setMessage(`Error: ${error instanceof Error ? error.message : 'Failed to process file'}`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-2 border-dashed border-coral-300 rounded-2xl p-12 text-center bg-gradient-to-br from-coral-50 to-sunny-50 hover:from-coral-100 hover:to-sunny-100 transition-all duration-300">
        <div className="space-y-4">
          <div className="text-6xl">📄</div>
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Upload Your Prompts File
            </h3>
            <p className="text-gray-600 mb-6">
              Select a JSON file containing your summer bingo prompts
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleFileSelect}
              className="hidden"
              id="simple-upload"
            />
            <label
              htmlFor="simple-upload"
              className="inline-block bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-600 hover:to-coral-700 text-white font-bold px-8 py-4 rounded-2xl cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              🏖️ Choose JSON File
            </label>
          </div>
        </div>
      </div>
      
      {message && (
        <div className={`p-6 rounded-2xl shadow-lg ${
          message.includes('Error') || message.includes('Failed')
            ? 'bg-gradient-to-r from-red-100 to-coral-100 text-red-800 border border-red-200'
            : message.includes('Success')
            ? 'bg-gradient-to-r from-green-100 to-mint-100 text-green-800 border border-green-200'
            : 'bg-gradient-to-r from-sky-100 to-mint-100 text-sky-800 border border-sky-200'
        }`}>
          <div className="flex items-center space-x-3">
            <span className="text-2xl">
              {message.includes('Error') || message.includes('Failed') ? '❌' :
               message.includes('Success') ? '✅' : '⏳'}
            </span>
            <span className="font-semibold">{message}</span>
          </div>
        </div>
      )}
    </div>
  );
}