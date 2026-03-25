/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Trophy, Activity, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const handleScoreChange = useCallback((newScore: number) => {
    setScore(newScore);
    setHighScore(prev => Math.max(prev, newScore));
  }, []);

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-black flex flex-col items-center justify-center p-4">
      {/* Background Grid */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00ffff_1px,transparent_1px),linear-gradient(to_bottom,#00ffff_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <main className="relative z-10 w-full max-w-4xl flex flex-col items-center gap-8">
        
        <header className="text-center glitch-jitter">
          <h1 className="text-7xl font-black italic tracking-tighter text-white neon-text-cyan flex items-center gap-4">
            NEON SNAKE
          </h1>
          <p className="text-neon-cyan font-mono text-xs tracking-[0.3em] uppercase mt-2">Neural Link Established</p>
        </header>

        <div className="relative border-4 border-neon-cyan p-2 bg-black">
          {/* Score Display */}
          <div className="w-full flex justify-between items-center mb-2 px-4 py-2 border-b-2 border-neon-cyan font-mono text-neon-cyan">
            <div className="text-2xl neon-text-cyan">SCORE: {score.toString().padStart(3, '0')}</div>
            <div className="text-2xl neon-text-pink">BEST: {highScore.toString().padStart(3, '0')}</div>
          </div>

          <SnakeGame onScoreChange={handleScoreChange} />
        </div>
      </main>

      {/* Footer Decoration */}
      <footer className="absolute bottom-8 left-0 right-0 flex justify-center pointer-events-none">
        <div className="flex items-center gap-12 text-[10px] font-mono text-white uppercase tracking-[0.5em] screen-tear">
          <span>Terminal v4.2.0</span>
          <div className="w-2 h-2 bg-neon-cyan animate-pulse" />
          <span>Encrypted Stream</span>
        </div>
      </footer>
    </div>
  );
}
