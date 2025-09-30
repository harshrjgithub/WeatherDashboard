// TypeScript definitions for weather-icons libraries

declare module 'weather-icons' {
  export interface WeatherIconsConfig {
    [key: string]: string;
  }
}

declare module 'react-weathericons' {
  import { ComponentType } from 'react';

  export interface WeatherIconProps {
    name: string;
    size?: string | number;
    className?: string;
    style?: React.CSSProperties;
    flip?: 'horizontal' | 'vertical';
    rotate?: number;
    spin?: boolean;
    pulse?: boolean;
    border?: boolean;
    fixedWidth?: boolean;
  }

  const WeatherIcon: ComponentType<WeatherIconProps>;
  export default WeatherIcon;
}

declare module '@bybas/weather-icons' {
  export interface WeatherIconComponent {
    name: string;
    svg: string;
  }

  export interface WeatherIconsCollection {
    [key: string]: WeatherIconComponent;
  }

  export const icons: WeatherIconsCollection;
  
  // Common weather icon names based on the library
  export type WeatherIconName = 
    | 'sunny'
    | 'clear-night'
    | 'partly-cloudy-day'
    | 'partly-cloudy-night'
    | 'cloudy'
    | 'overcast'
    | 'rain'
    | 'drizzle'
    | 'snow'
    | 'sleet'
    | 'wind'
    | 'thunderstorms'
    | 'thunderstorms-day'
    | 'thunderstorms-night'
    | 'fog'
    | 'hail'
    | 'mist'
    | 'dust'
    | 'smoke'
    | 'tornado'
    | 'hurricane'
    | 'extreme-day-rain'
    | 'extreme-night-rain'
    | 'extreme-day-snow'
    | 'extreme-night-snow';
}