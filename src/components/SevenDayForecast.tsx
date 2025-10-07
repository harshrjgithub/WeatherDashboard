import React from 'react';
import { motion } from 'motion/react';
import AnimatedWeatherIcon from './AnimatedWeatherIcon';

interface DailyForecast {
  day: string;
  date: string;
  condition: string;
  highTemp: number;
  lowTemp: number;
  humidity: number;
  windSpeed: number;
  description: string;
}

interface SevenDayForecastProps {
  dailyData?: DailyForecast[];
}

const SevenDayForecast: React.FC<SevenDayForecastProps> = ({ dailyData = [] }) => {
  // Mock data for 6 days
  const mockData: DailyForecast[] = [
    { day: 'Today', date: 'Dec 30', condition: 'sunny', highTemp: 28, lowTemp: 18, humidity: 65, windSpeed: 12, description: 'Sunny' },
    { day: 'Tomorrow', date: 'Dec 31', condition: 'partly-cloudy-day', highTemp: 26, lowTemp: 16, humidity: 70, windSpeed: 15, description: 'Partly Cloudy' },
    { day: 'Wed', date: 'Jan 1', condition: 'rain', highTemp: 22, lowTemp: 14, humidity: 85, windSpeed: 18, description: 'Light Rain' },
    { day: 'Thu', date: 'Jan 2', condition: 'cloudy', highTemp: 24, lowTemp: 15, humidity: 75, windSpeed: 10, description: 'Cloudy' },
    { day: 'Fri', date: 'Jan 3', condition: 'sunny', highTemp: 29, lowTemp: 19, humidity: 60, windSpeed: 8, description: 'Sunny' },
    { day: 'Sat', date: 'Jan 4', condition: 'thunderstorms', highTemp: 25, lowTemp: 17, humidity: 90, windSpeed: 22, description: 'Thunderstorms' }
  ];

  const forecastData = dailyData.length > 0 ? dailyData.slice(0, 6) : mockData;

  const getTemperatureColor = (temp: number) => {
    if (temp >= 30) return 'text-red-400';
    if (temp >= 25) return 'text-orange-400';
    if (temp >= 20) return 'text-yellow-400';
    if (temp >= 15) return 'text-green-400';
    if (temp >= 10) return 'text-blue-400';
    return 'text-purple-400';
  };

  return (
    <div className="h-full flex flex-col p-4">
      <h3 className="text-lg font-semibold text-white mb-4">6-Day Forecast</h3>

      {/* 2x3 Flexbox Layout */}
      <div className="flex-1 flex flex-col gap-2 min-h-0">

        {/* First Row - 3 Days */}
        <div className="flex-1 flex gap-2">
          {forecastData.slice(0, 3).map((day, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex-1 flex flex-col items-center justify-between p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-200 border border-white/10 min-h-0"
            >
              {/* Day and Date */}
              <div className="text-center">
                <div className="text-sm font-medium text-white">{day.day}</div>
                <div className="text-xs text-white/60">{day.date}</div>
              </div>

              {/* Weather Icon / Animation */}
              <div className="my-1">
                <AnimatedWeatherIcon
                  condition={day.condition}
                  size={32}
                  temperature={day.highTemp}
                />
              </div>

              {/* Temp High / Low */}
              <div className="flex flex-col items-center gap-1">
                <div className={`font-semibold text-sm ${getTemperatureColor(day.highTemp)}`}>
                  {day.highTemp}°
                </div>
                <div className="text-xs text-white/60">{day.lowTemp}°</div>
              </div>

              {/* Optional Description */}
              <div className="text-xs text-white/50 mt-1 text-center">{day.description}</div>
            </motion.div>
          ))}
        </div>

        {/* Second Row - 3 Days */}
        <div className="flex-1 flex gap-2">
          {forecastData.slice(3, 6).map((day, index) => (
            <motion.div
              key={index + 3}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: (index + 3) * 0.1 }}
              className="flex-1 flex flex-col items-center justify-between p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-200 border border-white/10 min-h-0"
            >
              {/* Day and Date */}
              <div className="text-center">
                <div className="text-sm font-medium text-white">{day.day}</div>
                <div className="text-xs text-white/60">{day.date}</div>
              </div>

              {/* Weather Icon / Animation */}
              <div className="my-1">
                <AnimatedWeatherIcon
                  condition={day.condition}
                  size={32}
                  temperature={day.highTemp}
                />
              </div>

              {/* Temp High / Low */}
              <div className="flex flex-col items-center gap-1">
                <div className={`font-semibold text-sm ${getTemperatureColor(day.highTemp)}`}>
                  {day.highTemp}°
                </div>
                <div className="text-xs text-white/60">{day.lowTemp}°</div>
              </div>

              {/* Optional Description */}
              <div className="text-xs text-white/50 mt-1 text-center">{day.description}</div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default SevenDayForecast;
