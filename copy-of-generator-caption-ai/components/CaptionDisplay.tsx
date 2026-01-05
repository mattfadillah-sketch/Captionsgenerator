
import React, { useState } from 'react';
import { ClipboardIcon, CheckIcon } from './Icons';

interface CaptionDisplayProps {
  captions: string[];
}

const CaptionDisplay: React.FC<CaptionDisplayProps> = ({ captions }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-lg font-semibold text-gray-300">Saran Caption:</h3>
      <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
        {captions.map((caption, index) => (
          <div key={index} className="bg-gray-800 p-4 rounded-lg flex justify-between items-center group transition-all duration-300 hover:bg-gray-700/50">
            <p className="text-gray-300 flex-1 pr-4">{caption}</p>
            <button
              onClick={() => handleCopy(caption, index)}
              className="p-2 rounded-full bg-gray-900 text-gray-400 hover:bg-indigo-600 hover:text-white transition-all duration-200 opacity-50 group-hover:opacity-100"
              title="Salin Caption"
            >
              {copiedIndex === index ? (
                <CheckIcon className="w-5 h-5 text-green-400" />
              ) : (
                <ClipboardIcon className="w-5 h-5" />
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CaptionDisplay;
