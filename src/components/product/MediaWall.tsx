"use client";

import { useState } from "react";

interface MediaWallProps {
  images: string[];
  video?: string;
  productName: string;
}

export function MediaWall({ images, video, productName }: MediaWallProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });

  const mediaItems = video
    ? [{ type: "video" as const, src: video }, ...images.map((src) => ({ type: "image" as const, src }))]
    : images.map((src) => ({ type: "image" as const, src }));

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPosition({ x, y });
  };

  return (
    <div className="space-y-4">
      {/* Main Media Display */}
      <div
        className="relative aspect-square bg-[#16213E] rounded-2xl overflow-hidden cursor-zoom-in"
        onClick={() => setIsZoomed(!isZoomed)}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setIsZoomed(false)}
      >
        {mediaItems.length > 0 && mediaItems[activeIndex].type === "video" ? (
          <video
            src={mediaItems[activeIndex].src}
            className="w-full h-full object-cover"
            controls
            playsInline
          />
        ) : (
          <div
            className="w-full h-full bg-cover bg-center transition-transform duration-300"
            style={{
              backgroundImage: mediaItems.length > 0 ? `url(${mediaItems[activeIndex].src})` : undefined,
              transform: isZoomed ? "scale(2)" : "scale(1)",
              transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
            }}
          >
            {mediaItems.length === 0 && (
              <div className="w-full h-full flex items-center justify-center text-white/30">
                <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            )}
          </div>
        )}

        {/* Zoom Hint */}
        {!isZoomed && (
          <div className="absolute bottom-4 right-4 bg-black/50 px-3 py-1 rounded-full text-xs text-white/70">
            Click to zoom
          </div>
        )}
      </div>

      {/* Thumbnail Strip */}
      {mediaItems.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {mediaItems.map((item, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                index === activeIndex ? "border-[#D4AF37]" : "border-transparent hover:border-white/30"
              }`}
            >
              {item.type === "video" ? (
                <div className="w-full h-full bg-[#1A1A2E] flex items-center justify-center">
                  <svg className="w-8 h-8 text-white/50" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              ) : (
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${item.src})` }}
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}