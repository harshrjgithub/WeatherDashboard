import React from 'react';
import WeatherIcon from './WeatherIcon';
import { WeatherIconName } from '../types/weather-icons';

/**
 * Test component to verify weather-icons library integration
 * This component displays various weather icons to ensure the library is working correctly
 */
export const WeatherIconTest: React.FC = () => {
  const testIcons: Array<{ name: WeatherIconName | string; label: string }> = [
    { name: 'sunny', label: 'Sunny' },
    { name: 'clear-night', label: 'Clear Night' },
    { name: 'partly-cloudy-day', label: 'Partly Cloudy Day' },
    { name: 'partly-cloudy-night', label: 'Partly Cloudy Night' },
    { name: 'cloudy', label: 'Cloudy' },
    { name: 'rain', label: 'Rain' },
    { name: 'snow', label: 'Snow' },
    { name: 'thunderstorms', label: 'Thunderstorms' },
    { name: 'fog', label: 'Fog' },
    { name: 'wind', label: 'Wind' }
  ];

  const handleIconError = (error: string) => {
    console.warn('Weather icon error:', error);
  };

  return (
    <div className="weather-icon-test p-6 bg-gray-100 rounded-lg">
      <h2 className="text-2xl font-bold mb-4 text-center">Weather Icons Test</h2>
      <p className="text-center mb-6 text-gray-600">
        Testing weather-icons library integration
      </p>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {testIcons.map(({ name, label }) => (
          <div key={name} className="flex flex-col items-center p-4 bg-white rounded-lg shadow-sm">
            <WeatherIcon
              iconName={name}
              size={48}
              animated={true}
              onLoadError={handleIconError}
              className="mb-2"
            />
            <span className="text-sm text-gray-700 text-center">{label}</span>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <h3 className="text-lg font-semibold mb-2">Integration Status</h3>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>✅ weather-icons library installed</li>
          <li>✅ react-weathericons library installed</li>
          <li>✅ @bybas/weather-icons library installed</li>
          <li>✅ TypeScript definitions created</li>
          <li>✅ WeatherIcon component wrapper created</li>
          <li>✅ Basic icon rendering test ready</li>
        </ul>
      </div>
    </div>
  );
};

export default WeatherIconTest;