import React from 'react';
import { LightBulbIcon, CheckCircleIcon, RocketLaunchIcon } from './Icons';

interface AnalysisDisplayProps {
  analysisText: string;
}

interface Section {
  title: string;
  // FIX: Use React.ReactElement to avoid "Cannot find namespace 'JSX'" error.
  icon: React.ReactElement;
  content: string;
  color: string;
}

const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ analysisText }) => {
  const sections = analysisText.split(/(?=💡|✅|🚀)/g).filter(s => s.trim() !== '');

  const parsedSections: Section[] = sections.map(sectionText => {
    if (sectionText.startsWith('💡')) {
      return {
        title: 'Key Observations',
        icon: <LightBulbIcon className="w-6 h-6" />,
        content: sectionText.replace(/💡\s*\*\*Key Observations\*\*/, '').trim(),
        color: 'yellow'
      };
    }
    if (sectionText.startsWith('✅')) {
      return {
        title: 'Strengths',
        icon: <CheckCircleIcon className="w-6 h-6" />,
        content: sectionText.replace(/✅\s*\*\*Strengths\*\*/, '').trim(),
        color: 'green'
      };
    }
    if (sectionText.startsWith('🚀')) {
      return {
        title: 'Action Items',
        icon: <RocketLaunchIcon className="w-6 h-6" />,
        content: sectionText.replace(/🚀\s*\*\*Action Items\*\*/, '').trim(),
        color: 'blue'
      };
    }
    return null;
  }).filter((s): s is Section => s !== null);

  if (parsedSections.length === 0) {
    return (
        <div className="bg-gray-800/50 border border-gray-700 p-6 rounded-lg shadow-lg">
             <h2 className="text-2xl font-bold mb-4 text-gray-200">Analysis Complete</h2>
             <div className="text-gray-300 whitespace-pre-wrap">{analysisText}</div>
        </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-center text-gray-200">Your Analysis is Ready</h2>
      {parsedSections.map((section, index) => (
        <div key={index} className={`bg-gray-800/50 border-l-4 p-6 rounded-r-lg shadow-md border-${section.color}-500`}>
          <div className="flex items-center mb-3">
            <span className={`text-${section.color}-400`}>{section.icon}</span>
            <h3 className={`ml-3 text-xl font-semibold text-${section.color}-400`}>{section.title}</h3>
          </div>
          <div className="prose prose-invert text-gray-300 whitespace-pre-wrap">
            {section.content}
          </div>
        </div>
      ))}
    </div>
  );
};

export default AnalysisDisplay;
