
import React, { useState, useEffect, useCallback } from 'react';
import { generateCalculatorSchema } from '../services/geminiService.ts';
import { CalculatorSchema } from '../types.ts';
import Calculator from './Calculator.tsx';
import useSpeechRecognition from '../hooks/useSpeechRecognition.ts';
import { MicIcon, SearchIcon, SparklesIcon } from './icons/Icons.tsx';
import AdBanner from './AdBanner.tsx';

const HomePage: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [calculatorSchema, setCalculatorSchema] = useState<CalculatorSchema | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showIntro, setShowIntro] = useState(true);

  const handleTranscriptChange = useCallback((transcript: string) => {
    setPrompt(prev => prev + transcript);
  }, []);

  const { isListening, startListening, stopListening, isSupported, error: speechError } = useSpeechRecognition(handleTranscriptChange);

  useEffect(() => {
    if (speechError) {
      setError(`Speech recognition error: ${speechError}`);
    }
  }, [speechError]);
  
  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!prompt.trim()) return;

    setIsLoading(true);
    setError(null);
    setCalculatorSchema(null);
    setShowIntro(false);

    try {
      const schema = await generateCalculatorSchema(prompt);
      setCalculatorSchema(schema);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVoiceClick = () => {
    if (isListening) {
      stopListening();
      handleSubmit();
    } else {
      setPrompt('');
      startListening();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center text-center">
      <AdBanner containerId="gtm-ad-container-top" />

      <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-2 tracking-tight">
        Universal Cal <span className="text-purple-400">Ai</span>
      </h1>
      <p className="text-lg md:text-xl text-gray-300 mb-8">
        Any calculator, anywhere, anytime.
      </p>

      <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto mb-12">
        <div className="relative">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., BMI calculator, mortgage interest, calorie counter..."
            className="w-full pl-5 pr-24 py-4 bg-gray-800 border-2 border-transparent focus:border-purple-500 rounded-full text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 transition-all duration-300"
            disabled={isLoading}
          />
          <div className="absolute inset-y-0 right-0 flex items-center pr-2">
            {isSupported && (
                 <button type="button" onClick={handleVoiceClick} className={`p-2 rounded-full transition-colors duration-300 ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-700 hover:bg-gray-600 text-gray-300'}`} disabled={isLoading}>
                    <MicIcon className="w-6 h-6" />
                </button>
            )}
            <button type="submit" className="ml-2 p-3 bg-purple-600 hover:bg-purple-700 rounded-full text-white transition-colors duration-300 disabled:bg-gray-500" disabled={isLoading}>
              <SearchIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </form>
      
      <div className="w-full max-w-2xl mx-auto min-h-[300px]">
        {isLoading && (
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-400"></div>
            <p className="text-gray-300">Generating your calculator...</p>
          </div>
        )}
        {error && <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg">{error}</div>}
        
        {showIntro && !calculatorSchema && (
            <div className="text-left bg-gray-800/50 p-6 rounded-lg border border-gray-700">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center"><SparklesIcon className="w-6 h-6 mr-2 text-purple-400" />How It Works</h2>
                <p className="text-gray-300 mb-2">Simply type or say what you want to calculate. Our AI will instantly build the right tool for you.</p>
                <ul className="list-disc list-inside text-gray-400 space-y-1">
                    <li>Type <span className="font-mono bg-gray-700 px-1 rounded">"BMI calculator"</span> to get a Body Mass Index calculator.</li>
                    <li>Ask for <span className="font-mono bg-gray-700 px-1 rounded">"A calculator for a 15% tip on a $50 bill"</span> for a quick tip calculation.</li>
                    <li>Try <span className="font-mono bg-gray-700 px-1 rounded">"Daily calorie needs for a 30 year old male"</span> for a more complex BMR calculator.</li>
                </ul>
            </div>
        )}

        {calculatorSchema && (
          <Calculator schema={calculatorSchema} />
        )}
      </div>

      <AdBanner containerId="gtm-ad-container-bottom" />
    </div>
  );
};

export default HomePage;