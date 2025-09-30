import type { WeatherData } from './weatherService';

export interface DayNightInfo {
  isNighttime: boolean;
  sunriseTime: Date;
  sunsetTime: Date;
  currentTime: Date;
  moonPhase?: number; // 0-1 representing moon phase
}

export class DayNightDetection {
  /**
   * Determines if it's currently nighttime based on sunrise/sunset data from weather API
   * @param weatherData Weather data containing sunrise/sunset timestamps (Unix timestamps in seconds)
   * @returns DayNightInfo object with detailed time information
   */
  static getDayNightInfo(weatherData: WeatherData): DayNightInfo {
    const now = new Date();
    const currentTimestamp = now.getTime() / 1000; // Convert to seconds
    
    const sunriseTime = new Date(weatherData.sunrise * 1000);
    const sunsetTime = new Date(weatherData.sunset * 1000);
    
    // Check if current time is before sunrise or after sunset
    const isNighttime = currentTimestamp < weatherData.sunrise || currentTimestamp > weatherData.sunset;
    
    return {
      isNighttime,
      sunriseTime,
      sunsetTime,
      currentTime: now,
      moonPhase: this.calculateMoonPhase(now)
    };
  }

  /**
   * Simple moon phase calculation based on date
   * @param date Current date
   * @returns Moon phase as a number between 0 and 1 (0 = new moon, 0.5 = full moon)
   */
  private static calculateMoonPhase(date: Date): number {
    // Simplified moon phase calculation
    // Real moon phase calculation would require more complex astronomical calculations
    const daysSinceNewMoon = (date.getTime() - new Date('2024-01-11').getTime()) / (1000 * 60 * 60 * 24);
    const lunarCycle = 29.53; // Average lunar cycle in days
    const phase = (daysSinceNewMoon % lunarCycle) / lunarCycle;
    
    return Math.abs(phase);
  }

  /**
   * Determines if it's currently nighttime (simplified version)
   * @param weatherData Weather data containing sunrise/sunset timestamps
   * @returns True if it's nighttime
   */
  static isNighttime(weatherData: WeatherData): boolean {
    return this.getDayNightInfo(weatherData).isNighttime;
  }

  /**
   * Gets the time until next sunrise or sunset
   * @param weatherData Weather data containing sunrise/sunset timestamps
   * @returns Object with next transition info
   */
  static getNextTransition(weatherData: WeatherData): {
    nextEvent: 'sunrise' | 'sunset';
    timeUntil: number; // milliseconds
    nextEventTime: Date;
  } {
    const now = new Date().getTime() / 1000;
    const { sunrise, sunset } = weatherData;
    
    if (now < sunrise) {
      return {
        nextEvent: 'sunrise',
        timeUntil: (sunrise - now) * 1000,
        nextEventTime: new Date(sunrise * 1000)
      };
    } else if (now < sunset) {
      return {
        nextEvent: 'sunset',
        timeUntil: (sunset - now) * 1000,
        nextEventTime: new Date(sunset * 1000)
      };
    } else {
      // After sunset, next event is tomorrow's sunrise
      // For simplicity, we'll estimate tomorrow's sunrise as 24 hours from today's sunrise
      const tomorrowSunrise = sunrise + (24 * 60 * 60);
      return {
        nextEvent: 'sunrise',
        timeUntil: (tomorrowSunrise - now) * 1000,
        nextEventTime: new Date(tomorrowSunrise * 1000)
      };
    }
  }

  /**
   * Gets the overlay intensity based on how deep into night/day we are
   * @param weatherData Weather data containing sunrise/sunset timestamps
   * @returns Intensity value between 0 and 1
   */
  static getOverlayIntensity(weatherData: WeatherData): number {
    const { isNighttime, sunriseTime, sunsetTime, currentTime } = this.getDayNightInfo(weatherData);
    
    if (!isNighttime) {
      return 0; // No overlay during day
    }
    
    const now = currentTime.getTime();
    const sunrise = sunriseTime.getTime();
    const sunset = sunsetTime.getTime();
    
    // Calculate how deep into the night we are
    let nightProgress: number;
    
    if (now > sunset) {
      // After sunset today
      const totalNightDuration = (sunrise + 24 * 60 * 60 * 1000) - sunset; // Until tomorrow's sunrise
      const timeSinceSunset = now - sunset;
      nightProgress = timeSinceSunset / totalNightDuration;
    } else {
      // Before sunrise today
      const totalNightDuration = sunrise - (sunset - 24 * 60 * 60 * 1000); // From yesterday's sunset
      const timeUntilSunrise = sunrise - now;
      nightProgress = 1 - (timeUntilSunrise / totalNightDuration);
    }
    
    // Create a curve where intensity peaks at midnight (middle of night)
    // and fades towards sunrise/sunset
    const intensity = Math.sin(nightProgress * Math.PI);
    
    // Ensure minimum and maximum intensity values
    return Math.max(0.2, Math.min(0.6, intensity));
  }
}