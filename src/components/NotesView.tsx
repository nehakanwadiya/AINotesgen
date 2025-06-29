import React, { useState } from 'react';
import { Download, Share2, Copy, Search, Hash, BookOpen, Star, ChevronDown, ChevronRight } from 'lucide-react';
import { GeneratedNotes, NoteSection } from '../types';

interface NotesViewProps {
  notes: GeneratedNotes;
  fileName: string;
}

const SectionComponent: React.FC<{ section: NoteSection; level: number }> = ({ section, level }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const hasSubsections = section.subsections && section.subsections.length > 0;

  const headingClass = level === 0 
    ? 'text-xl font-bold text-gray-900' 
    : level === 1 
    ? 'text-lg font-semibold text-gray-800'
    : 'text-base font-medium text-gray-700';

  return (
    <div className={`${level > 0 ? 'ml-4' : ''} border-l-2 ${level === 0 ? 'border-blue-200' : 'border-gray-200'} pl-4`}>
      <div
        className={`flex items-center space-x-2 cursor-pointer hover:bg-gray-50 rounded-lg p-2 -ml-2 ${
          hasSubsections ? '' : 'cursor-default'
        }`}
        onClick={() => hasSubsections && setIsExpanded(!isExpanded)}
      >
        {hasSubsections && (
          isExpanded ? <ChevronDown className="w-4 h-4 text-gray-500" /> : <ChevronRight className="w-4 h-4 text-gray-500" />
        )}
        <h3 className={headingClass}>{section.title}</h3>
      </div>
      
      <div className="mt-2 mb-4">
        <p className="text-gray-700 leading-relaxed">{section.content}</p>
      </div>

      {hasSubsections && isExpanded && (
        <div className="space-y-4">
          {section.subsections!.map((subsection) => (
            <SectionComponent key={subsection.id} section={subsection} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

export const NotesView: React.FC<NotesViewProps> = ({ notes, fileName }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const handleDownload = () => {
    const content = `# ${notes.title}\n\n## Summary\n${notes.summary}\n\n${notes.sections.map(section => `## ${section.title}\n${section.content}\n`).join('\n')}`;
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${fileName.replace(/\.[^/.]+$/, "")}-notes.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopy = () => {
    const content = `${notes.title}\n\n${notes.summary}\n\n${notes.sections.map(section => `${section.title}\n${section.content}\n`).join('\n')}`;
    navigator.clipboard.writeText(content);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 mb-6">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{notes.title}</h1>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <span className="flex items-center space-x-1">
                  <BookOpen className="w-4 h-4" />
                  <span>{notes.sections.length} sections</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Star className="w-4 h-4" />
                  <span>{notes.keyPoints.length} key points</span>
                </span>
                <span>{notes.wordCount} words</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={handleCopy}
                className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors duration-200"
              >
                <Copy className="w-4 h-4" />
                <span className="hidden sm:inline">Copy</span>
              </button>
              <button
                className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors duration-200"
              >
                <Share2 className="w-4 h-4" />
                <span className="hidden sm:inline">Share</span>
              </button>
              <button
                onClick={handleDownload}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Download</span>
              </button>
            </div>
          </div>

          {/* Search and Tags */}
          <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search notes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              {notes.tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                  className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium transition-colors duration-200 ${
                    selectedTag === tag
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Hash className="w-3 h-3" />
                  <span>{tag}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3 flex items-center space-x-2">
            <BookOpen className="w-5 h-5 text-blue-600" />
            <span>Summary</span>
          </h2>
          <p className="text-gray-700 leading-relaxed bg-blue-50 rounded-lg p-4">
            {notes.summary}
          </p>
        </div>
      </div>

      {/* Key Points */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 mb-6">
        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
            <Star className="w-5 h-5 text-yellow-600" />
            <span>Key Points</span>
          </h2>
          <ul className="space-y-2">
            {notes.keyPoints.map((point, index) => (
              <li key={index} className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">
                  {index + 1}
                </div>
                <p className="text-gray-700 leading-relaxed">{point}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Sections */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200">
        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Detailed Notes</h2>
          <div className="space-y-6">
            {notes.sections.map((section) => (
              <SectionComponent key={section.id} section={section} level={0} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};