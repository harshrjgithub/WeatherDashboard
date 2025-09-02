export interface NewsArticle {
  id: string;
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  source: string;
  imageUrl?: string;
}

interface NewsOptions {
  apiKey?: string;
  q?: string;
  location?: string;
}

class NewsService {
  // Free tier: use http endpoint
  private readonly BASE_URL = 'http://api.mediastack.com/v1';

  async getLocationNews(
    latitude: number,
    longitude: number,
    options?: NewsOptions
  ): Promise<NewsArticle[]> {
    try {
      // Get location info for country/city
      const locationResponse = await fetch(
        `https://api.openweathermap.org/geo/1.0/reverse?lat=${latitude}&lon=${longitude}&limit=1&appid=a4138b895f333ca8ccb2a890434e74b6`
      );
      const locationData = await locationResponse.json();
      const country = locationData[0]?.country || 'US';
      const city = locationData[0]?.name || '';

      const apiKey = options?.apiKey;
      if (!apiKey) {
        console.error('No News API key provided!');
        return this.getMockNews(city, country);
      }

      // Step 1: Fetch news using country filter (most reliable)
      let url = `${this.BASE_URL}/news?access_key=${apiKey}&countries=${country.toLowerCase()}&languages=en&sort=published_desc&limit=10`;

      // Step 2: Add city-based keywords if city is present and not empty
      if (city) {
        url += `&keywords=${encodeURIComponent(city)}`;
      }

      // HTTP only (not HTTPS) for free tier
      console.log('Fetching from Mediastack:', url);

      let response = await fetch(url);
      let data = await response.json();
      let articles = Array.isArray(data.data) ? data.data : [];

      // If result is empty, fallback to country-only as keywords can be sparse
      if (!articles.length) {
        url = `${this.BASE_URL}/news?access_key=${apiKey}&countries=${country.toLowerCase()}&languages=en&sort=published_desc&limit=10`;
        response = await fetch(url);
        data = await response.json();
        articles = Array.isArray(data.data) ? data.data : [];
      }

      return (articles.slice(0, 5) as any[]).map((article, index) => ({
        id: `news-${index}`,
        title: article.title,
        description: article.description,
        url: article.url,
        publishedAt: article.published_at,
        source: article.source || '',
        imageUrl: article.image,
      }));
    } catch (error) {
      console.error('Error fetching location news:', error);
      return this.getMockNews('Your Location', 'Local');
    }
  }

  private getMockNews(city: string, country: string): NewsArticle[] {
    const currentDate = new Date();
    return [
      {
        id: '1',
        title: `Local Weather Update: ${city} Prepares for Weather Changes`,
        description: 'Meteorologists predict significant weather patterns affecting the region this week.',
        url: '#',
        publishedAt: currentDate.toISOString(),
        source: 'Local Weather Service',
        imageUrl: ''
      },
      // ... (add more mock articles if needed)
    ];
  }
}

export const newsService = new NewsService();
