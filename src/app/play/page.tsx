'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { BingoCard } from '@/components/BingoCard';
import { Prompt } from '@/types';

interface Player {
  id: number;
  email: string;
  name?: string;
  cardLayout: Prompt[];
}

export default function PlayPage() {
  const [player, setPlayer] = useState<Player | null>(null);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/players', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), name: name.trim() || undefined })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to create player session');
      }

      const playerData = await response.json();
      setPlayer(playerData);
      
      // Store player data in localStorage for persistence
      localStorage.setItem('bingoPlayer', JSON.stringify(playerData));
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  // Check for existing player session on load
  useEffect(() => {
    const storedPlayer = localStorage.getItem('bingoPlayer');
    if (storedPlayer) {
      try {
        const playerData = JSON.parse(storedPlayer);
        setPlayer(playerData);
      } catch {
        localStorage.removeItem('bingoPlayer');
      }
    }
  }, []);

  const handleLogout = () => {
    setPlayer(null);
    localStorage.removeItem('bingoPlayer');
    setEmail('');
    setName('');
  };

  // If player is logged in, show the bingo card
  if (player) {
    return (
      <div className="min-h-screen p-4" style={{backgroundColor: '#e2e8f0'}}>
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-coral-600">🌺 Your Bingo Card</h1>
                <p className="text-slate-700">
                  Welcome, {player.name || player.email}! Click tiles to mark them as complete.
                </p>
              </div>
              <div className="flex space-x-2">
                <Link
                  href="/"
                  className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors text-sm"
                >
                  ← Home
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-coral-500 hover:bg-coral-600 text-white px-4 py-2 rounded-lg transition-colors text-sm"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>

          {/* Bingo Card */}
          <BingoCard player={player} />
        </div>
      </div>
    );
  }

  // Show login form
  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Summer Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 text-5xl opacity-20 animate-bounce">🌺</div>
        <div className="absolute top-20 right-20 text-4xl opacity-30 animate-pulse">☀️</div>
        <div className="absolute bottom-20 left-20 text-3xl opacity-25">🐚</div>
        <div className="absolute bottom-10 right-10 text-4xl opacity-40">🌊</div>
      </div>

      <div className="max-w-md w-full relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <Link
            href="/"
            className="inline-block bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 mb-6"
          >
            ← Back to Home
          </Link>
          <h1 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-coral-500 via-sunny-500 to-mint-500 bg-clip-text text-transparent">
              Join the Game!
            </span>
          </h1>
          <div className="text-4xl mb-4">🏖️☀️🌴</div>
          <p className="text-xl text-slate-700 font-medium">
            Enter your details to get your personalized bingo card
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-white/20">
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-coral-500 disabled:bg-gray-100"
                placeholder="your.email@company.com"
              />
            </div>

            {/* Name Input */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                Display Name (Optional)
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={loading}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-coral-500 disabled:bg-gray-100"
                placeholder="Your Name"
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-4 bg-red-100 border border-red-300 text-red-700 rounded-lg">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || !email.trim()}
              className="w-full bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-600 hover:to-coral-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none"
            >
              {loading ? '🌊 Getting Your Card...' : '🎮 Get My Bingo Card'}
            </button>
          </form>

          {/* Info */}
          <div className="mt-8 space-y-3">
            <div className="flex items-center justify-center space-x-2 text-mint-600 font-medium">
              <span>🎯</span>
              <span>No registration required</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-sunny-600 font-medium">
              <span>🌴</span>
              <span>Your progress is saved automatically</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-coral-500 font-medium">
              <span>☀️</span>
              <span>Works offline too!</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}