import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Lottie from 'lottie-react';
import LottieWeatherAnimation from './LottieWeatherAnimation';
import WeatherAnimations from './WeatherAnimations';
import type { WeatherData } from '../services/weatherService';

interface AnimatedWeatherBackgroundProps {
  weatherData: WeatherData;
  className?: string;
}

const AnimatedWeatherBackground: React.FC<AnimatedWeatherBackgroundProps> = ({
  weatherData,
  className = ''
}) => {
  const [animationError, setAnimationError] = useState<string | null>(null);
  const [fallbackToCSS, setFallbackToCSS] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [previousCondition, setPreviousCondition] = useState<string>('');
  const [animationData, setAnimationData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Direct Lottie animation URLs with specific conditions
  const getLottieUrl = (condition: string, temperature: number): string => {
    const lowerCondition = condition.toLowerCase();
    
    // Thunderstorm animation - highest priority
    if (lowerCondition.includes('thunder') || lowerCondition.includes('storm')) {
      // TODO: Replace with actual thunder animation JSON URL
      // You provided: https://lottiefiles.com/free-animation/thunder-day-tRvktpV2MQ
      // Need the direct JSON URL for this animation
      return 'https://lottie.host/d6fb38f2-5734-4c52-9139-add479402063/P8nvevqEQm.json'; // Using rain as fallback for now
    }
    
    // Rain animation - for any rain condition regardless of temperature
    if (lowerCondition.includes('rain') || lowerCondition.includes('drizzle')) {
      // TODO: You provided https://lottiefiles.com/free-animation/rain-sZ8vZYKKF2
      // But I'm using the working JSON URL you provided earlier
      return 'https://lottie.host/05492c04-ca40-4068-8df5-b5e9be82d9ba/5xnYKI5FPD.json';
    }
    
    // Sunny animation - for sunny conditions between 20-30 degrees and not cloudy/rainy
    if ((lowerCondition.includes('sunny') || lowerCondition.includes('clear')) && 
        temperature >= 20 && temperature <= 30 && 
        !lowerCondition.includes('cloud') && !lowerCondition.includes('rain')) {
      return 'https://lottie.host/202cb849-c2e5-458e-9bb3-f01ec7d76487/MsS9fH1lLh.json';
    }
    
    // Default sunny animation for other clear conditions
    if (lowerCondition.includes('clear') || lowerCondition.includes('sunny')) {
      return 'https://lottie.host/d00df128-4d4d-47ff-b228-9ce4b9f43704/Z4ukyEmA22.json';
    }

     // Snow conditions
  if ((lowerCondition.includes('snow') || lowerCondition.includes('sleet') || lowerCondition.includes('flurries'))||
        temperature >= 0 && temperature <= 10 ) {
    return 'https://lottie.host/c4c9c1d7-0449-40e5-87bb-56cd4484e71d/BmvvahxYOx.json';
  }
    
    // Default to sunny animation for other conditions (clouds, etc.)
    return 'https://lottie.host/202cb849-c2e5-458e-9bb3-f01ec7d76487/MsS9fH1lLh.json';
  };

  // Load animation data directly
  const loadLottieAnimation = async (url: string) => {
    try {
      console.log('Starting to load Lottie animation from:', url);
      setIsLoading(true);
      setAnimationError(null);
      
      const response = await fetch(url);
      console.log('Fetch response status:', response.status, response.ok);
      
      if (!response.ok) {
        throw new Error(`Failed to load animation: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('Animation data loaded successfully:', data ? 'Yes' : 'No');
      setAnimationData(data);
      setIsLoading(false);
      setFallbackToCSS(false);
    } catch (error) {
      console.error('Failed to load Lottie animation:', error);
      setAnimationError(error instanceof Error ? error.message : 'Unknown error');
      setIsLoading(false);
      setFallbackToCSS(true);
    }
  };

  // Load animation when weather data is available
  useEffect(() => {
    if (weatherData) {
      const url = getLottieUrl(weatherData.condition, weatherData.temperature);
      console.log('Loading Lottie animation for condition:', weatherData.condition, 'temp:', weatherData.temperature, 'URL:', url);
      
      // Always load the animation for the current condition
      loadLottieAnimation(url);
      
      if (weatherData.condition !== previousCondition) {
        setIsTransitioning(true);
        setPreviousCondition(weatherData.condition);
        
        // Brief transition delay for smooth switching
        const timer = setTimeout(() => {
          setIsTransitioning(false);
        }, 300);
        
        return () => clearTimeout(timer);
      }
    }
  }, [weatherData?.condition, weatherData?.temperature]);

  const handleAnimationError = (error: string) => {
    console.warn('Lottie animation failed, falling back to CSS animations:', error);
    setAnimationError(error);
    
    // Delay fallback to allow for potential recovery
    setTimeout(() => {
      setFallbackToCSS(true);
    }, 1000);
  };

  const getAnimationIntensity = (): 'light' | 'moderate' | 'heavy' => {
    if (!weatherData) return 'moderate';
    
    const condition = weatherData.condition.toLowerCase();
    const windSpeed = weatherData.windSpeed;
    
    if (condition.includes('heavy') || condition.includes('storm') || windSpeed > 30) return 'heavy';
    if (condition.includes('light') || windSpeed < 10) return 'light';
    return 'moderate';
  };

  const getBackgroundGradient = () => {
    if (!weatherData) return 'from-slate-800/50 to-slate-900/50';
    
    const condition = weatherData.condition.toLowerCase();
    const temp = weatherData.temperature;
    
    // Weather-based gradients
    if (condition.includes('rain') || condition.includes('storm')) {
      return 'from-slate-700/40 to-blue-900/60';
    }
    if (condition.includes('snow')) {
      return 'from-blue-100/20 to-slate-200/40';
    }
    if (condition.includes('cloud')) {
      return 'from-gray-600/30 to-slate-700/50';
    }
    
    // Temperature-based gradients for clear/sunny conditions
    if (temp >= 30) return 'from-orange-400/30 to-red-500/50';
    if (temp >= 20) return 'from-yellow-300/30 to-orange-400/50';
    if (temp >= 10) return 'from-green-300/20 to-blue-400/40';
    if (temp >= 0) return 'from-blue-300/30 to-cyan-500/50';
    
    return 'from-blue-600/40 to-purple-700/60';
  };

  if (!weatherData) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-slate-800/50 to-slate-900/50 ${className}`}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-white/60"
        >
          <div className="text-lg mb-2">🌤️</div>
          <div className="text-sm">Loading weather data...</div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Dynamic background gradient */}
      <motion.div
        key={weatherData.condition}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className={`absolute inset-0 bg-gradient-to-br ${getBackgroundGradient()}`}
      />
      
      {/* Main animation layer */}
      <div className="relative z-10 w-full h-full">
        {/* Always show Lottie animation when data is available */}
        {animationData && !fallbackToCSS ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-full bg-black/10 rounded-lg">
              <Lottie
                animationData={animationData}
                loop={true}
                autoplay={true}
                style={{ 
                  width: '100%', 
                  height: '100%'
                }}
                rendererSettings={{
                  preserveAspectRatio: 'xMidYMid meet'
                }}
                onComplete={() => console.log('Lottie animation completed')}
                onLoopComplete={() => console.log('Lottie animation loop completed')}
                onEnterFrame={() => console.log('Lottie frame rendered')}
              />
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-white/60 text-center p-4">
              <div className="text-lg mb-2">🎬</div>
              <div className="text-sm">
                {animationData ? 'Animation loaded but not displaying' : 'No animation data'}
              </div>
              <div className="text-xs mt-1 opacity-70">
                Condition: {weatherData.condition} | Temp: {weatherData.temperature}°C
              </div>
              <div className="text-xs mt-1 opacity-70">
                URL: {getLottieUrl(weatherData.condition, weatherData.temperature)}
              </div>
              <div className="text-xs mt-1 opacity-70">
                Fallback: {fallbackToCSS ? 'Yes' : 'No'}
              </div>
            </div>
          </div>
        )}

        {/* Loading state for Lottie */}
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/10">
            <div className="flex flex-col items-center gap-3 text-white/80">
              <div className="w-8 h-8 border-2 border-white/40 border-t-white/80 rounded-full animate-spin" />
              <span className="text-sm font-medium">Loading animation...</span>
              <span className="text-xs opacity-70">
                {weatherData.condition.includes('rain') ? 'Rain animation' : 'Sunny animation'}
              </span>
            </div>
          </div>
        )}

        {/* Error state */}
        {animationError && !animationData && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex flex-col items-center gap-3 text-white/60 text-center p-4">
              <div className="text-4xl">🌤️</div>
              <div>
                <div className="text-sm font-medium">Animation failed to load</div>
                <div className="text-xs opacity-70 mt-1">Error: {animationError}</div>
              </div>
            </div>
          </div>
        )}

        {/* Fallback to CSS animations */}
        {fallbackToCSS && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <WeatherAnimations
              condition={weatherData.condition}
              temperature={weatherData.temperature}
              windSpeed={weatherData.windSpeed}
              intensity={getAnimationIntensity()}
            />
          </motion.div>
        )}

        {/* Transition loading overlay */}
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center bg-black/10 backdrop-blur-sm z-20"
          >
            <div className="flex items-center gap-3 text-white/80">
              <div className="w-5 h-5 border-2 border-white/40 border-t-white/80 rounded-full animate-spin" />
              <span className="text-sm font-medium">Updating animation...</span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Weather info overlay */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-6 left-6 right-6 z-15"
      >
        <div className="bg-black/20 backdrop-blur-md rounded-xl p-4 border border-white/10">
          <div className="flex items-center justify-between text-white">
            <div>
              <h3 className="text-lg font-semibold capitalize">
                {weatherData.description}
              </h3>
              <p className="text-sm text-white/80">
                {weatherData.location}
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-light">
                {weatherData.temperature}°
              </div>
              <div className="text-xs text-white/70">
                Feels like {weatherData.temperature}°
              </div>
            </div>
          </div>
        </div>
      </motion.div>


    </div>
  );
};

export default AnimatedWeatherBackground;