import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Star, BookOpen, Info, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ManhwaItem } from '../../types/manhwa.types';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface HeroSliderProps {
  items: ManhwaItem[];
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ items }) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  useEffect(() => {
    if (items.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % items.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [items.length]);

  if (!items || items.length === 0) return null;

  const current = items[currentIndex];

  const handlePrev = () => {
    setCurrentIndex(prev => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setCurrentIndex(prev => (prev + 1) % items.length);
  };

  return (
    <div className="relative w-full h-[450px] sm:h-[520px] lg:h-[600px] overflow-hidden rounded-2xl sm:rounded-3xl border border-white/10 shadow-2xl mb-12">
      <div className="absolute inset-0">
        <img
          src={current.banner_image || current.cover_image}
          alt={current.title}
          className="w-full h-full object-cover object-center filter brightness-[0.45] scale-105 transition-all duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050507] via-[#050507]/80 to-transparent w-full md:w-3/4" />
      </div>

      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 flex flex-col justify-end pb-12 sm:pb-16 max-w-2xl">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Badge variant="violet" size="md">
            🔥 Unggulan Pekan Ini
          </Badge>
          <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-amber-500/30 text-amber-300 text-xs font-semibold">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{current.rating.toFixed(2)}</span>
          </div>
          <Badge variant="zinc" size="md">
            {current.type}
          </Badge>
          <Badge variant="green" size="md">
            {current.status}
          </Badge>
        </div>

        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mb-3 drop-shadow-md">
          {current.title}
        </h1>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {current.genres.slice(0, 4).map(genre => (
            <span
              key={genre}
              className="text-xs text-gray-300 font-medium bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-md backdrop-blur-sm"
            >
              {genre}
            </span>
          ))}
        </div>

        <p className="text-gray-300 text-xs sm:text-sm line-clamp-2 sm:line-clamp-3 mb-6 leading-relaxed max-w-xl text-shadow">
          {current.synopsis}
        </p>

        <div className="flex items-center gap-3">
          <Link to={`/read/${current.slug}/${current.latest_chapter || 1}`}>
            <Button variant="primary" size="lg" className="shadow-neon-violet">
              <BookOpen className="w-4 h-4" />
              Baca Ch. {current.latest_chapter || 1}
            </Button>
          </Link>
          <Link to={`/manhwa/${current.slug}`}>
            <Button variant="secondary" size="lg" className="backdrop-blur-md bg-black/40">
              <Info className="w-4 h-4" />
              Detail Info
            </Button>
          </Link>
        </div>
      </div>

      <div className="absolute right-6 bottom-8 z-20 hidden sm:flex items-center gap-2">
        <button
          onClick={handlePrev}
          className="p-2.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 text-gray-300 hover:text-white hover:border-purple-500/50 hover:bg-purple-950/40 transition-all"
          aria-label="Previous slider"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={handleNext}
          className="p-2.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 text-gray-300 hover:text-white hover:border-purple-500/50 hover:bg-purple-950/40 transition-all"
          aria-label="Next slider"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 bottom-4 z-20 flex gap-1.5">
        {items.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === currentIndex ? 'w-8 bg-purple-500 shadow-neon-violet' : 'w-2 bg-white/30 hover:bg-white/50'
            }`}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
