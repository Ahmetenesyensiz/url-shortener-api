import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { urlService } from '../services/urlService';
import Navbar from '../components/Navbar';
import UrlCard from '../components/UrlCard';

const DashboardPage = () => {
  const [formData, setFormData] = useState({
    originalUrl: '',
    customShortCode: '',
    expiresAt: '',
  });
  const [error, setError] = useState('');
  const queryClient = useQueryClient();

  const { data: urls, isLoading } = useQuery({
    queryKey: ['urls'],
    queryFn: urlService.getUserUrls,
  });

  const createMutation = useMutation({
    mutationFn: urlService.createShortUrl,
    onSuccess: () => {
      queryClient.invalidateQueries(['urls']);
      setFormData({ originalUrl: '', customShortCode: '', expiresAt: '' });
      setError('');
    },
    onError: (err) => {
      setError(err.response?.data?.message || 'Failed to create short URL');
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      originalUrl: formData.originalUrl,
      customShortCode: formData.customShortCode || null,
      expiresAt: formData.expiresAt || null,
    };
    createMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

          {/* Create URL Form */}
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 mb-8">
            <h2 className="text-xl font-semibold mb-4">Create Short URL</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Original URL *
                </label>
                <input
                  type="url"
                  value={formData.originalUrl}
                  onChange={(e) => setFormData({ ...formData, originalUrl: e.target.value })}
                  required
                  placeholder="https://example.com/very-long-url"
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-primary transition"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Custom Short Code (optional)
                  </label>
                  <input
                    type="text"
                    value={formData.customShortCode}
                    onChange={(e) => setFormData({ ...formData, customShortCode: e.target.value })}
                    placeholder="my-custom-code"
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-primary transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Expires At (optional)
                  </label>
                  <input
                    type="datetime-local"
                    value={formData.expiresAt}
                    onChange={(e) => setFormData({ ...formData, expiresAt: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-primary transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={createMutation.isPending}
                className="w-full py-3 bg-primary hover:bg-blue-600 rounded-lg font-semibold transition disabled:opacity-50"
              >
                {createMutation.isPending ? 'Creating...' : 'Create Short URL'}
              </button>
            </form>
          </div>

          {/* URLs List */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Your URLs</h2>
            
            {isLoading ? (
              <div className="text-center py-8 text-slate-400">Loading...</div>
            ) : urls && urls.length > 0 ? (
              <div className="space-y-4">
                {urls.map((url) => (
                  <UrlCard key={url.id} url={url} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-slate-800 rounded-lg border border-slate-700">
                <p className="text-slate-400">No URLs yet. Create your first one above!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
