import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { urlService } from '../services/urlService';
import Navbar from '../components/Navbar';

const AnalyticsPage = () => {
  const [selectedUrlId, setSelectedUrlId] = useState('');

  const { data: urls } = useQuery({
    queryKey: ['urls'],
    queryFn: urlService.getUserUrls,
  });

  const { data: urlDetails, isLoading } = useQuery({
    queryKey: ['url', selectedUrlId],
    queryFn: () => urlService.getUrlDetails(selectedUrlId),
    enabled: !!selectedUrlId,
  });

  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Analytics</h1>

          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 mb-8">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Select URL
            </label>
            <select
              value={selectedUrlId}
              onChange={(e) => setSelectedUrlId(e.target.value)}
              className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-primary transition"
            >
              <option value="">Choose a URL to view analytics</option>
              {urls?.map((url) => (
                <option key={url.id} value={url.id}>
                  {url.shortCode} - {url.originalUrl.substring(0, 50)}...
                </option>
              ))}
            </select>
          </div>

          {isLoading && (
            <div className="text-center py-8 text-slate-400">Loading analytics...</div>
          )}

          {urlDetails && (
            <div className="space-y-6">
              <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
                <h2 className="text-xl font-semibold mb-4">URL Details</h2>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Short Code:</span>
                    <span className="font-mono text-primary">{urlDetails.shortCode}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-slate-400">Original URL:</span>
                    <span className="text-slate-300 truncate ml-4 max-w-md">
                      {urlDetails.originalUrl}
                    </span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-slate-400">Total Clicks:</span>
                    <span className="text-2xl font-bold text-primary">
                      {urlDetails.clickCount}
                    </span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-slate-400">Created:</span>
                    <span className="text-slate-300">
                      {new Date(urlDetails.createdAt).toLocaleString()}
                    </span>
                  </div>
                  
                  {urlDetails.expiresAt && (
                    <div className="flex justify-between">
                      <span className="text-slate-400">Expires:</span>
                      <span className="text-slate-300">
                        {new Date(urlDetails.expiresAt).toLocaleString()}
                      </span>
                    </div>
                  )}
                  
                  <div className="flex justify-between">
                    <span className="text-slate-400">Status:</span>
                    <span className={urlDetails.active ? 'text-green-500' : 'text-red-500'}>
                      {urlDetails.active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
                <h2 className="text-xl font-semibold mb-4">Share URL</h2>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={urlDetails.shortUrl}
                    readOnly
                    className="flex-1 px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg"
                  />
                  <button
                    onClick={() => navigator.clipboard.writeText(urlDetails.shortUrl)}
                    className="px-6 py-3 bg-primary hover:bg-blue-600 rounded-lg transition"
                  >
                    Copy
                  </button>
                </div>
              </div>
            </div>
          )}

          {!selectedUrlId && !isLoading && (
            <div className="text-center py-12 bg-slate-800 rounded-lg border border-slate-700">
              <p className="text-slate-400">Select a URL to view its analytics</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
