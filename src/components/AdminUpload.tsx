'use client';

import { useState, useRef } from 'react';
import { PromptsFile, Prompt } from '@/types';
import { generateBingoCard, validatePromptsForCardGeneration } from '@/lib/cardGenerator';

interface UploadState {
  status: 'idle' | 'uploading' | 'success' | 'error';
  message: string;
}

export function AdminUpload() {
  const [uploadState, setUploadState] = useState<UploadState>({
    status: 'idle',
    message: ''
  });
  const [previewData, setPreviewData] = useState<PromptsFile | null>(null);
  const [sampleCard, setSampleCard] = useState<Prompt[] | null>(null);
  const [showCardPreview, setShowCardPreview] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validatePromptsFile = (data: any): { valid: boolean; errors: string[] } => {
    const errors: string[] = [];
    
    // Check if it's an object
    if (!data || typeof data !== 'object') {
      errors.push('File must contain a valid JSON object');
      return { valid: false, errors };
    }

    // Check required categories
    const requiredCategories = ['personal', 'random', 'company'];
    for (const category of requiredCategories) {
      if (!data[category]) {
        errors.push(`Missing "${category}" category`);
      } else if (!Array.isArray(data[category])) {
        errors.push(`"${category}" must be an array`);
      } else if (data[category].length < 15) {
        errors.push(`"${category}" must have at least 15 prompts (has ${data[category].length})`);
      } else {
        // Check if all items are strings
        const nonStrings = data[category].filter((item: any) => typeof item !== 'string');
        if (nonStrings.length > 0) {
          errors.push(`All prompts in "${category}" must be strings`);
        }
      }
    }

    return { valid: errors.length === 0, errors };
  };

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Reset state
    setUploadState({ status: 'uploading', message: 'Processing file...' });
    setPreviewData(null);

    try {
      // Read file
      const fileContent = await file.text();
      
      // Parse JSON
      let jsonData;
      try {
        jsonData = JSON.parse(fileContent);
      } catch {
        setUploadState({ 
          status: 'error', 
          message: 'Invalid JSON file. Please check your file format.' 
        });
        return;
      }

      // Validate structure
      const { valid, errors } = validatePromptsFile(jsonData);
      
      if (!valid) {
        setUploadState({ 
          status: 'error', 
          message: `Validation failed: ${errors.join(', ')}` 
        });
        return;
      }

      // Set preview data
      setPreviewData(jsonData as PromptsFile);
      setUploadState({ 
        status: 'success', 
        message: 'File validated successfully! Review and save below.' 
      });

    } catch (error) {
      setUploadState({ 
        status: 'error', 
        message: 'Failed to process file. Please try again.' 
      });
    }
  };

  const handleSave = async () => {
    if (!previewData) return;

    setUploadState({ status: 'uploading', message: 'Saving prompts...' });

    try {
      const response = await fetch('/api/prompts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(previewData)
      });

      if (!response.ok) {
        throw new Error('Failed to save prompts');
      }

      setUploadState({ 
        status: 'success', 
        message: 'Prompts saved successfully! Game is ready to play.' 
      });
      
      // Reset form
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      setPreviewData(null);

    } catch (error) {
      setUploadState({ 
        status: 'error', 
        message: 'Failed to save prompts. Please try again.' 
      });
    }
  };

  const handleReset = () => {
    setUploadState({ status: 'idle', message: '' });
    setPreviewData(null);
    setSampleCard(null);
    setShowCardPreview(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const generateSampleCard = () => {
    if (!previewData) return;
    
    try {
      const card = generateBingoCard(previewData);
      setSampleCard(card);
      setShowCardPreview(true);
    } catch (error) {
      setUploadState({ 
        status: 'error', 
        message: 'Failed to generate sample card. Please check your prompts.' 
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* File Upload Section */}
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-coral-400 transition-colors">
        <div className="space-y-4">
          <div className="text-4xl">📄</div>
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Upload Prompts File
            </h3>
            <p className="text-gray-500 text-sm mb-4">
              Select a JSON file containing your bingo prompts
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleFileSelect}
              className="hidden"
              id="prompts-upload"
            />
            <label
              htmlFor="prompts-upload"
              className="inline-block bg-coral-500 hover:bg-coral-600 text-white px-6 py-2 rounded-lg cursor-pointer transition-colors"
            >
              Choose File
            </label>
          </div>
        </div>
      </div>

      {/* Status Message */}
      {uploadState.message && (
        <div className={`p-4 rounded-lg ${
          uploadState.status === 'error' ? 'bg-red-100 text-red-700' :
          uploadState.status === 'success' ? 'bg-green-100 text-green-700' :
          'bg-blue-100 text-blue-700'
        }`}>
          <div className="flex items-center space-x-2">
            <span>
              {uploadState.status === 'error' ? '❌' :
               uploadState.status === 'success' ? '✅' : '⏳'}
            </span>
            <span>{uploadState.message}</span>
          </div>
        </div>
      )}

      {/* Preview Section */}
      {previewData && (
        <div className="bg-gray-50 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Preview Prompts</h3>
            <div className="space-x-2">
              <button
                onClick={handleSave}
                disabled={uploadState.status === 'uploading'}
                className="bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg transition-colors"
              >
                {uploadState.status === 'uploading' ? 'Saving...' : 'Save Prompts'}
              </button>
              <button
                onClick={generateSampleCard}
                className="bg-coral-500 hover:bg-coral-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Preview Card
              </button>
              <button
                onClick={handleReset}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.entries(previewData).map(([category, prompts]) => (
              <div key={category} className="bg-white rounded-lg p-4">
                <h4 className="font-semibold text-gray-700 mb-2 capitalize">
                  {category} ({prompts.length})
                </h4>
                <ul className="text-sm text-gray-600 space-y-1 max-h-40 overflow-y-auto">
                  {prompts.slice(0, 10).map((prompt: string, index: number) => (
                    <li key={index} className="truncate">• {prompt}</li>
                  ))}
                  {prompts.length > 10 && (
                    <li className="text-gray-400 italic">
                      ... and {prompts.length - 10} more
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sample Bingo Card Preview */}
      {showCardPreview && sampleCard && (
        <div className="bg-white rounded-lg p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Sample Bingo Card</h3>
            <button
              onClick={() => setShowCardPreview(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          
          <div className="grid grid-cols-5 gap-2 max-w-2xl mx-auto">
            {sampleCard.map((prompt, index) => (
              <div
                key={index}
                className={`
                  aspect-square p-2 rounded-lg border-2 flex items-center justify-center text-center text-xs font-medium
                  ${prompt.category === 'personal' ? 'bg-coral-100 border-coral-300 text-coral-800' :
                    prompt.category === 'random' ? 'bg-mint-100 border-mint-300 text-mint-800' :
                    'bg-sunny-100 border-sunny-300 text-sunny-800'}
                `}
              >
                <span className="leading-tight">{prompt.text}</span>
              </div>
            ))}
          </div>
          
          <div className="mt-4 flex justify-center space-x-4 text-sm">
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-coral-200 rounded"></div>
              <span>Personal</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-mint-200 rounded"></div>
              <span>Random</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-sunny-200 rounded"></div>
              <span>Company</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}