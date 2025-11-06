import React, { useState, useEffect, useMemo } from 'react';
import { CalculatorSchema } from '../types.ts';

interface CalculatorProps {
  schema: CalculatorSchema;
}

const Calculator: React.FC<CalculatorProps> = ({ schema }) => {
  const initialInputState = useMemo(() => 
    schema.inputs.reduce((acc, input) => {
      acc[input.name] = '';
      return acc;
    }, {} as Record<string, string>),
    [schema.inputs]
  );

  const [inputValues, setInputValues] = useState<Record<string, string>>(initialInputState);
  const [results, setResults] = useState<Record<string, number | null>>({});

  useEffect(() => {
    setInputValues(initialInputState);
    setResults({});
  }, [schema, initialInputState]);

  const handleInputChange = (name: string, value: string) => {
    setInputValues(prev => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    const numericInputs = Object.entries(inputValues).reduce((acc, [key, value]) => {
      const num = parseFloat(value);
      acc[key] = isNaN(num) ? null : num;
      return acc;
    }, {} as Record<string, number | null>);

    const allInputsValid = Object.values(numericInputs).every(val => val !== null && isFinite(val));

    if (allInputsValid) {
      const newResults = schema.outputs.reduce((acc, output) => {
        try {
          const argNames = schema.inputs.map(input => input.name);
          const argValues = argNames.map(name => numericInputs[name]);
          
          // Safer evaluation than eval()
          const calculatorFunction = new Function(...argNames, `return ${output.formula}`);
          const result = calculatorFunction(...argValues);

          if (typeof result === 'number' && isFinite(result)) {
            acc[output.name] = parseFloat(result.toFixed(output.precision));
          } else {
            acc[output.name] = null;
          }
        } catch (error) {
          // Fix: The 'error' in a catch block is of type 'unknown'. This change safely
          // extracts a message for logging to prevent a type error.
          const message = error instanceof Error ? error.message : String(error);
          console.error(`Error calculating formula for ${output.name}:`, message);
          acc[output.name] = null;
        }
        return acc;
      }, {} as Record<string, number | null>);
      setResults(newResults);
    } else {
      setResults({});
    }
  }, [inputValues, schema]);

  return (
    <div className="bg-gray-800/50 p-6 md:p-8 rounded-xl border border-gray-700 shadow-2xl shadow-purple-900/20 w-full animate-fade-in">
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{schema.name}</h2>
      <p className="text-gray-400 mb-6">{schema.description}</p>
      
      <div className="space-y-4">
        {schema.inputs.map((input) => (
          <div key={input.name}>
            <label htmlFor={input.name} className="block text-sm font-medium text-gray-300 mb-1 text-left">{input.label}</label>
            <div className="relative">
              <input
                type="number"
                id={input.name}
                name={input.name}
                value={inputValues[input.name] || ''}
                onChange={(e) => handleInputChange(input.name, e.target.value)}
                placeholder={`Enter ${input.label.toLowerCase()}`}
                className="w-full pl-4 pr-16 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              />
              <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400">{input.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-gray-700 space-y-4">
        {schema.outputs.map((output) => (
          <div key={output.name} className="flex justify-between items-center bg-gray-900 p-4 rounded-lg">
            <span className="text-lg text-gray-300">{output.label}:</span>
            <span className="text-2xl font-bold text-purple-400">
              {results[output.name] !== undefined && results[output.name] !== null
                ? `${results[output.name]} ${output.unit}`
                : '-'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calculator;