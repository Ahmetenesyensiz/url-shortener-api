import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { urlService } from '../services/urlService';

const UrlCard = ({ url }) => {
  const [copied, setCopied] = useState(false);
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: urlService.deleteUrl,
    onSuccess: () => {
      queryClient.invalidateQueries(['urls']);
    },
  });

  const handleCopy = () => {
    navigator.clipboard.writeText(url.shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this URL?')) {
      deleteMutation.mutate(url.id);
    }
  };

  return (
    <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 hover:border-primary transition">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-primary font-mono font-semibold">
              {url.shortCode}
            </span>
            <span className="text-slate-500 text-sm">
              {url.clickCount} clicks
            </span>
          </div>
          
          <p className="text-slate-300 text-sm mb-3 break-all">
            {url.originalUrl}
          </p>

          <div className="flex items-center gap-2">
            <input
              type="text"
              value={url.shortUrl}
              readOnly
              className="flex-1 bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-slate-300"
            />
            <button
              onClick={handleCopy}
              className="px-4 py-2 bg-primary hover:bg-blue-600 rounded transition text-sm"
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>

          <div className="mt-3 text-xs text-slate-500">
            Created: {new Date(url.createdAt).toLocaleDateString()}
            {url.expiresAt && (
              <span className="ml-3">
                Expires: {new Date(url.expiresAt).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>

        <button
          onClick={handleDelete}
          disabled={deleteMutation.isPending}
          className="ml-4 text-red-500 hover:text-red-400 transition"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default UrlCard;
