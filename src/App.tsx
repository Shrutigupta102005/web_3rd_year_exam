import { useState, useEffect } from 'react';

interface Meme {
  id: string;
  name: string;
  url: string;
}

function App() {
  const [memes, setMemes] = useState<Meme[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.imgflip.com/get_memes')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setMemes(data.data.memes);
        }
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching memes:', error);
        setLoading(false);
      });
  }, []);

  const filteredMemes = memes.filter(meme =>
    meme.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-8">
          Meme Template Viewer
        </h1>

        <div className="mb-8">
          <input
            type="text"
            placeholder="Search memes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">Loading memes...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredMemes.map((meme) => (
              <div
                key={meme.id}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
              >
                <img
                  src={meme.url}
                  alt={meme.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-4">
                  <p className="text-sm font-medium text-gray-900 line-clamp-2">
                    {meme.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && filteredMemes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No memes found</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
