
import React, { useState, useCallback } from 'react';
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { analyzeProfile } from './services/geminiService';
import { fileToBase64 } from './utils/fileUtils';
import FileInput from './components/FileInput';
import AnalysisDisplay from './components/AnalysisDisplay';
import Loader from './components/Loader';
import { DocumentTextIcon, MicrophoneIcon, BriefcaseIcon } from './components/Icons';

const App: React.FC = () => {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [interviewTranscript, setInterviewTranscript] = useState<string>('');
  const [jobDescriptions, setJobDescriptions] = useState<string>('');

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = useCallback(async () => {
    if (!resumeFile && !interviewTranscript && !jobDescriptions) {
      setError('Please provide at least one input for analysis.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      let resumeImage: { mimeType: string; data: string } | null = null;
      if (resumeFile) {
        if (!resumeFile.type.startsWith('image/')) {
            throw new Error('Invalid file type for resume. Please upload an image file (e.g., PNG, JPG).');
        }
        const base64Data = await fileToBase64(resumeFile);
        resumeImage = { mimeType: resumeFile.type, data: base64Data };
      }

      const result = await analyzeProfile(resumeImage, interviewTranscript, jobDescriptions);
      setAnalysisResult(result);
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(`Analysis failed: ${e.message}`);
      } else {
        setError('An unknown error occurred during analysis.');
      }
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [resumeFile, interviewTranscript, jobDescriptions]);

  const canAnalyze = (resumeFile || interviewTranscript || jobDescriptions) && !isLoading;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">
            Senior Career Strategist
          </h1>
          <p className="mt-4 text-lg text-gray-400 max-w-3xl mx-auto">
            Upload your resume, interview transcript, and job descriptions to receive AI-powered feedback and elevate your professional profile.
          </p>
        </header>

        <div className="max-w-4xl mx-auto bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-lg p-6 md:p-8 border border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
            {/* Inputs Section */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                 <div className="flex-shrink-0 w-8 h-8 bg-blue-900/50 rounded-lg flex items-center justify-center border border-blue-700">
                    <DocumentTextIcon className="w-5 h-5 text-blue-400" />
                 </div>
                <FileInput
                  label="1. Resume Analysis (Vision)"
                  onFileChange={setResumeFile}
                  acceptedMimeTypes="image/png, image/jpeg, image/webp"
                  description="Upload an image of your resume for ATS compatibility and formatting analysis."
                />
              </div>

              <div className="flex items-start space-x-4">
                 <div className="flex-shrink-0 w-8 h-8 bg-purple-900/50 rounded-lg flex items-center justify-center border border-purple-700">
                    <MicrophoneIcon className="w-5 h-5 text-purple-400" />
                 </div>
                <div className="flex-grow">
                  <label htmlFor="interview-transcript" className="block text-lg font-semibold text-gray-200">2. Interview Coaching (Speech)</label>
                  <p className="text-sm text-gray-400 mb-2">Paste your interview practice transcript to analyze tone, confidence, and STAR method usage.</p>
                  <textarea
                    id="interview-transcript"
                    rows={6}
                    value={interviewTranscript}
                    onChange={(e) => setInterviewTranscript(e.target.value)}
                    placeholder="E.g., 'Interviewer: Tell me about a time you faced a challenge...' "
                    className="w-full mt-1 p-3 bg-gray-900 border border-gray-700 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition duration-200 text-gray-300 placeholder-gray-500"
                  />
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-teal-900/50 rounded-lg flex items-center justify-center border border-teal-700">
                    <BriefcaseIcon className="w-5 h-5 text-teal-400" />
                 </div>
                <div className="flex-grow">
                  <label htmlFor="job-descriptions" className="block text-lg font-semibold text-gray-200">3. Job Matching (Context)</label>
                    <p className="text-sm text-gray-400 mb-2">Paste job descriptions to get tailored advice aligned with employer needs.</p>
                  <textarea
                    id="job-descriptions"
                    rows={6}
                    value={jobDescriptions}
                    onChange={(e) => setJobDescriptions(e.target.value)}
                    placeholder="Paste one or more job descriptions here..."
                    className="w-full mt-1 p-3 bg-gray-900 border border-gray-700 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition duration-200 text-gray-300 placeholder-gray-500"
                  />
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <button
              onClick={handleAnalyze}
              disabled={!canAnalyze}
              className={`px-8 py-3 text-lg font-semibold rounded-lg transition duration-300 ease-in-out transform hover:scale-105 ${
                canAnalyze
                  ? 'bg-gradient-to-r from-blue-500 to-teal-400 text-white shadow-lg hover:shadow-blue-500/50'
                  : 'bg-gray-700 text-gray-500 cursor-not-allowed'
              }`}
            >
              {isLoading ? 'Analyzing...' : 'Analyze My Profile'}
            </button>
          </div>
        </div>

        {/* Results Section */}
        <div className="mt-12 max-w-4xl mx-auto">
          {isLoading && <Loader />}
          {error && <div className="bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg text-center">{error}</div>}
          {analysisResult && <AnalysisDisplay analysisText={analysisResult} />}
        </div>
      </main>
    </div>
  );
};

export default App;
