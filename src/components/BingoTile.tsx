'use client';

import { useState } from 'react';
import { Prompt } from '@/types';

interface BingoTileProps {
  prompt: Prompt;
  position: number;
  isCompleted: boolean;
  onComplete: (position: number, prompt: Prompt, answer: string) => void;
}

export function BingoTile({ prompt, position, isCompleted, onComplete }: BingoTileProps) {
  const [showModal, setShowModal] = useState(false);
  const [answer, setAnswer] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getCategoryStyle = (category: string) => {
    switch (category) {
      case 'personal':
        return 'bg-coral-100 border-coral-300 text-coral-800 hover:bg-coral-200';
      case 'random':
        return 'bg-mint-100 border-mint-300 text-mint-800 hover:bg-mint-200';
      case 'company':
        return 'bg-sunny-100 border-sunny-300 text-sunny-800 hover:bg-sunny-200';
      default:
        return 'bg-gray-100 border-gray-300 text-gray-800 hover:bg-gray-200';
    }
  };

  const getCompletedStyle = (category: string) => {
    switch (category) {
      case 'personal':
        return 'bg-coral-500 border-coral-600 text-white';
      case 'random':
        return 'bg-mint-500 border-mint-600 text-white';
      case 'company':
        return 'bg-sunny-500 border-sunny-600 text-white';
      default:
        return 'bg-gray-500 border-gray-600 text-white';
    }
  };

  const handleClick = () => {
    if (isCompleted) return;
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!answer.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await onComplete(position, prompt, answer.trim());
      setShowModal(false);
      setAnswer('');
    } catch (error) {
      console.error('Failed to submit completion:', error);
      // Error handling will be done by parent component
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    setShowModal(false);
    setAnswer('');
  };

  return (
    <>
      {/* Tile */}
      <div
        onClick={handleClick}
        className={`
          aspect-square p-3 rounded-lg border-2 flex items-center justify-center text-center cursor-pointer transition-all duration-200 relative
          ${isCompleted 
            ? getCompletedStyle(prompt.category)
            : getCategoryStyle(prompt.category)
          }
          ${!isCompleted ? 'hover:scale-105 shadow-sm hover:shadow-md' : ''}
        `}
      >
        {/* Completion checkmark */}
        {isCompleted && (
          <div className="absolute top-1 right-1 text-white">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
        )}
        
        <span className={`text-xs font-medium leading-tight ${isCompleted ? 'text-white' : ''}`}>
          {prompt.text}
        </span>
      </div>

      {/* Answer Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Complete This Square
              </h3>
              <div className={`p-3 rounded-lg border-2 ${getCategoryStyle(prompt.category)} mb-4`}>
                <p className="text-sm font-medium text-center">
                  {prompt.text}
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="answer" className="block text-sm font-medium text-gray-700 mb-2">
                  Your Answer / Details
                </label>
                <textarea
                  id="answer"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  required
                  disabled={isSubmitting}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-coral-500 disabled:bg-gray-100 resize-none"
                  placeholder="Share details about this prompt..."
                />
              </div>

              <div className="flex space-x-3">
                <button
                  type="submit"
                  disabled={!answer.trim() || isSubmitting}
                  className="flex-1 bg-coral-500 hover:bg-coral-600 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                  {isSubmitting ? 'Saving...' : 'Complete Square'}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={isSubmitting}
                  className="flex-1 bg-gray-500 hover:bg-gray-600 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}