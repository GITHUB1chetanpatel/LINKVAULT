import { useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { FiFile, FiFileText, FiCopy, FiCheck, FiUpload, FiClock, FiShield, FiZap } from 'react-icons/fi';

const Home = () => {
  const [activeTab, setActiveTab] = useState('text');
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showCopied, setShowCopied] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState('');

  const { register, handleSubmit, reset } = useForm();

  const onSubmitText = async (data) => {
    try {
      setIsLoading(true);
      const response = await axios.post('/api/content/text', {
        text: data.content,
        expiresIn: parseInt(data.expiresIn) || 600,
      });
      setResult(response.data.data);
      reset();
    } catch (err) {
      setError('Failed to upload text. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const onFileChange = async (e) => {
    if (!e.target.files?.[0]) return;
    
    const file = e.target.files[0];
    setUploadedFileName(file.name);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('expiresIn', '600');

    try {
      setIsLoading(true);
      const response = await axios.post('/api/content/file', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setResult(response.data.data);
      setUploadedFileName('');
    } catch (err) {
      setError('Failed to upload file. Please try again.');
      console.error(err);
      setUploadedFileName('');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files?.[0]) {
      const file = files[0];
      setUploadedFileName(file.name);
      const formData = new FormData();
      formData.append('file', file);
      formData.append('expiresIn', '600');

      try {
        setIsLoading(true);
        const response = await axios.post('/api/content/file', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
        setResult(response.data.data);
        setUploadedFileName('');
      } catch (err) {
        setError('Failed to upload file. Please try again.');
        console.error(err);
        setUploadedFileName('');
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mb-4">
            <FiShield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Share Your Content
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">
              Securely & Instantly
            </span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Upload files or text and generate secure shareable links that expire automatically
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <FiZap className="w-6 h-6 text-indigo-500 mb-2" />
            <h3 className="font-semibold text-gray-900">Instant Sharing</h3>
            <p className="text-sm text-gray-600">Generate links in seconds</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <FiClock className="w-6 h-6 text-purple-500 mb-2" />
            <h3 className="font-semibold text-gray-900">Auto-Expiry</h3>
            <p className="text-sm text-gray-600">Links expire automatically</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <FiShield className="w-6 h-6 text-green-500 mb-2" />
            <h3 className="font-semibold text-gray-900">Secure</h3>
            <p className="text-sm text-gray-600">Protected sharing</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8">
            {/* Tab Navigation */}
            <div className="flex mb-8 bg-gray-50 rounded-lg p-1">
              <button
                type="button"
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-md font-medium transition-all duration-200 ${
                  activeTab === 'text'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
                onClick={() => setActiveTab('text')}
              >
                <FiFileText className="w-4 h-4" />
                Text
              </button>
              <button
                type="button"
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-md font-medium transition-all duration-200 ${
                  activeTab === 'file'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
                onClick={() => setActiveTab('file')}
              >
                <FiFile className="w-4 h-4" />
                File
              </button>
            </div>

            {activeTab === 'text' ? (
              <form onSubmit={handleSubmit(onSubmitText)} className="space-y-6">
                <div>
                  <label htmlFor="content" className="block text-sm font-semibold text-gray-700 mb-2">
                    Your Text Content
                  </label>
                  <textarea
                    id="content"
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none transition-all duration-200"
                    placeholder="Enter the text you want to share securely..."
                    {...register('content', { required: true })}
                  />
                </div>
                
                <div className="w-full md:w-64">
                  <label htmlFor="expiresIn" className="block text-sm font-semibold text-gray-700 mb-2">
                    <FiClock className="inline w-4 h-4 mr-1" />
                    Expires in (seconds)
                  </label>
                  <input
                    type="number"
                    id="expiresIn"
                    min="60"
                    defaultValue="600"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                    {...register('expiresIn')}
                  />
                  <p className="mt-2 text-sm text-gray-500">Minimum: 60 seconds (Default: 10 minutes)</p>
                </div>
                
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-lg hover:from-indigo-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sharing...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center">
                      <FiFileText className="mr-2" />
                      Share Text
                    </span>
                  )}
                </button>
              </form>
            ) : (
              <div>
                <div
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
                    isDragging
                      ? 'border-indigo-500 bg-indigo-50'
                      : 'border-gray-300 hover:border-gray-400 bg-gray-50'
                  }`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <FiUpload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  
                  {uploadedFileName ? (
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-gray-900">
                        Selected: {uploadedFileName}
                      </p>
                      {isLoading && (
                        <div className="flex items-center justify-center">
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-indigo-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <span className="text-sm text-indigo-600">Uploading...</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div>
                        <label className="cursor-pointer">
                          <span className="mt-2 block text-sm font-medium text-gray-900">
                            <span className="text-indigo-600 hover:text-indigo-500">Click to upload</span> or drag and drop
                          </span>
                          <input
                            type="file"
                            className="sr-only"
                            onChange={onFileChange}
                            disabled={isLoading}
                          />
                        </label>
                        <p className="text-xs text-gray-500 mt-1">Files up to 10MB</p>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="mt-4 flex items-center justify-center space-x-2 text-sm text-gray-500">
                  <FiClock className="w-4 h-4" />
                  <span>Files will be deleted after 10 minutes</span>
                </div>
              </div>
          )}

            {error && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg animate-pulse">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-red-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  <span className="text-red-700 font-medium">{error}</span>
                </div>
              </div>
            )}

            {result && (
              <div className="mt-6 p-6 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-semibold text-green-800">Shareable link created!</p>
                    <p className="text-sm text-green-700">Your content is ready to share</p>
                  </div>
                </div>
                
                <div className="mt-4">
                  <div className="flex rounded-md shadow-sm">
                    <input
                      type="text"
                      readOnly
                      value={`http://localhost:5173/${result.url.split('/').pop()}`}
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-l-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(
                          `http://localhost:5173/${result.url.split('/').pop()}`
                        );
                        setShowCopied(true);
                        setTimeout(() => setShowCopied(false), 2000);
                      }}
                      className={`inline-flex items-center px-6 py-3 border border-l-0 rounded-r-lg font-medium text-white transition-all duration-200 ${
                        showCopied
                          ? 'bg-green-500 hover:bg-green-600'
                          : 'bg-indigo-500 hover:bg-indigo-600'
                      } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500`}
                    >
                      {showCopied ? (
                        <span className="flex items-center">
                          <FiCheck className="mr-2" />
                          Copied!
                        </span>
                      ) : (
                        <span className="flex items-center">
                          <FiCopy className="mr-2" />
                          Copy
                        </span>
                      )}
                    </button>
                  </div>
                  
                  <div className="mt-3 flex items-center text-sm text-gray-600">
                    <FiClock className="w-4 h-4 mr-1" />
                    <span>This link will expire in 10 minutes</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
