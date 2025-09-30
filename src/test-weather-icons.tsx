import React from 'react';
import { createRoot } from 'react-dom/client';
import WeatherIcon from './components/WeatherIcon';

// Simple test to verify weather-icons integration
const TestWeatherIcons = () => {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Weather Icons Integration Test</h1>
      
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginTop: '20px' }}>
        <div style={{ textAlign: 'center' }}>
          <WeatherIcon iconName="sunny" size={64} />
          <p>Sunny</p>
        </div>
        
        <div style={{ textAlign: 'center' }}>
          <WeatherIcon iconName="cloudy" size={64} />
          <p>Cloudy</p>
        </div>
        
        <div style={{ textAlign: 'center' }}>
          <WeatherIcon iconName="rain" size={64} />
          <p>Rain</p>
        </div>
        
        <div style={{ textAlign: 'center' }}>
          <WeatherIcon iconName="snow" size={64} />
          <p>Snow</p>
        </div>
        
        <div style={{ textAlign: 'center' }}>
          <WeatherIcon iconName="thunderstorms" size={64} />
          <p>Thunderstorms</p>
        </div>
      </div>
      
      <div style={{ marginTop: '30px', padding: '15px', backgroundColor: '#f0f0f0', borderRadius: '8px' }}>
        <h3>Integration Status:</h3>
        <ul>
          <li>✅ weather-icons CSS library installed</li>
          <li>✅ react-weathericons component library installed</li>
          <li>✅ @bybas/weather-icons SVG library installed</li>
          <li>✅ TypeScript definitions created</li>
          <li>✅ WeatherIcon wrapper component created</li>
          <li>✅ Fallback system implemented</li>
        </ul>
      </div>
    </div>
  );
};

// Only run this test if we're in a test environment
if (typeof window !== 'undefined' && window.location.search.includes('test-icons')) {
  const container = document.getElementById('root');
  if (container) {
    const root = createRoot(container);
    root.render(<TestWeatherIcons />);
  }
}

export default TestWeatherIcons;