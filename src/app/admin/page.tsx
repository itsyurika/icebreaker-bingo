'use client';

import Link from 'next/link';
import { AdminUploadSimple } from '@/components/AdminUploadSimple';

export default function AdminPage() {
  return (
    <div className="min-h-screen p-6 relative overflow-hidden" style={{backgroundColor: '#e2e8f0'}}>
      {/* Summer Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 right-10 text-4xl opacity-20 animate-pulse">🌞</div>
        <div className="absolute bottom-20 left-10 text-3xl opacity-30">🌺</div>
        <div className="absolute top-1/2 right-1/4 text-2xl opacity-25">🐚</div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-coral-500 to-sunny-500 bg-clip-text text-transparent">
              🏝️ Admin Dashboard
            </h1>
            <Link
              href="/"
              className="bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white px-6 py-3 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
            >
              ← Back to Home
            </Link>
          </div>
          <p className="text-xl text-slate-700 font-medium">
            🌊 Upload prompts and manage your icebreaker bingo game
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upload Section */}
          <div className="lg:col-span-2">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-white/20">
              <h2 className="text-3xl font-bold text-slate-800 mb-6 flex items-center space-x-2">
                <span>📁</span>
                <span>Upload Prompts</span>
              </h2>
              <AdminUploadSimple />
            </div>
          </div>

          {/* Info Sidebar */}
          <div className="space-y-6">
            {/* Game Status */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-white/20">
              <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center space-x-2">
                <span>🎮</span>
                <span>Game Status</span>
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 px-3 bg-coral-50 rounded-lg">
                  <span className="text-slate-700 font-medium">Active Players:</span>
                  <span className="font-bold text-coral-600 text-lg">0</span>
                </div>
                <div className="flex justify-between items-center py-2 px-3 bg-mint-50 rounded-lg">
                  <span className="text-slate-700 font-medium">Total Completions:</span>
                  <span className="font-bold text-mint-600 text-lg">0</span>
                </div>
                <div className="flex justify-between items-center py-2 px-3 bg-sunny-50 rounded-lg">
                  <span className="text-slate-700 font-medium">Game Session:</span>
                  <span className="text-red-500 font-bold">Inactive</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-white/20">
              <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center space-x-2">
                <span>⚡</span>
                <span>Quick Actions</span>
              </h3>
              <div className="space-y-4">
                <button className="w-full bg-gradient-to-r from-mint-400 to-mint-500 hover:from-mint-500 hover:to-mint-600 text-slate-800 font-semibold py-3 px-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                  📋 View Sample Prompts
                </button>
                <button className="w-full bg-gradient-to-r from-sunny-400 to-sunny-500 hover:from-sunny-500 hover:to-sunny-600 text-slate-800 font-semibold py-3 px-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                  📥 Download Template
                </button>
                <button className="w-full bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-600 hover:to-coral-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                  🎯 Test Bingo Card
                </button>
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-white/20">
              <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center space-x-2">
                <span>📋</span>
                <span>Instructions</span>
              </h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3 p-3 bg-gradient-to-r from-coral-50 to-sunny-50 rounded-lg">
                  <span className="text-coral-500 font-bold">1.</span>
                  <span className="text-slate-700">Upload a JSON file with prompts</span>
                </div>
                <div className="flex items-start space-x-3 p-3 bg-gradient-to-r from-mint-50 to-sky-50 rounded-lg">
                  <span className="text-mint-600 font-bold">2.</span>
                  <span className="text-slate-700">Include personal, random, and company categories</span>
                </div>
                <div className="flex items-start space-x-3 p-3 bg-gradient-to-r from-sunny-50 to-coral-50 rounded-lg">
                  <span className="text-sunny-600 font-bold">3.</span>
                  <span className="text-slate-700">Each category needs at least 15 prompts</span>
                </div>
                <div className="flex items-start space-x-3 p-3 bg-gradient-to-r from-sky-50 to-mint-50 rounded-lg">
                  <span className="text-sky-600 font-bold">4.</span>
                  <span className="text-slate-700">Cards are generated randomly for each player</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}