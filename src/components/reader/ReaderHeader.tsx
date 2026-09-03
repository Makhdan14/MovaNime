import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Moon, Sun, Server, Maximize2, Minimize2 } from 'lucide-react';
import { useReader } from '../../context/ReaderContext';

interface ReaderHeaderProps {
  manhwaTitle: string;
  manhwaSlug: string;
  chapterNumber: number;
  chapterTitle?: string | null;
  isVisible: boolean;
}

export const ReaderHeader: React.FC<ReaderHeaderProps> = ({
  manhwaTitle,
  manhwaSlug,
  chapterNumber,
  chapterTitle,
  isVisible
}) => {
  const { lightsOff, toggleLightsOff, readerWidth, setReaderWidth, server, setServer } = useReader();

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-transform duration-300 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      } ${
        lightsOff ? 'bg-black/95 border-b border-white/5' : 'bg-cinema-900/90 backdrop-blur-md border-b border-white/10'
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
        {/* Left: Back to Manhwa Detail */}
        <Link
          to={`/manhwa/${manhwaSlug}`}
          className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors flex-shrink-0"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="hidden sm:inline text-xs font-medium">Kembali</span>
        </Link>

        {/* Center: Title & Chapter info */}
        <div className="flex flex-col items-center text-center overflow-hidden px-2">
          <h2 className="text-xs sm:text-sm font-bold text-white truncate max-w-[200px] sm:max-w-md">
            {manhwaTitle}
          </h2>
          <span className="text-[11px] text-purple-400 font-mono">
            Chapter {chapterNumber} {chapterTitle ? `— ${chapterTitle}` : ''}
          </span>
        </div>

        {/* Right: Controls (Lights Off, Width, Server) */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Server selector (Mobile & Desktop) */}
          <div className="relative group">
            <button
              title="Pilih Server Gambar"
              className="p-1.5 sm:px-2.5 sm:py-1 rounded-lg bg-cinema-800 hover:bg-cinema-750 text-gray-300 hover:text-white text-xs flex items-center gap-1.5 border border-white/5"
            >
              <Server className="w-3.5 h-3.5 text-purple-400" />
              <span className="hidden md:inline">{server}</span>
            </button>
            <div className="absolute right-0 top-full mt-1 hidden group-hover:block bg-cinema-850 border border-white/10 rounded-xl shadow-xl py-1 w-36 z-50">
              {['VIP Cloud (Auto)', 'Fast Mirror CDN', 'Original Server'].map(s => (
                <button
                  key={s}
                  onClick={() => setServer(s)}
                  className={`w-full text-left px-3 py-1.5 text-xs transition-colors ${
                    server === s ? 'text-purple-400 font-semibold bg-purple-950/30' : 'text-gray-300 hover:bg-white/5'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Reader Width Toggle (Desktop) */}
          <button
            onClick={() => setReaderWidth(readerWidth === 'standard' ? 'wide' : 'standard')}
            title={readerWidth === 'standard' ? 'Lebarkan Layar' : 'Standar'}
            className="hidden sm:flex p-1.5 rounded-lg bg-cinema-800 hover:bg-cinema-750 text-gray-300 hover:text-white border border-white/5"
          >
            {readerWidth === 'standard' ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
          </button>

          {/* Lights Off Cinema Mode */}
          <button
            onClick={toggleLightsOff}
            title={lightsOff ? 'Matikan Cinema Mode' : 'Aktifkan Lights Off (Cinema Mode)'}
            className={`flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              lightsOff
                ? 'bg-purple-600 text-white shadow-neon-violet'
                : 'bg-cinema-800 hover:bg-cinema-750 text-gray-300 hover:text-white border border-white/5'
            }`}
          >
            {lightsOff ? <Sun className="w-3.5 h-3.5 text-amber-300" /> : <Moon className="w-3.5 h-3.5 text-purple-400" />}
            <span className="hidden sm:inline">Lights Off</span>
          </button>
        </div>
      </div>
    </header>
  );
};
