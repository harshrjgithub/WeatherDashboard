export interface LottieAnimationConfig {
  condition: string;
  url: string;
  priority: number;
  temperatureRange?: {
    min?: number;
    max?: number;
  };
  fallbackUrl?: string;
  description: string;
}

// Lottie animation configurations with the provided URLs
export const LOTTIE_WEATHER_ANIMATIONS: LottieAnimationConfig[] = [
  // Rain conditions - highest priority
  {
    condition: 'rain',
    url: 'https://lottie.host/5840147f-37a2-4a78-b005-49a715a6e00e/NVwwHALA5S.json',
    priority: 100,
    fallbackUrl: 'https://lottie.host/5840147f-37a2-4a78-b005-49a715a6e00e/NVwwHALA5S.json',
    description: 'Animated rain with droplets'
  },
  {
    condition: 'drizzle',
    url: 'https://lottie.host/5840147f-37a2-4a78-b005-49a715a6e00e/NVwwHALA5S.json',
    priority: 95,
    fallbackUrl: 'https://lottie.host/5840147f-37a2-4a78-b005-49a715a6e00e/NVwwHALA5S.json',
    description: 'Light rain animation'
  },
  {
    condition: 'thunderstorm',
    url: 'https://lottie.host/5840147f-37a2-4a78-b005-49a715a6e00e/NVwwHALA5S.json',
    priority: 110,
    fallbackUrl: 'https://lottie.host/5840147f-37a2-4a78-b005-49a715a6e00e/NVwwHALA5S.json',
    description: 'Storm with rain animation'
  },
  
  // Clear/Sunny conditions
  {
    condition: 'clear',
    url: 'https://lottie.host/202cb849-c2e5-458e-9bb3-f01ec7d76487/MsS9fH1lLh.json',
    priority: 60,
    fallbackUrl: 'https://lottie.host/202cb849-c2e5-458e-9bb3-f01ec7d76487/MsS9fH1lLh.json',
    description: 'Clear sunny sky animation'
  },
  {
    condition: 'sunny',
    url: 'https://lottie.host/202cb849-c2e5-458e-9bb3-f01ec7d76487/MsS9fH1lLh.json',
    priority: 65,
    fallbackUrl: 'https://lottie.host/202cb849-c2e5-458e-9bb3-f01ec7d76487/MsS9fH1lLh.json',
    description: 'Bright sunny day animation'
  },
  
  // Temperature-based sunny variations
  {
    condition: 'hot',
    temperatureRange: { min: 30 },
    url: 'https://lottie.host/202cb849-c2e5-458e-9bb3-f01ec7d76487/MsS9fH1lLh.json',
    priority: 80,
    fallbackUrl: 'https://lottie.host/202cb849-c2e5-458e-9bb3-f01ec7d76487/MsS9fH1lLh.json',
    description: 'Hot sunny weather animation'
  },
  
  // Cloudy conditions
  {
    condition: 'clouds',
    url: 'https://lottie.host/202cb849-c2e5-458e-9bb3-f01ec7d76487/MsS9fH1lLh.json', // Using sunny for now, can be updated
    priority: 40,
    fallbackUrl: 'https://lottie.host/202cb849-c2e5-458e-9bb3-f01ec7d76487/MsS9fH1lLh.json',
    description: 'Cloudy sky animation'
  },
  {
    condition: 'overcast',
    url: 'https://lottie.host/202cb849-c2e5-458e-9bb3-f01ec7d76487/MsS9fH1lLh.json',
    priority: 45,
    fallbackUrl: 'https://lottie.host/202cb849-c2e5-458e-9bb3-f01ec7d76487/MsS9fH1lLh.json',
    description: 'Overcast sky animation'
  },
  
  // Snow conditions (using sunny for now, can be updated with snow animations)
  {
    condition: 'snow',
    url: 'https://lottie.host/202cb849-c2e5-458e-9bb3-f01ec7d76487/MsS9fH1lLh.json',
    priority: 90,
    fallbackUrl: 'https://lottie.host/202cb849-c2e5-458e-9bb3-f01ec7d76487/MsS9fH1lLh.json',
    description: 'Snow falling animation'
  },
  {
    condition: 'sleet',
    url: 'https://lottie.host/5840147f-37a2-4a78-b005-49a715a6e00e/NVwwHALA5S.json', // Using rain for sleet
    priority: 85,
    fallbackUrl: 'https://lottie.host/5840147f-37a2-4a78-b005-49a715a6e00e/NVwwHALA5S.json',
    description: 'Sleet animation'
  },
  
  // Other conditions
  {
    condition: 'fog',
    url: 'https://lottie.host/202cb849-c2e5-458e-9bb3-f01ec7d76487/MsS9fH1lLh.json',
    priority: 50,
    fallbackUrl: 'https://lottie.host/202cb849-c2e5-458e-9bb3-f01ec7d76487/MsS9fH1lLh.json',
    description: 'Foggy weather animation'
  },
  {
    condition: 'mist',
    url: 'https://lottie.host/202cb849-c2e5-458e-9bb3-f01ec7d76487/MsS9fH1lLh.json',
    priority: 48,
    fallbackUrl: 'https://lottie.host/202cb849-c2e5-458e-9bb3-f01ec7d76487/MsS9fH1lLh.json',
    description: 'Misty weather animation'
  },
  
  // Default fallback
  {
    condition: 'default',
    url: 'https://lottie.host/202cb849-c2e5-458e-9bb3-f01ec7d76487/MsS9fH1lLh.json',
    priority: 10,
    fallbackUrl: 'https://lottie.host/202cb849-c2e5-458e-9bb3-f01ec7d76487/MsS9fH1lLh.json',
    description: 'Default weather animation'
  }
];

export interface WeatherConditionData {
  condition: string;
  temperature: number;
  windSpeed?: number;
  humidity?: number;
}

export class LottieAnimationSelector {
  /**
   * Selects the appropriate Lottie animation based on weather conditions and temperature
   * @param weatherData Current weather condition data
   * @returns Selected animation configuration
   */
  static selectAnimation(weatherData: WeatherConditionData): LottieAnimationConfig {
    const { condition, temperature } = weatherData;
    const lowerCondition = condition.toLowerCase();
    
    // Find all matching animations
    const matchingAnimations = LOTTIE_WEATHER_ANIMATIONS.filter(animation => {
      // Check condition match (partial match for flexibility)
      const conditionMatch = lowerCondition.includes(animation.condition.toLowerCase()) ||
                           animation.condition === 'default';
      
      // Check temperature range if specified
      let temperatureMatch = true;
      if (animation.temperatureRange) {
        const { min, max } = animation.temperatureRange;
        temperatureMatch = (min === undefined || temperature >= min) &&
                          (max === undefined || temperature <= max);
      }
      
      return conditionMatch && temperatureMatch;
    });
    
    // Sort by priority (highest first) and return the best match
    const sortedAnimations = matchingAnimations.sort((a, b) => b.priority - a.priority);
    
    // Return the highest priority match, or default if none found
    return sortedAnimations[0] || LOTTIE_WEATHER_ANIMATIONS.find(a => a.condition === 'default')!;
  }
  
  /**
   * Gets all available animations for a specific condition
   * @param condition Weather condition
   * @returns Array of matching animations
   */
  static getAnimationsForCondition(condition: string): LottieAnimationConfig[] {
    const lowerCondition = condition.toLowerCase();
    return LOTTIE_WEATHER_ANIMATIONS.filter(animation => 
      lowerCondition.includes(animation.condition.toLowerCase())
    );
  }
  
  /**
   * Validates if a Lottie animation URL is accessible
   * @param url Animation URL to validate
   * @returns Promise that resolves to true if accessible
   */
  static async validateAnimationUrl(url: string): Promise<boolean> {
    try {
      const response = await fetch(url, { method: 'HEAD' });
      return response.ok;
    } catch {
      return false;
    }
  }
  
  /**
   * Preloads animation data for better performance
   * @param config Animation configuration
   * @returns Promise that resolves to animation data
   */
  static async preloadAnimation(config: LottieAnimationConfig): Promise<any> {
    try {
      const response = await fetch(config.url);
      if (!response.ok) {
        throw new Error(`Failed to preload animation: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.warn(`Failed to preload animation ${config.condition}:`, error);
      
      // Try fallback URL if available
      if (config.fallbackUrl && config.fallbackUrl !== config.url) {
        try {
          const fallbackResponse = await fetch(config.fallbackUrl);
          if (!fallbackResponse.ok) {
            throw new Error(`Fallback also failed: ${fallbackResponse.status}`);
          }
          return await fallbackResponse.json();
        } catch (fallbackError) {
          console.error(`Both primary and fallback failed for ${config.condition}:`, fallbackError);
          throw fallbackError;
        }
      }
      
      throw error;
    }
  }
}

// Export commonly used animations for easy access
export const RAIN_ANIMATION = LOTTIE_WEATHER_ANIMATIONS.find(a => a.condition === 'rain')!;
export const SUNNY_ANIMATION = LOTTIE_WEATHER_ANIMATIONS.find(a => a.condition === 'sunny')!;
export const CLOUDY_ANIMATION = LOTTIE_WEATHER_ANIMATIONS.find(a => a.condition === 'clouds')!;
export const SNOW_ANIMATION = LOTTIE_WEATHER_ANIMATIONS.find(a => a.condition === 'snow')!;