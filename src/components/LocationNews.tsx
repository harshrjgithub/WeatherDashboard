import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Clock, MapPin } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { newsService, type NewsArticle } from '../services/newsService';

interface LocationNewsProps {
  latitude: number;
  longitude: number;
  location?: string;
}

const NEWS_API_KEY = '91f0e59a277e671ef9380c3ea402703f';

const LocationNews: React.FC<LocationNewsProps> = ({ latitude, longitude, location }) => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      try {
        // Pass the API key and location to your newsService
        const news = await newsService.getLocationNews(latitude, longitude, {
          apiKey: NEWS_API_KEY,
          q: 'weather OR storm OR flood OR cyclone OR rain OR alert OR warning',
          location: location,
        });
        // Filter for important weather alerts (if not already filtered by API)
        const filtered = news.filter((article: NewsArticle) =>
          /alert|warning|storm|flood|cyclone|rain|weather/i.test(article.title + ' ' + article.description)
        );
        setArticles(filtered);
      } catch (error) {
        console.error('Failed to fetch news:', error);
      } finally {
        setLoading(false);
      }
    };

    if (latitude && longitude) {
      fetchNews();
    }
  }, [latitude, longitude, location]);

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="flex gap-3">
              <div className="w-16 h-12 bg-white/20 rounded-lg"></div>
              <div className="flex-1 space-y-2">
                <div className="h-3 bg-white/20 rounded w-3/4"></div>
                <div className="h-2 bg-white/10 rounded w-1/2"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 mb-4">
        <MapPin className="w-4 h-4 text-white/60" />
        <span className="text-sm text-white/60">Local Weather Alerts</span>
      </div>
      {articles.length === 0 && (
        <div className="text-white/60 text-sm">No important weather alerts found for this location.</div>
      )}
      {articles.map((article, index) => (
        <motion.div
          key={article.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="group cursor-pointer"
          onClick={() => window.open(article.url, '_blank')}
        >
          <div className="flex gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors">
            {article.imageUrl && (
              <div className="flex-shrink-0 w-16 h-12 rounded-lg overflow-hidden">
                <ImageWithFallback
                  src={article.imageUrl}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-white/90 line-clamp-2 group-hover:text-white transition-colors">
                {article.title}
              </h4>
              <div className="flex items-center gap-3 mt-1 text-xs text-white/50">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {formatTimeAgo(article.publishedAt)}
                </span>
                <span>{article.source}</span>
                <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

// export default LocationNews;

export default LocationNews;