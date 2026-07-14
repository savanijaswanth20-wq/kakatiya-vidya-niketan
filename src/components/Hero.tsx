import React, { useState, useEffect } from 'react';
import { ArrowRight, LogIn, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const slideshowImages = [
  'https://www.kakatiyavidyaniketan.com/assets/home_4-Bvjw0-uJ.jpg',
  'https://www.kakatiyavidyaniketan.com/assets/home_2-Dy851x1d.jpg',
  'https://www.kakatiyavidyaniketan.com/assets/home_3-C64nQI6k.jpg'
];

export function Hero() {
  const [images, setImages] = useState<string[]>(slideshowImages);
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [brightness, setBrightness] = useState<number>(100);
  const [bgSize, setBgSize] = useState<string>('cover');
  const [overlayStyle, setOverlayStyle] = useState<string>('none');

  useEffect(() => {
    const savedBg = localStorage.getItem('kvnCustomHeroBg');
    if (savedBg) {
      setImages([savedBg, ...slideshowImages]);
    } else {
      setImages(slideshowImages);
    }
    const savedBrightness = localStorage.getItem('kvnCustomHeroBrightness');
    if (savedBrightness) {
      setBrightness(parseInt(savedBrightness));
    }
    const savedSize = localStorage.getItem('kvnCustomHeroBgSize');
    if (savedSize) {
      setBgSize(savedSize);
    }
    const savedOverlay = localStorage.getItem('kvnCustomHeroOverlay');
    if (savedOverlay) {
      setOverlayStyle(savedOverlay);
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [images]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev + 1) % images.length);
  };

  const getOverlayClass = () => {
    switch(overlayStyle) {
      case 'glossy': 
        return 'bg-black/30 backdrop-blur-md';
      case 'light-glossy':
        return 'bg-white/20 backdrop-blur-md';
      case 'dark':
        return 'bg-black/70';
      case 'none':
        return 'bg-transparent';
      case 'gradient':
      default:
        return 'bg-gradient-to-b from-kvn-primary/80 via-kvn-primary/40 to-kvn-primary/90';
    }
  };

  return (
    <div className="relative min-h-[85vh] flex items-center justify-center w-full overflow-hidden group">
      {/* Background Image Slideshow with Overlay */}
      <div className="absolute inset-0 z-0 select-none">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 bg-center bg-no-repeat w-full h-full"
            style={{
              backgroundImage: `url("${images[currentSlide]}")`,
              filter: `brightness(${brightness}%)`,
              backgroundSize: bgSize
            }}
          />
        </AnimatePresence>
        <div className={`absolute inset-0 transition-all duration-700 ${getOverlayClass()}`} />
      </div>

      {/* Navigation Controls */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/20 hover:bg-black/50 text-white/70 hover:text-white transition-all opacity-0 group-hover:opacity-100 focus:outline-none"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/20 hover:bg-black/50 text-white/70 hover:text-white transition-all opacity-0 group-hover:opacity-100 focus:outline-none"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              currentSlide === idx ? 'bg-white w-6' : 'bg-white/45 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 w-full h-full">
      </div>

      {/* Decorative wave at bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-auto text-gray-50 dark:text-[#0b1329] fill-current">
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>
    </div>
  );
}
