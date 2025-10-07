import React, { useState, useEffect } from 'react';
import { RefreshCw, AlertTriangle, Wind, Eye, Droplets } from 'lucide-react';

import { Toaster, toast } from 'sonner@2.0.3';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useGeolocation } from '../hooks/useGeolocation';
import { weatherService, type WeatherData, type HourlyForecast, type WeatherAlert } from '../services/weatherService';
import { locationService, type SearchLocation } from '../services/locationService';
import WeatherAlerts from './WeatherAlerts';
import WeatherAnimations from './WeatherAnimations';
import AnimatedWeatherIcon from './AnimatedWeatherIcon';
import WeatherTransition from './WeatherTransition';
import CompactLocationSearch from './CompactLocationSearch';
import AnimatedWeatherBackground from './AnimatedWeatherBackground';
import Enhanced24HourChart from './Enhanced24HourChart';
import SevenDayForecast from './SevenDayForecast';

import { motion } from 'motion/react';

const WeatherDashboard = () => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [hourlyForecast, setHourlyForecast] = useState<HourlyForecast[]>([]);
  const [weatherAlerts, setWeatherAlerts] = useState<WeatherAlert[]>([]);
  const [loading, setLoading] = useState(false);
  const [dismissedAlerts, setDismissedAlerts] = useState<Set<string>>(new Set());
  const [previousCondition, setPreviousCondition] = useState<string>('');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<SearchLocation | null>(null);
  const [usingGeolocation, setUsingGeolocation] = useState(true);

  const { latitude, longitude, error: locationError, loading: locationLoading, refetch } = useGeolocation();

  const fetchWeatherData = async (lat: number, lon: number, locationName?: string) => {
    setLoading(true);
    try {
      const [current, hourly, alerts] = await Promise.all([
        weatherService.getCurrentWeather(lat, lon),
        weatherService.getHourlyForecast(lat, lon),
        weatherService.getWeatherAlerts(lat, lon),
      ]);

      // Check if weather condition changed for transition effect
      if (weatherData && weatherData.condition !== current.condition) {
        setPreviousCondition(weatherData.condition);
        setIsTransitioning(true);

        setTimeout(() => {
          setWeatherData(current);
          setIsTransitioning(false);
        }, 1000);
      } else {
        setWeatherData(current);
      }

      setHourlyForecast(hourly);
      setWeatherAlerts(alerts);

      if (alerts.length > 0) {
        toast.info(`${alerts.length} weather alert${alerts.length > 1 ? 's' : ''} in ${locationName || current.location}`);
      }
    } catch (error) {
      console.error('Failed to fetch weather data:', error);
      toast.error('Failed to fetch weather data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle geolocation-based weather
  useEffect(() => {
    if (latitude && longitude && usingGeolocation) {
      fetchWeatherData(latitude, longitude);

      // Try to get location name from coordinates
      locationService.reverseGeocode(latitude, longitude).then(location => {
        if (location) {
          setSelectedLocation(location);
        }
      }).catch(console.error);
    }
  }, [latitude, longitude, usingGeolocation]);

  useEffect(() => {
    if (locationError) {
      toast.error('Location access required', {
        description: locationError,
        action: {
          label: 'Retry',
          onClick: refetch,
        },
      });
    }
  }, [locationError, refetch]);

  const handleLocationSelect = (location: SearchLocation) => {
    setSelectedLocation(location);
    setUsingGeolocation(false);
    fetchWeatherData(location.lat, location.lon, location.displayName);
    toast.success(`Weather updated for ${location.displayName}`);
  };

  const handleRefresh = () => {
    if (selectedLocation && !usingGeolocation) {
      fetchWeatherData(selectedLocation.lat, selectedLocation.lon, selectedLocation.displayName);
    } else if (latitude && longitude) {
      fetchWeatherData(latitude, longitude);
    } else {
      refetch();
    }
  };

  const handleDismissAlert = (alertId: string) => {
    setDismissedAlerts(prev => new Set([...prev, alertId]));
  };

  const getAnimationIntensity = (): 'light' | 'moderate' | 'heavy' => {
    if (!weatherData) return 'moderate';

    const condition = weatherData.condition.toLowerCase();
    const windSpeed = weatherData.windSpeed;

    if (condition.includes('heavy') || condition.includes('storm') || windSpeed > 30) return 'heavy';
    if (condition.includes('light') || windSpeed < 10) return 'light';
    return 'moderate';
  };

  const getCurrentTime = () => {
    return new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    }) + ' | ' + new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTemperatureBasedBackground = () => {
    if (!weatherData) return 'from-slate-900 via-slate-800 to-slate-900';

    const temp = weatherData.temperature;
    const condition = weatherData.condition.toLowerCase();

    if (condition.includes('storm') || condition.includes('thunder')) {
      return 'from-gray-900 via-slate-800 to-gray-900';
    }

    if (temp >= 35) return 'from-red-900 via-orange-800 to-red-900';
    if (temp >= 25) return 'from-orange-900 via-yellow-800 to-orange-900';
    if (temp >= 15) return 'from-green-900 via-emerald-800 to-green-900';
    if (temp >= 5) return 'from-blue-900 via-cyan-800 to-blue-900';
    return 'from-purple-900 via-indigo-800 to-purple-900';
  };

  const getBackgroundImage = () => {
    if (!weatherData) return "https://images.unsplash.com/photo-1706178182179-c008245a1255?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdG9ybSUyMGNsb3VkcyUyMGRhcmslMjBkcmFtYXRpYyUyMHNreXxlbnwxfHx8fDE3NTU5NzA0ODV8MA&ixlib=rb-4.1.0&q=80&w=1080";

    const condition = weatherData.condition.toLowerCase();
    if (condition.includes('clear') || condition.includes('sun')) {
      return "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhciUyMHNreSUyMHN1bm55fGVufDF8fHx8MTc1NTk3MDQ4NXww&ixlib=rb-4.1.0&q=80&w=1080";
    } else if (condition.includes('rain') || condition.includes('storm')) {
      return "https://images.unsplash.com/photo-1706178182179-c008245a1255?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdG9ybSUyMGNsb3VkcyUyMGRhcmslMjBkcmFtYXRpYyUyMHNreXxlbnwxfHx8fDE3NTU5NzA0ODV8MA&ixlib=rb-4.1.0&q=80&w=1080";
    } else {
      return "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhciUyMHNreSUyMHN1bm55fGVufDF8fHx8MTc1NTk3MDQ4NXww&ixlib=rb-4.1.0&q=80&w=1080";
    }
  };

  const filteredAlerts = weatherAlerts.filter(alert => !dismissedAlerts.has(alert.id));

  if (locationLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <AnimatedWeatherIcon condition="clouds" size={64} className="mx-auto mb-4" />
          <h2 className="text-xl mb-2">Getting your location...</h2>
          <p className="text-white/70">Please allow location access for personalized weather</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`h-screen bg-gradient-to-br ${getTemperatureBasedBackground()} text-white relative overflow-hidden`} >
      <Toaster theme="dark" position="top-right" />

      {/* Background Image */}
      <div className="absolute inset-0 opacity-50">
        <ImageWithFallback
          src={getBackgroundImage()}
          alt="Weather background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Weather Animations Overlay */}
      {weatherData && !isTransitioning && (
        <WeatherAnimations
          condition={weatherData.condition}
          temperature={weatherData.temperature}
          windSpeed={weatherData.windSpeed}
          intensity={getAnimationIntensity()}
        />
      )}

      {/* Weather Transition Effect */}
      <WeatherTransition
        isTransitioning={isTransitioning}
        fromCondition={previousCondition}
        toCondition={weatherData?.condition || ''}
        onComplete={() => setIsTransitioning(false)}
      />

      {/* Glassmorphism overlay */}
      {/* <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]" style={{ zIndex: 2 }}></div> */}

      {/* Main Content */}
      <div className="relative p-6 h-full flex flex-col" style={{ zIndex: 3 }}>
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-4"
        >
          <div className="flex items-center gap-3">
            <AnimatedWeatherIcon
              condition={weatherData?.condition || 'clouds'}
              size={32}
              temperature={weatherData?.temperature}
              className="text-blue-400"
            />
            <div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                VIT Bhopal Forecast
              </span>
              <p className="text-xs text-white/60">{getCurrentTime()}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={handleRefresh}
              disabled={loading}
              className="p-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-xl border border-white/20 transition-all duration-200 disabled:opacity-50"
              title="Refresh weather data"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>

            {filteredAlerts.length > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-6 h-6 bg-gradient-to-r from-orange-400 to-red-400 rounded-full flex items-center justify-center shadow-lg"
              >
                <span className="text-xs text-white font-bold">{filteredAlerts.length}</span>
              </motion.div>
            )}

            <CompactLocationSearch
              onLocationSelect={handleLocationSelect}
              currentLocation={selectedLocation}
            />
          </div>
        </motion.header>

        {/* Location Error */}
        {locationError && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-4 p-3 bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 rounded-xl backdrop-blur-md"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-orange-100 text-sm">Location Access Required</h4>
                <p className="text-xs text-orange-200/80 mt-1">{locationError}</p>
                <button
                  onClick={refetch}
                  className="mt-2 px-3 py-1 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white text-xs rounded-lg transition-all duration-200 shadow-lg"
                >
                  Try Again
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Weather Alerts */}
        {filteredAlerts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-4"
          >
            <WeatherAlerts alerts={filteredAlerts} onDismiss={handleDismissAlert} />
          </motion.div>
        )}

        {/* Main Content - Perfect 2x2 Flexbox Layout */}
        <div className="flex-1 flex flex-col gap-4 min-h-0 max-h-full overflow-hidden">

          {/* Top Row */}
          <div className="flex-1 flex gap-4 min-h-0">

            {/* Section 1: Top Left - Weather Info & Temperature */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex-1 bg-transparent p-6 flex flex-col justify-center"

            >
              <div className="text-center">
                <motion.h1
                  className="text-6xl font-light mb-2 capitalize text-white drop-shadow-2xl"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {weatherData?.description || 'Loading...'}
                </motion.h1>
                <motion.p
                  className="text-10lg text-white/90 mb-4 drop-shadow-lg"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  {weatherData ? weatherData.location : 'Getting weather data...'}
                </motion.p>

                <div className="flex items-center justify-center gap-6 mb-6">
                  <div className="text-white drop-shadow-2xl text-8xl font-extralight" style={{ textShadow: '0 0 20px rgba(0,0,0,0.8), 0 0 40px rgba(0,0,0,0.6)' }}>
                    {weatherData ? `${weatherData.temperature}°` : '--°'}
                  </div>

                  {weatherData && (
                    <AnimatedWeatherIcon
                      condition={weatherData.condition}
                      size={100}
                      temperature={weatherData.temperature}
                      className="drop-shadow-2xl filter brightness-110"
                    />
                  )}
                </div>

                    <div className="flex items-center justify-center gap-6 text-white/70">
                      <div className="flex items-center gap-2">
                        <Droplets className="w-4 h-4" />
                        <span>Humidity: {weatherData?.humidity || '--'}%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Wind className="w-4 h-4" />
                        <span>Wind: {weatherData?.windSpeed || '--'} km/h</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Eye className="w-4 h-4" />
                        <span>Visibility: {weatherData?.visibility || '--'} km</span>
                      </div>
                    </div>

              </div>
            </motion.div>

            {/* Section 2: Top Right - 24-Hour Forecast */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="flex-1 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl overflow-hidden"
            >
              <Enhanced24HourChart hourlyData={hourlyForecast} />
            </motion.div>

          </div>

          {/* Bottom Row */}
          <div className="flex-1 flex gap-4 min-h-0">

            {/* Section 3: Bottom Left - Lottie Weather Animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex-1 bg-transparent p-6 flex flex-col justify-center"

            >
              {weatherData && (
                <AnimatedWeatherBackground
                  weatherData={weatherData}
                  className="w-full h-full"
                />
              )}
            </motion.div>

            {/* Section 4: Bottom Right - 7-Day Forecast */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="flex-1 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl overflow-hidden"
            >
              <SevenDayForecast />
            </motion.div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default WeatherDashboard;