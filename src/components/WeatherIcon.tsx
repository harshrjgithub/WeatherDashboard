import React, { useState, useEffect } from 'react';
import WeatherIconComponent from 'react-weathericons';
import { WeatherIconName } from '../types/weather-icons';

// Import weather-icons CSS for font-based icons
import 'weather-icons/css/weather-icons.css';

export interface WeatherIconProps {
  /** The weather icon name to display */
  iconName: WeatherIconName | string;
  /** Size of the icon (can be number for pixels or string for CSS units) */
  size?: string | number;
  /** Additional CSS classes */
  className?: string;
  /** Inline styles */
  style?: React.CSSProperties;
  /** Whether the icon should be animated */
  animated?: boolean;
  /** Fallback icon to show if primary icon fails to load */
  fallbackIcon?: WeatherIconName | string;
  /** Callback when icon fails to load */
  onLoadError?: (error: string) => void;
}

/**
 * WeatherIcon component that wraps weather-icons libraries
 * Provides a unified interface for displaying weather icons with fallback support
 */
export const WeatherIcon: React.FC<WeatherIconProps> = ({
  iconName,
  size = 64,
  className = '',
  style = {},
  animated = true,
  fallbackIcon = 'sunny',
  onLoadError
}) => {
  const [currentIcon, setCurrentIcon] = useState<string>(iconName);
  const [hasError, setHasError] = useState<boolean>(false);
  const [useFont, setUseFont] = useState<boolean>(true);

  // Map common weather conditions to weather-icons font names
  const fontIconMapping: Record<string, string> = {
    'sunny': 'day-sunny',
    'clear-day': 'day-sunny',
    'clear-night': 'night-clear',
    'partly-cloudy-day': 'day-cloudy',
    'partly-cloudy-night': 'night-alt-cloudy',
    'cloudy': 'cloudy',
    'overcast': 'cloud',
    'rain': 'rain',
    'drizzle': 'sprinkle',
    'snow': 'snow',
    'sleet': 'sleet',
    'wind': 'strong-wind',
    'thunderstorms': 'thunderstorm',
    'thunderstorms-day': 'day-thunderstorm',
    'thunderstorms-night': 'night-alt-thunderstorm',
    'fog': 'fog',
    'hail': 'hail',
    'mist': 'fog',
    'dust': 'dust',
    'smoke': 'smoke',
    'tornado': 'tornado',
    'hurricane': 'hurricane'
  };

  // Get SVG icon path for @bybas/weather-icons
  const getSvgIconPath = (name: string): string => {
    // Map to @bybas/weather-icons naming convention
    const svgMapping: Record<string, string> = {
      'sunny': 'clear-day',
      'clear-day': 'clear-day',
      'clear-night': 'clear-night',
      'partly-cloudy-day': 'partly-cloudy-day',
      'partly-cloudy-night': 'partly-cloudy-night',
      'cloudy': 'cloudy',
      'overcast': 'overcast',
      'rain': 'rain',
      'drizzle': 'drizzle',
      'snow': 'snow',
      'sleet': 'sleet',
      'wind': 'wind',
      'thunderstorms': 'thunderstorms',
      'thunderstorms-day': 'thunderstorms-day',
      'thunderstorms-night': 'thunderstorms-night',
      'fog': 'fog',
      'hail': 'hail',
      'mist': 'mist',
      'dust': 'dust',
      'smoke': 'smoke',
      'tornado': 'tornado',
      'hurricane': 'hurricane'
    };
    
    const mappedName = svgMapping[name] || name;
    return `/node_modules/@bybas/weather-icons/production/line/all/${mappedName}.svg`;
  };

  // Get the mapped font icon name
  const getFontIconName = (name: string): string => {
    return fontIconMapping[name] || name;
  };

  // Handle icon loading errors
  const handleError = (error: string) => {
    if (!hasError) {
      setHasError(true);
      if (useFont) {
        // Try SVG fallback first
        setUseFont(false);
      } else {
        // Use emoji fallback
        setCurrentIcon(fallbackIcon);
      }
      onLoadError?.(error);
    }
  };

  // Reset error state when iconName changes
  useEffect(() => {
    setHasError(false);
    setUseFont(true);
    setCurrentIcon(iconName);
  }, [iconName]);

  // Prepare styles for animation
  const iconStyles: React.CSSProperties = {
    ...style,
    fontSize: typeof size === 'number' ? `${size}px` : size,
    display: 'inline-block',
    ...(animated && {
      animation: 'weather-icon-pulse 2s ease-in-out infinite alternate'
    })
  };

  // Add CSS animation keyframes if animated
  useEffect(() => {
    if (animated) {
      const styleId = 'weather-icon-animations';
      if (!document.getElementById(styleId)) {
        const style = document.createElement('style');
        style.id = styleId;
        style.textContent = `
          @keyframes weather-icon-pulse {
            0% { opacity: 0.8; transform: scale(1); }
            100% { opacity: 1; transform: scale(1.05); }
          }
        `;
        document.head.appendChild(style);
      }
    }
  }, [animated]);

  // Convert size to valid WeatherIcons size prop
  const getValidWeatherIconSize = (inputSize: string | number): string => {
    const numSize = typeof inputSize === 'number' ? inputSize : parseInt(inputSize);
    
    if (numSize <= 16) return 'lg';
    if (numSize <= 32) return '2x';
    if (numSize <= 48) return '3x';
    if (numSize <= 64) return '4x';
    return '5x';
  };

  // Render font-based icon
  if (useFont && !hasError) {
    try {
      return (
        <div className={`weather-icon-wrapper ${className}`} style={iconStyles}>
          <WeatherIconComponent
            name={getFontIconName(currentIcon)}
            size={getValidWeatherIconSize(size)}
            className="weather-icon"
          />
        </div>
      );
    } catch (error) {
      handleError(`Font icon failed: ${error}`);
    }
  }

  // Render SVG-based icon as fallback
  if (!useFont && !hasError) {
    try {
      const svgPath = getSvgIconPath(currentIcon);
      return (
        <div className={`weather-icon-wrapper ${className}`} style={iconStyles}>
          <img
            src={svgPath}
            alt={`Weather: ${currentIcon}`}
            className="weather-icon"
            style={{
              width: typeof size === 'number' ? `${size}px` : size,
              height: typeof size === 'number' ? `${size}px` : size,
              filter: animated ? 'drop-shadow(0 0 8px rgba(0,0,0,0.1))' : 'none'
            }}
            onError={() => handleError('SVG icon failed to load')}
          />
        </div>
      );
    } catch (error) {
      handleError(`SVG icon failed: ${error}`);
    }
  }

  // Final fallback to emoji
  const emojiMap: Record<string, string> = {
    'sunny': '☀️',
    'clear-day': '☀️',
    'clear-night': '🌙',
    'partly-cloudy-day': '⛅',
    'partly-cloudy-night': '☁️',
    'cloudy': '☁️',
    'overcast': '☁️',
    'rain': '🌧️',
    'drizzle': '🌦️',
    'snow': '❄️',
    'sleet': '🌨️',
    'thunderstorms': '⛈️',
    'fog': '🌫️',
    'wind': '💨',
    'hail': '🌨️',
    'mist': '🌫️',
    'dust': '🌪️',
    'smoke': '🌫️',
    'tornado': '🌪️',
    'hurricane': '🌀'
  };

  const fallbackEmoji = emojiMap[currentIcon] || emojiMap[fallbackIcon] || emojiMap['sunny'] || '☀️';
  
  return (
    <div 
      className={`weather-icon-fallback ${className}`} 
      style={iconStyles}
      title={`Weather: ${currentIcon}`}
    >
      <span style={{ 
        fontSize: typeof size === 'number' ? `${size * 0.8}px` : size,
        display: 'inline-block'
      }}>
        {fallbackEmoji}
      </span>
    </div>
  );
};

export default WeatherIcon;