import { useState, useCallback } from 'react';
import { ProcessedFile, GeneratedNotes } from '../types';

// Simulated AI processing - replace with actual AI service integration
const simulateAIProcessing = async (file: File): Promise<GeneratedNotes> => {
  // Simulate processing time
  await new Promise(resolve => setTimeout(resolve, 3000 + Math.random() * 2000));
  
  const mockNotes: GeneratedNotes = {
    title: `Notes from ${file.name.replace(/\.[^/.]+$/, "")}`,
    summary: "This document covers key concepts and important information that has been structured into comprehensive notes for better understanding and retention.",
    sections: [
      {
        id: '1',
        title: 'Introduction & Overview',
        content: 'The document begins with foundational concepts and establishes the framework for understanding the main topics discussed throughout.',
        subsections: [
          {
            id: '1-1',
            title: 'Key Definitions',
            content: 'Important terms and concepts are defined to provide clarity and context for the following sections.'
          }
        ]
      },
      {
        id: '2',
        title: 'Main Content Analysis',
        content: 'The core material has been analyzed and structured to highlight the most important information, methodologies, and insights.',
        subsections: [
          {
            id: '2-1',
            title: 'Primary Concepts',
            content: 'Essential ideas and principles that form the backbone of the document\'s content.'
          },
          {
            id: '2-2',
            title: 'Supporting Evidence',
            content: 'Data, examples, and evidence that support the main arguments and concepts presented.'
          }
        ]
      },
      {
        id: '3',
        title: 'Conclusions & Takeaways',
        content: 'Summary of key findings, recommendations, and actionable insights derived from the document analysis.'
      }
    ],
    keyPoints: [
      'Document contains structured information suitable for note-taking',
      'Multiple sections with hierarchical organization identified',
      'Key concepts and supporting details extracted successfully',
      'Content optimized for learning and retention',
      'Actionable insights and conclusions highlighted'
    ],
    tags: ['analysis', 'structured-notes', 'key-concepts', 'summary'],
    wordCount: 847
  };
  
  return mockNotes;
};

export const useFileProcessor = () => {
  const [files, setFiles] = useState<ProcessedFile[]>([]);
  const [currentFile, setCurrentFile] = useState<ProcessedFile | null>(null);

  const processFile = useCallback(async (file: File) => {
    const newFile: ProcessedFile = {
      id: Date.now().toString(),
      name: file.name,
      size: file.size,
      type: file.type,
      uploadDate: new Date(),
      status: 'processing',
      progress: 0
    };

    setFiles(prev => [...prev, newFile]);
    setCurrentFile(newFile);

    // Simulate progress updates
    const progressInterval = setInterval(() => {
      setFiles(prev => prev.map(f => 
        f.id === newFile.id 
          ? { ...f, progress: Math.min(f.progress + Math.random() * 20, 95) }
          : f
      ));
    }, 500);

    try {
      const notes = await simulateAIProcessing(file);
      
      clearInterval(progressInterval);
      
      const completedFile: ProcessedFile = {
        ...newFile,
        status: 'completed',
        progress: 100,
        notes
      };

      setFiles(prev => prev.map(f => 
        f.id === newFile.id ? completedFile : f
      ));
      setCurrentFile(completedFile);
      
      return completedFile;
    } catch (error) {
      clearInterval(progressInterval);
      
      const failedFile: ProcessedFile = {
        ...newFile,
        status: 'failed',
        progress: 0
      };

      setFiles(prev => prev.map(f => 
        f.id === newFile.id ? failedFile : f
      ));
      setCurrentFile(failedFile);
      
      throw error;
    }
  }, []);

  const deleteFile = useCallback((fileId: string) => {
    setFiles(prev => prev.filter(f => f.id !== fileId));
    if (currentFile?.id === fileId) {
      setCurrentFile(null);
    }
  }, [currentFile]);

  const clearHistory = useCallback(() => {
    setFiles([]);
    setCurrentFile(null);
  }, []);

  return {
    files,
    currentFile,
    processFile,
    deleteFile,
    clearHistory,
    setCurrentFile
  };
};