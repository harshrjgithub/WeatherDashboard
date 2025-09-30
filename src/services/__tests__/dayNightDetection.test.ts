import { DayNightDetection } from '../dayNightDetection';
import type { WeatherData } from '../weatherService';

describe('DayNightDetection', () => {
  const createMockWeatherData = (sunriseOffset: number, sunsetOffset: number): WeatherData => {
    const now = Math.floor(Date.now() / 1000);
    return {
      location: 'Test City',
      country: 'TC',
      temperature: 25,
      description: 'Clear sky',
      condition: 'clear',
      humidity: 60,
      windSpeed: 10,
      windDirection: 180,
      pressure: 1013,
      uvIndex: 5,
      visibility: 10,
      sunrise: now + sunriseOffset,
      sunset: now + sunsetOffset,
      icon: '01d',
    };
  };

  describe('isNighttime', () => {
    it('returns true when current time is before sunrise', () => {
      // Sunrise in 2 hours, sunset in 14 hours
      const weatherData = createMockWeatherData(2 * 3600, 14 * 3600);
      expect(DayNightDetection.isNighttime(weatherData)).toBe(true);
    });

    it('returns false when current time is between sunrise and sunset', () => {
      // Sunrise 2 hours ago, sunset in 10 hours
      const weatherData = createMockWeatherData(-2 * 3600, 10 * 3600);
      expect(DayNightDetection.isNighttime(weatherData)).toBe(false);
    });

    it('returns true when current time is after sunset', () => {
      // Sunrise 14 hours ago, sunset 2 hours ago
      const weatherData = createMockWeatherData(-14 * 3600, -2 * 3600);
      expect(DayNightDetection.isNighttime(weatherData)).toBe(true);
    });
  });

  describe('getDayNightInfo', () => {
    it('returns correct day/night information', () => {
      // Sunrise 2 hours ago, sunset in 10 hours (daytime)
      const weatherData = createMockWeatherData(-2 * 3600, 10 * 3600);
      const info = DayNightDetection.getDayNightInfo(weatherData);

      expect(info.isNighttime).toBe(false);
      expect(info.sunriseTime).toBeInstanceOf(Date);
      expect(info.sunsetTime).toBeInstanceOf(Date);
      expect(info.currentTime).toBeInstanceOf(Date);
      expect(typeof info.moonPhase).toBe('number');
      expect(info.moonPhase).toBeGreaterThanOrEqual(0);
      expect(info.moonPhase).toBeLessThanOrEqual(1);
    });
  });

  describe('getNextTransition', () => {
    it('returns sunrise as next event when before sunrise', () => {
      // Sunrise in 2 hours, sunset in 14 hours
      const weatherData = createMockWeatherData(2 * 3600, 14 * 3600);
      const transition = DayNightDetection.getNextTransition(weatherData);

      expect(transition.nextEvent).toBe('sunrise');
      expect(transition.timeUntil).toBeGreaterThan(0);
      expect(transition.nextEventTime).toBeInstanceOf(Date);
    });

    it('returns sunset as next event when between sunrise and sunset', () => {
      // Sunrise 2 hours ago, sunset in 10 hours
      const weatherData = createMockWeatherData(-2 * 3600, 10 * 3600);
      const transition = DayNightDetection.getNextTransition(weatherData);

      expect(transition.nextEvent).toBe('sunset');
      expect(transition.timeUntil).toBeGreaterThan(0);
      expect(transition.nextEventTime).toBeInstanceOf(Date);
    });

    it('returns next sunrise when after sunset', () => {
      // Sunrise 14 hours ago, sunset 2 hours ago
      const weatherData = createMockWeatherData(-14 * 3600, -2 * 3600);
      const transition = DayNightDetection.getNextTransition(weatherData);

      expect(transition.nextEvent).toBe('sunrise');
      expect(transition.timeUntil).toBeGreaterThan(0);
      expect(transition.nextEventTime).toBeInstanceOf(Date);
    });
  });

  describe('getOverlayIntensity', () => {
    it('returns 0 during daytime', () => {
      // Sunrise 2 hours ago, sunset in 10 hours (daytime)
      const weatherData = createMockWeatherData(-2 * 3600, 10 * 3600);
      const intensity = DayNightDetection.getOverlayIntensity(weatherData);

      expect(intensity).toBe(0);
    });

    it('returns a value between 0.2 and 0.6 during nighttime', () => {
      // Sunrise 14 hours ago, sunset 2 hours ago (nighttime)
      const weatherData = createMockWeatherData(-14 * 3600, -2 * 3600);
      const intensity = DayNightDetection.getOverlayIntensity(weatherData);

      expect(intensity).toBeGreaterThanOrEqual(0.2);
      expect(intensity).toBeLessThanOrEqual(0.6);
    });
  });
});