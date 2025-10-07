import React from 'react';
import { motion } from 'motion/react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, LabelList } from 'recharts';
import AnimatedWeatherIcon from './AnimatedWeatherIcon';
import { HourlyForecast } from '../services/weatherService';

interface Enhanced24HourChartProps {
  hourlyData: HourlyForecast[];
}

const Enhanced24HourChart: React.FC<Enhanced24HourChartProps> = ({ hourlyData }) => {
  const formatHour = (hour: number) => {
    return `${hour.toString().padStart(2, '0')}:00`;
  };

  const getTemperatureColor = (temp: number) => {
    if (temp >= 30) return '#ef4444'; // Hot - red
    if (temp >= 20) return '#f59e0b'; // Warm - orange
    if (temp >= 10) return '#10b981'; // Mild - green
    if (temp >= 0) return '#3b82f6';  // Cool - blue
    return '#8b5cf6'; // Cold - purple
  };

  const safeHourlyData = Array.isArray(hourlyData) ? hourlyData : [];
  
  const chartData = safeHourlyData.slice(0, 24).map((data, index) => ({
    hour: formatHour(data?.hour || index),
    temp: data?.temp || 0,
    condition: data?.condition || 'clouds',
    windSpeed: data?.windSpeed || 0,
    humidity: data?.humidity || 0,
    hourIndex: index
  }));

  if (safeHourlyData.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-semibold text-white mb-1">24-Hour Temperature Journey</h3>
            <p className="text-white/60 text-sm">Loading hourly temperature data...</p>
          </div>
        </div>
        <div className="h-64 flex items-center justify-center">
          <div className="text-white/60">Loading chart data...</div>
        </div>
      </motion.div>
    );
  }

  const renderSimpleLabel = (props: any) => {
    const { x, y, index } = props;
    const data = chartData[index];
    if (!data) return null;
    return (
      <text
        x={x}
        y={y - 16}
        textAnchor="middle"
        fill={getTemperatureColor(data.temp)}
        fontSize={16}
        fontWeight={600}
        style={{ pointerEvents: 'none', userSelect: 'none', cursor: 'default' }}
      >
        {data.temp}°C
      </text>
    );
  };

  return (
    <div className="h-full flex flex-col p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-xl font-semibold text-white mb-1">24-Hour Forecast</h3>
          <p className="text-white/70 text-sm select-none">Hourly temperature</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-white/70 select-none">
          <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-red-500"></div>
          <span>Temp</span>
        </div>
      </div>

      {/* Main Chart */}
      <div className="flex-1 mb-4" style={{ minHeight: '180px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <defs>
              <linearGradient id="temperatureGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                <stop offset="50%" stopColor="#10b981" stopOpacity={0.6}/>
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0.4}/>
              </linearGradient>
              <linearGradient id="temperatureStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#3b82f6"/>
                <stop offset="33%" stopColor="#10b981"/>
                <stop offset="66%" stopColor="#f59e0b"/>
                <stop offset="100%" stopColor="#ef4444"/>
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="hour" 
              axisLine={false} 
              tickLine={false}
              tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 14 }}
              interval={2}
            />
            <YAxis 
              hide 
              domain={['dataMin - 2', 'dataMax + 2']}
            />
            <Area
                type="monotone"
                dataKey="temp"
                stroke="url(#temperatureStroke)"
                strokeWidth={3}
                fill="url(#temperatureGradient)"
                fillOpacity={0.3}
                dot={{ fill: '#ffffff', strokeWidth: 2, r: 6 }}
                activeDot={false}
              >
                <LabelList content={renderSimpleLabel} />
              </Area>
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Weather Icons Strip */}
      <div className="grid grid-cols-6 gap-1">
        {chartData.slice(0, 6).map((data, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className="flex flex-col items-center text-center"
          >
            <div className="w-5 h-5 flex items-center justify-center mb-1">
              <AnimatedWeatherIcon 
                condition={data.condition} 
                size={14}
                temperature={data.temp}
              />
            </div>
            <span className="text-sm text-white/70 select-none">{data.hour}</span>
            <span 
              className="text-sm font-medium mt-1 select-none"
              style={{ color: getTemperatureColor(data.temp) }}
            >
              {data.temp}°
            </span>
          </motion.div>
        ))}
      </div>

      {/* Temperature Range Indicator */}
      <div className="mt-4 pt-3 border-t border-white/10">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-blue-500 select-none"></div>
            <span className="text-white/70 select-none">
              Low: {chartData.length > 0 ? Math.min(...chartData.map(d => d.temp)) : '--'}°
            </span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-red-500 select-none"></div>
            <span className="text-white/70 select-none">
              High: {chartData.length > 0 ? Math.max(...chartData.map(d => d.temp)) : '--'}°
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Enhanced24HourChart;
