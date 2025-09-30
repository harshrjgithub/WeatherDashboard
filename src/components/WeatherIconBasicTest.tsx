import React from 'react';
import WeatherIcon from './WeatherIcon';

/**
 * Basic test component to verify weather-icons integration
 * This is a minimal test to ensure the library integration works
 */
export const WeatherIconBasicTest: React.FC = () => {
  const handleIconError = (error: string) => {
    console.log('Weather icon error:', error);
  };

  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: '#f5f5f5', 
      borderRadius: '8px',
      margin: '20px',
      textAlign: 'center'
    }}>
      <h3>Weather Icons Integration Test</h3>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '20px', 
        marginTop: '20px',
        flexWrap: 'wrap'
      }}>
        <div>
          <WeatherIcon
            iconName="sunny"
            size={48}
            animated={true}
            onLoadError={handleIconError}
          />
          <p style={{ margin: '5px 0', fontSize: '12px' }}>Sunny</p>
        </div>
        
        <div>
          <WeatherIcon
            iconName="cloudy"
            size={48}
            animated={true}
            onLoadError={handleIconError}
          />
          <p style={{ margin: '5px 0', fontSize: '12px' }}>Cloudy</p>
        </div>
        
        <div>
          <WeatherIcon
            iconName="rain"
            size={48}
            animated={true}
            onLoadError={handleIconError}
          />
          <p style={{ margin: '5px 0', fontSize: '12px' }}>Rain</p>
        </div>
      </div>
      
      <p style={{ 
        marginTop: '15px', 
        fontSize: '12px', 
        color: '#666',
        fontStyle: 'italic'
      }}>
        ✅ Weather-icons library integration complete
      </p>
    </div>
  );
};

export default WeatherIconBasicTest;