'use client';

import { useState } from 'react';

const flirtLines = [
  "Inflasi terus naik, tapi cintaku ke kamu gak pernah turun 📈",
  "Aku mau investasi jangka panjang... investasi cinta sama kamu selamanya 💰",
  "Kamu kayak saham blue chip, nilaimu selalu tinggi di hatiku 📊",
  "Ekonomi lagi resesi, tapi hatiku selalu surplus kalo sama kamu 💹",
  "Supply cewek cantik terbatas, tapi demand aku cuma ke kamu 🎯",
  "Aku rela tuker semua aset aku demi satu senyuman kamu 💸",
  "Kalo cinta kita mata uang, kita udah jadi reserve currency dunia 💵",
  "Bunga bank naik turun, tapi bunga cinta aku ke kamu tetap compound terus 🏦",
  "Kamu kayak emas, makin lama makin berharga di mataku ✨",
  "GDP Indonesia naik, tapi gak ada yang ngalahin Gross Domestic Product of Love kita 📈",
  "Aku gak butuh diversifikasi portofolio, cukup kamu aja udah untung besar 💼",
  "Kalo kamu CEO, aku mau jadi shareholder mayoritas di hatimu 👔",
  "Biaya hidup naik, tapi cintaku ke kamu gratis selamanya 🆓",
  "Kamu kayak passive income, bikin hidupku bahagia tanpa henti 💰",
  "Return on Investment terbaik adalah investasi waktu sama kamu ⏰",
  "Opportunity cost gak jadian sama kamu itu terlalu tinggi 📊",
  "Aku mau merger sama kamu, jadi satu perusahaan cinta selamanya 🤝",
  "Kamu pasti capek ya? Soalnya dari tadi lari-lari terus di pikiranku 🏃‍♀️",
  "Aku bukan fotografer, tapi aku bisa bayangin kita berdua bareng selamanya 📸",
  "Kamu pasti pencuri ya? Soalnya kamu udah mencuri hatiku 💘",
  "Kalo kamu buah, kamu pasti buah hatiku 🍓",
  "Kamu tau gak bedanya kamu sama matahari? Kamu bikin hariku cerah terus ☀️",
  "Aku bukan dokter, tapi aku tau obat buat hatiku yang sakit: KAMU 💊",
  "Kamu bukan kopi, tapi kamu bikin aku melek terus mikirin kamu ☕"
];

const questions = [
  "Mau jadi Valentine aku?",
  "Serius nih, mau gak jadi Valentine aku?",
  "Yakin gak mau? Ini kesempatan terakhir loh...",
  "Masih mikir? Aku serius nih...",
  "Oke deh, satu kali lagi... Mau jadi Valentine aku?",
  "Udah 5x nolak nih... Mau gak sih?",
  "Kamu yakin banget gak mau?",
  "Aku gak nyerah! Mau jadi Valentine aku?",
  "Terakhir kali aku tanya... Mau?",
  "Ini beneran terakhir... Mau jadi Valentine aku?"
];

type GameState = 'flirt' | 'question' | 'rejected' | 'accepted';

export default function Home() {
  const [gameState, setGameState] = useState<GameState>('flirt');
  const [currentFlirt, setCurrentFlirt] = useState(flirtLines[0]);
  const [hearts, setHearts] = useState<number[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [noClickCount, setNoClickCount] = useState(0);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });

  const generateRandomFlirt = () => {
    setIsAnimating(true);
    const randomIndex = Math.floor(Math.random() * flirtLines.length);
    setCurrentFlirt(flirtLines[randomIndex]);
    
    // Generate floating hearts
    const newHearts = Array.from({ length: 10 }, (_, i) => Date.now() + i);
    setHearts(newHearts);
    
    setTimeout(() => {
      setIsAnimating(false);
      setHearts([]);
    }, 2000);
  };

  const handleNoClick = () => {
    if (noClickCount < 10) {
      setNoClickCount(prev => prev + 1);
      
      // Only move button after 5 clicks, and move to corners
      if (noClickCount >= 4) { // This means on the 5th click (noClickCount will be 4 after prev + 1)
        const corners = [
          { x: -300, y: -200 },  // top left
          { x: 300, y: -200 },   // top right
          { x: -300, y: 200 },   // bottom left
          { x: 300, y: 200 },    // bottom right
          { x: 0, y: -250 },     // top center
          { x: 0, y: 250 },      // bottom center
        ];
        const randomCorner = corners[Math.floor(Math.random() * corners.length)];
        setNoButtonPosition(randomCorner);
      }
    }
    
    if (noClickCount === 9) {
      setTimeout(() => setGameState('rejected'), 500);
    }
  };

  const handleYesClick = () => {
    setGameState('accepted');
    // Generate celebration hearts
    const celebrationHearts = Array.from({ length: 30 }, (_, i) => Date.now() + i);
    setHearts(celebrationHearts);
  };

  const resetGame = () => {
    setGameState('flirt');
    setNoClickCount(0);
    setNoButtonPosition({ x: 0, y: 0 });
    setHearts([]);
  };

  // Calculate button sizes
  const noButtonScale = Math.max(0.3, 1 - noClickCount * 0.07);
  const yesButtonScale = 1 + noClickCount * 0.15;

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-pink-100 via-red-50 to-pink-200">
      {/* Floating hearts animation */}
      {hearts.map((id, index) => (
        <div
          key={id}
          className="absolute animate-float-up text-4xl pointer-events-none"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${index * 0.1}s`,
            opacity: 0
          }}
        >
          ❤️
        </div>
      ))}

      <main className="relative z-10 flex w-full max-w-2xl flex-col items-center gap-8 px-6 py-12">
        {/* FLIRT MODE */}
        {gameState === 'flirt' && (
          <>
            <div className="text-center">
              <h1 className="mb-2 text-6xl font-bold text-pink-600 drop-shadow-lg">
                Gombal Valentine
              </h1>
              <p className="text-lg text-pink-700">
                Gombalan buat kamu wkwk 😁
              </p>
            </div>

            <div className={`w-full transform rounded-3xl bg-white p-8 shadow-2xl transition-all duration-500 ${
              isAnimating ? 'scale-105 rotate-1' : 'scale-100 rotate-0'
            }`}>
              <div className="mb-6 flex justify-center text-6xl">
                💖
              </div>
              <p className="text-center text-2xl font-semibold leading-relaxed text-gray-800">
                {currentFlirt}
              </p>
            </div>

            <button
              onClick={generateRandomFlirt}
              className="group relative overflow-hidden rounded-full bg-gradient-to-r from-pink-500 to-red-500 px-8 py-4 text-xl font-bold text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-2xl active:scale-95"
            >
              <span className="relative z-10">Gombal Lagi Dong!</span>
              <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-pink-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
            </button>

            <button
              onClick={() => setGameState('question')}
              className="mt-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-4 text-xl font-bold text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-2xl"
            >
              Tanya Sesuatu...
            </button>
          </>
        )}

        {/* QUESTION MODE */}
        {gameState === 'question' && (
          <>
            <div className="text-center">
              <h1 className="mb-4 text-5xl font-bold text-pink-600 drop-shadow-lg">
                💕
              </h1>
              <h2 className="text-4xl font-bold text-pink-700 mb-2">
                {questions[Math.min(noClickCount, questions.length - 1)]}
              </h2>
              <p className="text-lg text-pink-600">
                {noClickCount > 0 && `Udah ${noClickCount}x nolak...`}
              </p>
            </div>

            <div className="relative flex gap-6 items-center justify-center min-h-[200px] w-full">
              {/* YES Button - Gets bigger */}
              <button
                onClick={handleYesClick}
                className="rounded-full bg-gradient-to-r from-green-400 to-green-600 px-8 py-4 font-bold text-white shadow-lg transition-all duration-300 hover:shadow-2xl"
                style={{
                  transform: `scale(${yesButtonScale})`,
                  fontSize: `${1 + noClickCount * 0.1}rem`
                }}
              >
                YES!
              </button>

              {/* NO Button - Gets smaller and moves after 5 clicks */}
              {noClickCount < 10 && (
                <button
                  onClick={handleNoClick}
                  className={`rounded-full bg-gradient-to-r from-red-400 to-red-600 px-8 py-4 font-bold text-white shadow-lg transition-all duration-300 hover:shadow-2xl ${
                    noClickCount < 5 ? 'relative' : 'absolute'
                  }`}
                  style={{
                    transform: `scale(${noButtonScale}) translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)`,
                    fontSize: `${Math.max(0.7, 1 - noClickCount * 0.05)}rem`
                  }}
                >
                  No
                </button>
              )}
            </div>

            <button
              onClick={resetGame}
              className="mt-8 text-pink-600 underline hover:text-pink-800"
            >
              Kembali
            </button>
          </>
        )}

        {/* REJECTED STATE */}
        {gameState === 'rejected' && (
          <>
            <div className="text-center">
              <div className="text-9xl mb-6">😢</div>
              <h2 className="text-4xl font-bold text-gray-700 mb-4">
                Sedih banget...
              </h2>
              <p className="text-xl text-gray-600 mb-2">
                10 kali ditolak... hatiku hancur berkeping-keping
              </p>
              <p className="text-lg text-gray-500 mb-6">
                Seperti ekonomi resesi, cintaku juga mengalami penurunan drastis...
              </p>
              <div className="text-6xl mb-6">📉💔😭</div>
              <p className="text-md text-gray-400 italic">
                "Opportunity cost kehilangan kamu terlalu tinggi..."
              </p>
            </div>

            <button
              onClick={resetGame}
              className="mt-8 rounded-full bg-gradient-to-r from-gray-400 to-gray-600 px-8 py-4 text-xl font-bold text-white shadow-lg transition-all duration-300 hover:scale-110"
            >
              Coba Lagi
            </button>
          </>
        )}

        {/* ACCEPTED STATE */}
        {gameState === 'accepted' && (
          <>
            <div className="text-center">
              <div className="text-9xl mb-6 animate-bounce">🎉</div>
              <h2 className="text-5xl font-bold text-pink-600 mb-4">
                YAYYY!
              </h2>
              <p className="text-2xl text-pink-700 mb-2">
                Kamu bilang YES! Aku bahagia banget!
              </p>
              <p className="text-xl text-pink-600 mb-6">
                Ini adalah Return on Investment terbaik dalam hidupku!
              </p>
              <div className="text-7xl mb-6">💑💕🎊✨🌟</div>
              <p className="text-lg text-pink-500 italic">
                "Sekarang kita merger jadi satu perusahaan cinta selamanya!"
              </p>
            </div>

            <button
              onClick={resetGame}
              className="mt-8 rounded-full bg-gradient-to-r from-pink-500 to-red-500 px-8 py-4 text-xl font-bold text-white shadow-lg transition-all duration-300 hover:scale-110"
            >
              Main Lagi
            </button>
          </>
        )}

        {/* Footer */}
        {gameState === 'flirt' && (
          <div className="mt-8 text-center">
            <p className="text-sm text-pink-600">
              Dibuat dengan cinta di hari Valentine
            </p>
            <p className="mt-2 text-xs text-pink-500">
              Semoga berhasil ya! Good luck!
            </p>
          </div>
        )}
      </main>

      {/* Background decorative hearts */}
      <div className="absolute left-10 top-20 text-6xl opacity-20 animate-pulse">💕</div>
      <div className="absolute right-20 top-40 text-5xl opacity-20 animate-pulse" style={{ animationDelay: '0.5s' }}>💗</div>
      <div className="absolute left-1/4 bottom-20 text-7xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}>💖</div>
      <div className="absolute right-1/3 bottom-40 text-6xl opacity-20 animate-pulse" style={{ animationDelay: '1.5s' }}>💝</div>
    </div>
  );
}
