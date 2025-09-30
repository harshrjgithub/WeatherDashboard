import React, { useState, useEffect } from 'react';
import Lottie from 'lottie-react';
import { motion, AnimatePresence } from 'motion/react';
import { LottieAnimationSelector, type LottieAnimationConfig } from '../services/lottieAnimationConfig';

interface LottieWeatherAnimationProps {
  condition: string;
  temperature?: number;
  className?: string;
  size?: number | string;
  onLoadError?: (error: string) => void;
}

const LottieWeatherAnimation: React.FC<LottieWeatherAnimationProps> = ({
  condition,
  temperature,
  className = '',
  size = '100%',
  onLoadError
}) => {
  const [animationData, setAnimationData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentAnimation, setCurrentAnimation] = useState<LottieAnimationConfig | null>(null);

  // Use the animation selector service
  const selectAnimation = (weatherCondition: string, temp?: number): LottieAnimationConfig => {
    return LottieAnimationSelector.selectAnimation({
      condition: weatherCondition,
      temperature: temp || 20
    });
  };

  // Load animation data from URL
  const loadAnimationData = async (url: string, fallbackUrl?: string): Promise<any> => {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Failed to load animation: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.warn('Primary animation failed to load, trying fallback:', error);

      if (fallbackUrl && fallbackUrl !== url) {
        try {
          const fallbackResponse = await fetch(fallbackUrl);
          if (!fallbackResponse.ok) {
            throw new Error(`Fallback animation also failed: ${fallbackResponse.status}`);
          }
          return await fallbackResponse.json();
        } catch (fallbackError) {
          console.error('Both primary and fallback animations failed:', fallbackError);
          throw fallbackError;
        }
      }

      throw error;
    }
  };

  // Effect to load animation when condition or temperature changes
  useEffect(() => {
    const selectedAnimation = selectAnimation(condition, temperature);

    // Only reload if the animation actually changed
    if (!currentAnimation ||
      currentAnimation.url !== selectedAnimation.url ||
      currentAnimation.condition !== selectedAnimation.condition) {

      setCurrentAnimation(selectedAnimation);
      setIsLoading(true);
      setError(null);
      setAnimationData(null);

      loadAnimationData(selectedAnimation.url, selectedAnimation.fallbackUrl)
        .then((data) => {
          setAnimationData(data);
          setIsLoading(false);
        })
        .catch((err) => {
          const errorMessage = `Failed to load Lottie animation for ${condition}: ${err.message}`;
          setError(errorMessage);
          setIsLoading(false);
          onLoadError?.(errorMessage);
        });
    }
  }, [condition, temperature, currentAnimation, onLoadError]);

  // Loading state
  if (isLoading) {
    return (
      <div
        className={`flex items-center justify-center ${className}`}
        style={{ width: size, height: size }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center gap-3 text-white/60"
        >
          <div className="w-8 h-8 border-2 border-white/20 border-t-white/60 rounded-full animate-spin" />
          <span className="text-sm">Loading animation...</span>
        </motion.div>
      </div>
    );
  }

  // Error state
  if (error || !animationData) {
    return (
      <div
        className={`flex items-center justify-center ${className}`}
        style={{ width: size, height: size }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-3 text-white/60 text-center p-4"
        >
          <div className="text-4xl">🌤️</div>
          <div>
            <div className="text-sm font-medium">Animation unavailable</div>
            <div className="text-xs opacity-70 mt-1">Using fallback display</div>
          </div>
        </motion.div>
      </div>
    );
  }

  // Render Lottie animation
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentAnimation?.url}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 1.1 }}
        transition={{
          duration: 0.6,
          ease: [0.4, 0, 0.2, 1]
        }}
        className={className}
        style={{ width: size, height: size }}
      >
        <Lottie
          animationData={animationData}
          loop={true}
          autoplay={true}
          style={{
            width: '100%',
            height: '100%',
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))'
          }}
          rendererSettings={{
            preserveAspectRatio: 'xMidYMid meet'
          }}
        />
      </motion.div>
    </AnimatePresence>
  );
};

export default LottieWeatherAnimation;