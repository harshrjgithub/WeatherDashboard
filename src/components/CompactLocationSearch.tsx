import React, { useState, useRef, useEffect } from 'react';
import { Search, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { locationService, type SearchLocation } from '../services/locationService';

interface CompactLocationSearchProps {
  onLocationSelect: (location: SearchLocation) => void;
  currentLocation?: SearchLocation | null;
}

const CompactLocationSearch: React.FC<CompactLocationSearchProps> = ({
  onLocationSelect,
  currentLocation
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchLocation[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const searchLocations = async () => {
      if (query.length < 2) {
        setResults([]);
        return;
      }

      setLoading(true);
      try {
        const locations = await locationService.searchLocations(query);
        setResults(locations.slice(0, 5));
      } catch (error) {
        console.error('Search error:', error);
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(searchLocations, 300);
    return () => clearTimeout(timeoutId);
  }, [query]);

  const handleLocationClick = (location: SearchLocation) => {
    onLocationSelect(location);
    setQuery('');
    setResults([]);
    setIsOpen(false);
  };

  return (
    <div ref={searchRef} className="relative">
      <div className="flex items-center gap-2">
        {/* Current location indicator */}
        {currentLocation && (
          <div className="hidden sm:flex items-center gap-1 text-xs text-white/60">
            <MapPin className="w-3 h-3" />
            <span className="max-w-32 truncate">{currentLocation.name}</span>
          </div>
        )}
        
        {/* Search button/input */}
        <motion.div
          className="relative"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-lg border border-white/20 transition-all duration-200"
          >
            <Search className="w-4 h-4 text-white/80" />
          </button>
          
          {/* Expandable search input */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 240, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 top-0 bg-white/10 backdrop-blur-md rounded-lg border border-white/20 overflow-hidden"
              >
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search location..."
                  className="w-full px-4 py-2 bg-transparent text-white placeholder-white/50 outline-none text-sm"
                  autoFocus
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Search results dropdown */}
      <AnimatePresence>
        {isOpen && (query.length >= 2 || results.length > 0) && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute right-0 top-full mt-2 w-80 bg-black/80 backdrop-blur-md rounded-lg border border-white/20 shadow-2xl z-50 max-h-64 overflow-y-auto"
          >
            {loading ? (
              <div className="p-4 text-center text-white/60 text-sm">
                Searching...
              </div>
            ) : results.length > 0 ? (
              <div className="py-2">
                {results.map((location) => (
                  <button
                    key={`${location.lat}-${location.lon}`}
                    onClick={() => handleLocationClick(location)}
                    className="w-full px-4 py-3 text-left hover:bg-white/10 transition-colors duration-150 group"
                  >
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="font-medium text-white group-hover:text-blue-300 transition-colors text-sm">
                          {location.name}
                        </div>
                        <div className="text-xs text-white/60 truncate">
                          {location.displayName}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : query.length >= 2 ? (
              <div className="p-4 text-center text-white/60 text-sm">
                No locations found
              </div>
            ) : null}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CompactLocationSearch;