import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden" style={{backgroundColor: '#e2e8f0'}}>
      {/* Summer Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 text-6xl opacity-20 animate-pulse">☀️</div>
        <div className="absolute top-20 right-20 text-4xl opacity-30 animate-bounce">🌺</div>
        <div className="absolute bottom-20 left-20 text-5xl opacity-25">🏖️</div>
        <div className="absolute bottom-10 right-10 text-3xl opacity-40">🌊</div>
        <div className="absolute top-1/2 left-1/4 text-2xl opacity-20">🐚</div>
        <div className="absolute top-1/3 right-1/3 text-3xl opacity-30">🦩</div>
      </div>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        {/* Main Title */}
        <div className="mb-8">
          <h1 className="text-7xl md:text-8xl font-bold mb-4 tracking-tight">
            <span className="bg-gradient-to-r from-coral-500 via-sunny-500 to-coral-600 bg-clip-text text-transparent">
              Icebreaker Bingo
            </span>
          </h1>
          <div className="text-4xl mb-6">🌴☀️🏖️</div>
          <p className="text-2xl text-slate-700 font-medium leading-relaxed">
            Summer-themed icebreaker bingo game for your company social!
          </p>
        </div>
        
        {/* Action Buttons */}
        <div className="space-y-4 sm:space-y-0 sm:space-x-6 sm:flex sm:justify-center mb-12">
          <Link
            href="/admin"
            className="group block w-full sm:w-auto bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-600 hover:to-coral-700 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105"
          >
            <span className="flex items-center justify-center space-x-2">
              <span>🏝️</span>
              <span>Admin Dashboard</span>
            </span>
          </Link>
          <Link
            href="/play"
            className="group block w-full sm:w-auto bg-gradient-to-r from-mint-400 to-mint-500 hover:from-mint-500 hover:to-mint-600 text-slate-800 font-bold py-4 px-8 rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105"
          >
            <span className="flex items-center justify-center space-x-2">
              <span>🎮</span>
              <span>Play Bingo</span>
            </span>
          </Link>
        </div>
        
        {/* Features */}
        <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl mb-2">👥</div>
              <div className="font-semibold text-slate-800">120 Players</div>
              <div className="text-sm text-slate-600">Supports large groups</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">📱</div>
              <div className="font-semibold text-slate-800">Offline-First</div>
              <div className="text-sm text-slate-600">Works without internet</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">⚡</div>
              <div className="font-semibold text-slate-800">PWA Enabled</div>
              <div className="text-sm text-slate-600">Install like an app</div>
            </div>
          </div>
        </div>
        
        {/* Summer Vibe Text */}
        <div className="mt-8 text-lg text-slate-600 font-medium">
          <p>🌊 Dive into fun connections • 🌺 Break the ice with style • ☀️ Make memories that last</p>
        </div>
      </div>
    </div>
  );
}
