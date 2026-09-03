import React, { useState } from 'react';
import type { ChapterPanel } from '../../types/manhwa.types';
import { useReader } from '../../context/ReaderContext';
import { ImageOff } from 'lucide-react';

interface ReaderViewProps {
  panels: ChapterPanel[];
  onToggleUI: () => void;
}

export const ReaderView: React.FC<ReaderViewProps> = ({ panels, onToggleUI }) => {
  const { lightsOff, readerWidth } = useReader();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const widthClasses = {
    mobile: 'w-full',
    standard: 'w-full max-w-2xl mx-auto',
    wide: 'w-full max-w-3xl mx-auto'
  };

  const handleImageError = (panelId: string) => {
    setFailedImages(prev => ({ ...prev, [panelId]: true }));
  };

  return (
    <div
      className={`min-h-screen py-16 sm:py-20 transition-colors duration-300 ${
        lightsOff ? 'bg-black' : 'bg-cinema-950'
      }`}
      onClick={onToggleUI}
    >
      <div className={`${widthClasses[readerWidth]} manhwa-panel-strip relative shadow-2xl transition-all duration-300`}>
        {panels.length === 0 ? (
          <div className="py-28 text-center text-gray-400 bg-cinema-900 rounded-2xl border border-white/5 mx-4">
            <p className="text-base font-semibold text-gray-300 mb-2">
              Panel gambar sedang dalam proses rendering...
            </p>
            <p className="text-xs text-gray-500">
              Admin belum mengunggah gambar untuk chapter ini atau link CDN sedang memproses.
            </p>
          </div>
        ) : (
          panels
            .sort((a, b) => a.panel_order - b.panel_order)
            .map((panel, index) => {
              const isFailed = failedImages[panel.id];

              if (isFailed) {
                return (
                  <div
                    key={panel.id}
                    className="w-full h-80 bg-cinema-900 flex flex-col items-center justify-center text-gray-500 border border-white/5 my-1"
                  >
                    <ImageOff className="w-8 h-8 text-purple-400/50 mb-2" />
                    <span className="text-xs font-mono">Panel #{index + 1} gagal dimuat</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setFailedImages(prev => ({ ...prev, [panel.id]: false }));
                      }}
                      className="mt-2 text-xs text-purple-400 hover:underline"
                    >
                      Coba Muat Ulang
                    </button>
                  </div>
                );
              }

              return (
                <div key={panel.id} className="relative w-full overflow-hidden bg-cinema-900">
                  <img
                    src={panel.image_url}
                    alt={`Panel ${index + 1}`}
                    loading={index < 3 ? 'eager' : 'lazy'}
                    decoding="async"
                    onError={() => handleImageError(panel.id)}
                    className="w-full h-auto block select-none"
                    style={{ display: 'block', margin: 0, padding: 0 }}
                  />
                  <div className="absolute bottom-1 right-2 text-[9px] font-mono text-white/30 pointer-events-none bg-black/40 px-1 rounded">
                    {index + 1} / {panels.length}
                  </div>
                </div>
              );
            })
        )}
      </div>
    </div>
  );
};
