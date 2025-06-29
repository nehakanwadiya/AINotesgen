import React from 'react';
import { Brain, FileText, Clock, CheckCircle, XCircle } from 'lucide-react';
import { ProcessedFile } from '../types';

interface ProcessingViewProps {
  file: ProcessedFile;
  onViewNotes: () => void;
}

export const ProcessingView: React.FC<ProcessingViewProps> = ({ file, onViewNotes }) => {
  const getStatusIcon = () => {
    switch (file.status) {
      case 'processing':
        return <Brain className="w-8 h-8 text-blue-600 animate-pulse" />;
      case 'completed':
        return <CheckCircle className="w-8 h-8 text-green-600" />;
      case 'failed':
        return <XCircle className="w-8 h-8 text-red-600" />;
    }
  };

  const getStatusMessage = () => {
    switch (file.status) {
      case 'processing':
        return 'AI is analyzing your document and generating structured notes...';
      case 'completed':
        return 'Your notes are ready! The AI has successfully converted your document.';
      case 'failed':
        return 'Something went wrong during processing. Please try again.';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200">
        {/* Header */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0">
              {getStatusIcon()}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold text-gray-900 truncate">
                {file.name}
              </h3>
              <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                <span className="flex items-center space-x-1">
                  <FileText className="w-4 h-4" />
                  <span>{formatFileSize(file.size)}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{file.uploadDate.toLocaleTimeString()}</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Section */}
        <div className="p-6">
          <div className="text-center mb-6">
            <p className="text-gray-700 mb-4">{getStatusMessage()}</p>
            
            {file.status === 'processing' && (
              <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                <div
                  className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${file.progress}%` }}
                />
              </div>
            )}

            {file.status === 'processing' && (
              <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
                <Brain className="w-4 h-4 animate-pulse" />
                <span>Processing... {Math.round(file.progress)}% complete</span>
              </div>
            )}

            {file.status === 'completed' && file.notes && (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="bg-blue-50 rounded-lg p-3">
                    <div className="text-2xl font-bold text-blue-600">
                      {file.notes.sections.length}
                    </div>
                    <div className="text-xs text-blue-600 font-medium">Sections</div>
                  </div>
                  <div className="bg-green-50 rounded-lg p-3">
                    <div className="text-2xl font-bold text-green-600">
                      {file.notes.keyPoints.length}
                    </div>
                    <div className="text-xs text-green-600 font-medium">Key Points</div>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-3">
                    <div className="text-2xl font-bold text-purple-600">
                      {file.notes.wordCount}
                    </div>
                    <div className="text-xs text-purple-600 font-medium">Words</div>
                  </div>
                </div>

                <button
                  onClick={onViewNotes}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  View Generated Notes
                </button>
              </div>
            )}

            {file.status === 'failed' && (
              <button
                onClick={() => window.location.reload()}
                className="bg-red-600 text-white py-2 px-6 rounded-lg font-medium hover:bg-red-700 transition-colors duration-200"
              >
                Try Again
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};