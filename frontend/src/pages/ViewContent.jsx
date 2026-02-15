import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiFile, FiFileText, FiCopy, FiCheck, FiDownload, FiClock, FiShield, FiArrowLeft, FiEye, FiHardDrive } from 'react-icons/fi';

const ViewContent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [content, setContent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCopied, setShowCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        console.log('Fetching content for ID:', id);
        const response = await axios.get(`/api/content/${id}/metadata`);
        console.log('Response:', response.data);
        setContent(response.data.data);
      } catch (err) {
        console.error('Error fetching content:', err);
        setError('Content not found or expired');
      } finally {
        setIsLoading(false);
      }
    };

    fetchContent();
  }, [id]);

  const handleDownload = () => {
    if (content?.type === 'file' && content?.filename) {
      setIsDownloading(true);
      const link = document.createElement('a');
      link.href = `/api/content/${id}`;
      link.download = content.originalname || 'download';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => setIsDownloading(false), 1000);
    }
  };

  const copyToClipboard = () => {
    if (content?.content) {
      navigator.clipboard.writeText(content.content);
      setShowCopied(true);
      setTimeout(() => setShowCopied(false), 2000);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mb-4">
            <svg className="animate-spin h-8 w-8 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Loading Content</h2>
          <p className="text-gray-600">Please wait while we retrieve your content...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center">
        <div className="max-w-md w-full mx-4">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
              <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Content Not Found</h2>
            <p className="text-gray-600 mb-6">The requested content could not be found or has expired.</p>
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-lg hover:from-indigo-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 transform hover:scale-105"
            >
              <FiArrowLeft className="mr-2" />
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!content) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors duration-200"
          >
            <FiArrowLeft className="mr-2" />
            Back to Home
          </button>
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header Bar */}
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  {content.type === 'text' ? (
                    <FiFileText className="w-8 h-8 text-white" />
                  ) : (
                    <FiFile className="w-8 h-8 text-white" />
                  )}
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">
                    {content.type === 'text' ? 'Text Content' : content.originalname}
                  </h1>
                  <p className="text-indigo-100 text-sm">
                    {content.type === 'text' ? 'Shared text message' : 'Shared file'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="flex items-center text-indigo-100 text-sm">
                    <FiClock className="w-4 h-4 mr-1" />
                    Expires: {content.expiresAt ? new Date(content.expiresAt).toLocaleString() : 'Soon'}
                  </div>
                  <div className="flex items-center text-indigo-100 text-sm mt-1">
                    <FiEye className="w-4 h-4 mr-1" />
                    Views: {content.downloadCount || 0}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Body */}
          <div className="p-8">
            {content.type === 'text' ? (
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Message Content</h3>
                    <button
                      onClick={copyToClipboard}
                      className={`inline-flex items-center px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                        showCopied
                          ? 'bg-green-100 text-green-700 hover:bg-green-200'
                          : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
                      }`}
                    >
                      {showCopied ? (
                        <>
                          <FiCheck className="mr-2" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <FiCopy className="mr-2" />
                          Copy Text
                        </>
                      )}
                    </button>
                  </div>
                  <div className="bg-white rounded-md p-4 border border-gray-300">
                    <pre className="whitespace-pre-wrap font-sans text-gray-800 leading-relaxed">{content.content}</pre>
                  </div>
                </div>
                
                <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                  <FiShield className="w-4 h-4" />
                  <span>Secure sharing with auto-expiration</span>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-full mb-6">
                    <FiHardDrive className="w-12 h-12 text-indigo-600" />
                  </div>
                  
                  <div className="space-y-2 mb-6">
                    <h3 className="text-xl font-bold text-gray-900">{content.originalname}</h3>
                    <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                      <span className="flex items-center">
                        <FiFile className="w-4 h-4 mr-1" />
                        {content.mimetype || 'Unknown type'}
                      </span>
                      <span className="flex items-center">
                        <FiHardDrive className="w-4 h-4 mr-1" />
                        {content.size ? `${(content.size / 1024).toFixed(1)} KB` : 'Unknown size'}
                      </span>
                    </div>
                    <div className="flex items-center justify-center text-sm text-gray-500">
                      <FiEye className="w-4 h-4 mr-1" />
                      Downloaded {content.downloadCount || 0} times
                    </div>
                  </div>
                  
                  <button
                    type="button"
                    onClick={handleDownload}
                    disabled={isDownloading}
                    className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-lg hover:from-indigo-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105"
                  >
                    {isDownloading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Downloading...
                      </>
                    ) : (
                      <>
                        <FiDownload className="mr-2" />
                        Download File
                      </>
                    )}
                  </button>
                </div>
                
                <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                  <FiShield className="w-4 h-4" />
                  <span>Secure file sharing with auto-expiration</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewContent;
