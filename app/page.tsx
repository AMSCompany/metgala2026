"use client";
import { useState } from 'react';

const CELEBRITIES = [
  { id: 1, name: "Anne", img: "/photos/anne.jpeg" },
  { id: 2, name: "Annie", img: "/photos/annie.jpeg" },
  { id: 3, name: "A$AP Rocky", img: "/photos/asaprocky.webp" },
  { id: 4, name: "Bad Bunny", img: "/photos/badbunny.jpeg" },
  { id: 5, name: "Beyoncé", img: "/photos/beyonce.jpeg" },
  { id: 6, name: "Cardi B", img: "/photos/cardib.webp" },
  { id: 7, name: "Charli XCX", img: "/photos/charlixxc.jpeg" },
  { id: 8, name: "Cher", img: "/photos/cher.jpeg" },
  { id: 9, name: "Stephen Curry", img: "/photos/curry.webp" },
  { id: 10, name: "Doja Cat", img: "/photos/doja.jpeg" },
  { id: 11, name: "Eileen", img: "/photos/eileen.jpeg" },
  { id: 12, name: "Emma", img: "/photos/emma.jpeg" },
  { id: 13, name: "Gigi Hadid", img: "/photos/gigi.jpeg" },
  { id: 14, name: "Grace Ling", img: "/photos/graceling.webp" },
  { id: 15, name: "Gustavo Roberts", img: "/photos/gustaveroberts.jpeg" },
  { id: 16, name: "Gwendoline", img: "/photos/gwendoline.jpeg" },
  { id: 17, name: "Heidi Klum", img: "/photos/heidi.jpeg" },
  { id: 18, name: "Hudson", img: "/photos/hudson.jpeg" },
  { id: 19, name: "Imaan Hammam", img: "/photos/imaanhammam.webp" },
  { id: 20, name: "Jack Harlow", img: "/photos/jackharlow.webp" },
  { id: 21, name: "Jackson Wang", img: "/photos/jackson.webp" },
  { id: 22, name: "Jennie", img: "/photos/jennie.jpeg" },
  { id: 23, name: "Jen Rubio", img: "/photos/jenrubio.jpeg" },
  { id: 24, name: "Jisoo", img: "/photos/jisoo.jpeg" },
  { id: 25, name: "John Nimah", img: "/photos/johnimah.webp" },
  { id: 26, name: "Jordan Roth", img: "/photos/jordanroth.jpeg" },
  { id: 27, name: "Karan", img: "/photos/karan.jpeg" },
  { id: 28, name: "Katy Perry", img: "/photos/katy.jpeg" },
  { id: 29, name: "Kendall Jenner", img: "/photos/kendall.jpeg" },
  { id: 30, name: "Kim Kardashian", img: "/photos/kimk.jpeg" },
  { id: 31, name: "Kylie Jenner", img: "/photos/kylie.jpeg" },
  { id: 32, name: "Laura Harrier", img: "/photos/lauraharrier.webp" },
  { id: 33, name: "Lena Mahfouf", img: "/photos/lena mahfouf.jpeg" },
  { id: 34, name: "Lisa", img: "/photos/lisa.jpeg" },
  { id: 35, name: "Luke Evans", img: "/photos/lukeevans.jpeg" },
  { id: 36, name: "Madonna", img: "/photos/madonna.webp" },
  { id: 37, name: "Marc Jacobs", img: "/photos/marcjabos.webp" },
  { id: 38, name: "Margot Robbie", img: "/photos/margot.jpeg" },
  { id: 39, name: "Miranda Kerr", img: "/photos/mirandakerr.webp" },
  { id: 40, name: "Paloma Elsesser", img: "/photos/palomaelsesser.webp" },
  { id: 41, name: "Raul Lopez", img: "/photos/raullopez.webp" },
  { id: 42, name: "Rihanna", img: "/photos/rihanna.webp" },
  { id: 43, name: "Rosé", img: "/photos/rose.jpeg" },
  { id: 44, name: "Sabrina Carpenter", img: "/photos/sabrina.jpeg" },
  { id: 45, name: "Sam Smith", img: "/photos/samsmith.jpeg" },
  { id: 46, name: "Simone Ashley", img: "/photos/simoneashley.webp" },
  { id: 47, name: "SZA", img: "/photos/sza.jpeg" },
  { id: 48, name: "Tyla", img: "/photos/tyla.jpeg" },
  { id: 49, name: "Wisdom Kaye", img: "/photos/wisdomkaye.webp" },
  { id: 50, name: "Yseult", img: "/photos/yseult.jpeg" },
  { id: 51, name: "Yuichi", img: "/photos/yuichi.jpeg" }
];

export default function MetGalaApp() {
  const [step, setStep] = useState(0);
  const [ratings, setRatings] = useState<{name: string, score: number}[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  const handleVote = (score: number) => {
    const currentCelebrity = CELEBRITIES[step];
    setRatings([...ratings, { name: currentCelebrity.name, score }]);
    
    if (step < CELEBRITIES.length - 1) {
      setStep(step + 1);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    return (
      <div className="min-h-screen bg-black text-white p-8 flex flex-col items-center">
        <h1 className="text-4xl font-black mb-10 text-center uppercase">Ton Résumé Met Gala 2026</h1>
        <div className="w-full max-w-xl grid grid-cols-1 md:grid-cols-2 gap-4">
          {ratings.map((r, i) => (
            <div key={i} className="flex justify-between items-center bg-zinc-900 p-4 rounded-lg border border-zinc-800">
              <span className="font-medium text-zinc-300">{r.name}</span>
              <span className="text-yellow-500 font-black text-xl">{r.score}/10</span>
            </div>
          ))}
        </div>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-12 bg-white text-black px-10 py-4 rounded-full font-black hover:scale-105 transition-transform"
        >
          RECOMMENCER
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
      <div className="mb-8 text-center">
        <span className="text-zinc-500 uppercase tracking-[0.3em] text-xs font-bold">Met Gala 2026</span>
        <h1 className="text-5xl font-black mt-2 tracking-tighter uppercase italic">{CELEBRITIES[step].name}</h1>
      </div>
      
      <div className="relative w-full max-w-sm aspect-[3/4] rounded-[2rem] overflow-hidden border-4 border-zinc-900 shadow-2xl mb-10">
        <img 
          src={CELEBRITIES[step].img} 
          alt={CELEBRITIES[step].name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-4 py-1 rounded-full text-sm font-bold border border-white/20">
          {step + 1} / {CELEBRITIES.length}
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-3 max-w-2xl">
        {[...Array(11)].map((_, i) => (
          <button
            key={i}
            onClick={() => handleVote(i)}
            className="w-14 h-14 rounded-2xl border-2 border-zinc-800 hover:border-white hover:bg-white hover:text-black transition-all duration-300 font-black text-xl flex items-center justify-center shadow-lg"
          >
            {i}
          </button>
        ))}
      </div>

      <div className="mt-12 w-full max-w-sm h-1 bg-zinc-900 rounded-full overflow-hidden">
        <div 
          className="h-full bg-white transition-all duration-500" 
          style={{ width: `${((step + 1) / CELEBRITIES.length) * 100}%` }}
        />
      </div>
    </div>
  );
}