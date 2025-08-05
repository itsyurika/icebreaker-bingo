'use client';

import { useState, useEffect } from 'react';
import { BingoTile } from './BingoTile';
import { Prompt } from '@/types';

interface Player {
  id: number;
  email: string;
  name?: string;
  cardLayout: Prompt[];
}

interface Completion {
  tilePosition: number;
  promptText: string;
  answerText: string;
  completedAt: string;
}

interface BingoCardProps {
  player: Player;
}

export function BingoCard({ player }: BingoCardProps) {
  const [completions, setCompletions] = useState<Completion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load existing completions
  useEffect(() => {
    loadCompletions();
  }, [player.id]);

  const loadCompletions = async () => {
    try {
      const response = await fetch(`/api/completions?playerId=${player.id}`);
      if (response.ok) {
        const data = await response.json();
        setCompletions(data.completions || []);
      }
    } catch (error) {
      console.error('Failed to load completions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTileComplete = async (position: number, prompt: Prompt, answer: string) => {
    try {
      const response = await fetch('/api/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          playerId: player.id,
          tilePosition: position,
          promptText: prompt.text,
          answerText: answer
        })
      });

      if (!response.ok) {
        throw new Error('Failed to save completion');
      }

      const newCompletion = await response.json();
      setCompletions(prev => [...prev, newCompletion]);
      setError('');

    } catch (error) {
      setError('Failed to save your answer. Please try again.');
      throw error; // Re-throw to handle in tile component
    }
  };

  const isCompleted = (position: number) => {
    return completions.some(completion => completion.tilePosition === position);
  };

  const getCompletionCount = () => {
    return completions.length;
  };

  const getBingoLines = () => {
    const completed = completions.map(c => c.tilePosition);
    const lines = [];
    
    // Check rows
    for (let row = 0; row < 5; row++) {
      const rowPositions = Array.from({ length: 5 }, (_, col) => row * 5 + col);
      if (rowPositions.every(pos => completed.includes(pos))) {
        lines.push(`Row ${row + 1}`);
      }
    }
    
    // Check columns
    for (let col = 0; col < 5; col++) {
      const colPositions = Array.from({ length: 5 }, (_, row) => row * 5 + col);
      if (colPositions.every(pos => completed.includes(pos))) {
        lines.push(`Column ${col + 1}`);
      }
    }
    
    // Check diagonals
    const diagonal1 = [0, 6, 12, 18, 24];
    const diagonal2 = [4, 8, 12, 16, 20];
    
    if (diagonal1.every(pos => completed.includes(pos))) {
      lines.push('Diagonal \\');
    }
    if (diagonal2.every(pos => completed.includes(pos))) {
      lines.push('Diagonal /');
    }
    
    return lines;
  };

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-coral-500"></div>
        <p className="mt-2 text-gray-600">Loading your bingo card...</p>
      </div>
    );
  }

  const bingoLines = getBingoLines();
  const completionCount = getCompletionCount();

  return (
    <div className="space-y-6">
      {/* Progress Header */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Progress: {completionCount}/25 Complete
            </h2>
            {bingoLines.length > 0 && (
              <div className="mt-2">
                <span className="text-green-600 font-semibold">🎉 BINGO! </span>
                <span className="text-gray-600">
                  Completed lines: {bingoLines.join(', ')}
                </span>
              </div>
            )}
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-coral-500">
              {Math.round((completionCount / 25) * 100)}%
            </div>
            <div className="text-sm text-gray-500">Complete</div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-coral-500 to-sunny-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${(completionCount / 25) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Bingo Card Grid */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="grid grid-cols-5 gap-3 max-w-2xl mx-auto">
          {player.cardLayout.map((prompt, index) => (
            <BingoTile
              key={index}
              prompt={prompt}
              position={index}
              isCompleted={isCompleted(index)}
              onComplete={handleTileComplete}
            />
          ))}
        </div>
        
        {/* Legend */}
        <div className="mt-6 flex justify-center space-x-6 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-coral-200 rounded border-2 border-coral-300"></div>
            <span>Personal</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-mint-200 rounded border-2 border-mint-300"></div>
            <span>Random</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-sunny-200 rounded border-2 border-sunny-300"></div>
            <span>Company</span>
          </div>
        </div>
      </div>

      {/* Completions List */}
      {completions.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Your Completed Squares ({completions.length})
          </h3>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {completions.map((completion, index) => (
              <div key={index} className="border-l-4 border-coral-400 pl-4 py-2">
                <p className="font-medium text-gray-800">{completion.promptText}</p>
                <p className="text-gray-600 text-sm mt-1">{completion.answerText}</p>
                <p className="text-gray-400 text-xs mt-1">
                  {new Date(completion.completedAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tips */}
      <div className="bg-gradient-to-r from-coral-100 to-sunny-100 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">🏆 Tips for Playing</h3>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>• Click on any square to mark it as complete</li>
          <li>• Share details about how you match each prompt</li>
          <li>• Try to get a full row, column, or diagonal for BINGO!</li>
          <li>• Your progress is saved automatically</li>
        </ul>
      </div>
    </div>
  );
}