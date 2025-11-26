import React from 'react';
import { Copy, Download, CheckCircle, AlertCircle } from 'lucide-react';

interface ActionButtonsProps {
  contentId: string; // The ID of the element to scrape text from (conceptually) or we pass the text directly
  rawText: string;
  fileName: string;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({ rawText, fileName }) => {
  const [copyStatus, setCopyStatus] = React.useState<'idle' | 'success' | 'error'>('idle');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rawText);
      setCopyStatus('success');
      setTimeout(() => setCopyStatus('idle'), 2000);
    } catch (err) {
      setCopyStatus('error');
      setTimeout(() => setCopyStatus('idle'), 2000);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([rawText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-6 border-t border-gray-200">
      <button
        onClick={handleCopy}
        className={`flex-1 flex items-center justify-center gap-2 font-bold py-3 px-6 rounded-lg shadow-sm transition-all duration-300 ${
          copyStatus === 'success' 
            ? 'bg-green-600 text-white' 
            : copyStatus === 'error'
            ? 'bg-red-600 text-white'
            : 'bg-indigo-600 hover:bg-indigo-700 text-white'
        }`}
      >
        {copyStatus === 'success' ? (
          <>
            <CheckCircle size={20} /> Скопійовано!
          </>
        ) : copyStatus === 'error' ? (
          <>
            <AlertCircle size={20} /> Помилка
          </>
        ) : (
          <>
            <Copy size={20} /> Копіювати текст
          </>
        )}
      </button>

      <button
        onClick={handleDownload}
        className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-indigo-600 font-bold py-3 px-6 rounded-lg shadow-sm border border-indigo-200 transition-all duration-300"
      >
        <Download size={20} /> Завантажити (.txt)
      </button>
    </div>
  );
};