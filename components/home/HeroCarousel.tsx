"use client";

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';
import Image from 'next/image';

const carouselImages = [
  {
    id: 1,
    src: 'https://images.pexels.com/photos/346751/pexels-photo-346751.jpeg',
    alt: 'Modern shopping experience',
    title: 'Premium Quality',
    description: 'Curated selection of the finest products'
  },
  {
    id: 2,
    src: 'https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg',
    alt: 'Fast delivery service',
    title: 'Fast Delivery',
    description: 'Get your orders delivered in record time'
  },
  {
    id: 3,
    src: 'https://images.pexels.com/photos/5632371/pexels-photo-5632371.jpeg',
    alt: 'Customer satisfaction',
    title: 'Satisfaction Guaranteed',
    description: '30-day money back guarantee on all products'
  }
];

function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMounted, setIsMounted] = useState(false);
  const [progress, setProgress] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    setProgress(0);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
    setProgress(0);
  };

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    setProgress(0);
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [currentSlide]);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          return 100;
        }
        return prev + 1;
      });
    }, 50); // Update every 50ms for smooth progress

    return () => clearInterval(progressInterval);
  }, [currentSlide]);

  if (!isMounted) {
    return (
      <div className="relative w-full h-64 md:h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl bg-muted animate-pulse" />
    );
  }

  return (
    <div className="relative w-full h-64 md:h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
      {/* Slides */}
      {carouselImages.map((image, index) => (
        <div
          key={image.id}
          className={cn(
            "absolute inset-0 w-full h-full transition-all duration-700 ease-in-out",
            index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105"
          )}
        >
          {/* Background Image */}
          <div className="absolute inset-0 w-full h-full">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={index === 0}
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/20" />
          </div>
          
          {/* Content */}
          <div className="relative z-10 w-full h-full flex items-center justify-center text-center text-white p-8">
            <div className="max-w-2xl space-y-4">
              <h3 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight drop-shadow-lg">
                {image.title}
              </h3>
              <p className="text-lg md:text-xl lg:text-2xl text-white/90 drop-shadow-md max-w-md mx-auto">
                {image.description}
              </p>
              <div className="pt-4">
                <Button 
                  size="lg" 
                  className="bg-white text-black hover:bg-white/90 px-8 py-3 text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  Shop Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Buttons */}
      <Button
        variant="secondary"
        size="icon"
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 border-0 text-white transition-all duration-300 hover:scale-110 z-20"
      >
        <ChevronLeft className="w-5 h-5" />
      </Button>
      <Button
        variant="secondary"
        size="icon"
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 border-0 text-white transition-all duration-300 hover:scale-110 z-20"
      >
        <ChevronRight className="w-5 h-5" />
      </Button>

      {/* Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-3 z-20">
        {carouselImages.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrentSlide(index);
              setProgress(0);
            }}
            className={cn(
              "w-3 h-3 rounded-full transition-all duration-300 border-2 border-white/50",
              index === currentSlide 
                ? "bg-white scale-125 border-white" 
                : "bg-white/30 hover:bg-white/50"
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20 z-20">
        <div 
          className="h-full bg-white transition-all duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

export default HeroCarousel;