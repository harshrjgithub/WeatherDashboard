import React, { useState, useEffect } from 'react';
import Lottie from 'lottie-react';

const LottieTest: React.FC = () => {
  const [rainData, setRainData] = useState<any>(null);
  const [sunnyData, setSunnyData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadAnimations = async () => {
      try {
        setLoading(true);
        
        // Load rain animation
        const rainResponse = await fetch('https://lottie.host/5840147f-37a2-4a78-b005-49a715a6e00e/NVwwHALA5S.json');
        if (rainResponse.ok) {
          const rainJson = await rainResponse.json();
          setRainData(rainJson);
          console.log('Rain animation loaded successfully');
        }
        
        // Load sunny animation
        const sunnyResponse = await fetch('https://lottie.host/202cb849-c2e5-458e-9bb3-f01ec7d76487/MsS9fH1lLh.json');
        if (sunnyResponse.ok) {
          const sunnyJson = await sunnyResponse.json();
          setSunnyData(sunnyJson);
          console.log('Sunny animation loaded successfully');
        }
        
        setLoading(false);
      } catch (err) {
        console.error('Failed to load animations:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
        setLoading(false);
      }
    };

    loadAnimations();
  }, []);

  if (loading) {
    return (
      <div className="p-8 text-center">
        <div className="text-white">Loading Lottie animations...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center">
        <div className="text-red-400">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8">
      <div className="text-white text-center mb-4">
        <h2 className="text-xl font-bold">Lottie Animation Test</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Rain Animation */}
        <div className="bg-black/20 rounded-lg p-4">
          <h3 className="text-white text-center mb-4">Rain Animation</h3>
          {rainData ? (
            <div className="w-full h-64">
              <Lottie
                animationData={rainData}
                loop={true}
                autoplay={true}
                style={{ width: '100%', height: '100%' }}
              />
            </div>
          ) : (
            <div className="text-white/60 text-center">Rain animation failed to load</div>
          )}
        </div>

        {/* Sunny Animation */}
        <div className="bg-black/20 rounded-lg p-4">
          <h3 className="text-white text-center mb-4">Sunny Animation</h3>
          {sunnyData ? (
            <div className="w-full h-64">
              <Lottie
                animationData={sunnyData}
                loop={true}
                autoplay={true}
                style={{ width: '100%', height: '100%' }}
              />
            </div>
          ) : (
            <div className="text-white/60 text-center">Sunny animation failed to load</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LottieTest;