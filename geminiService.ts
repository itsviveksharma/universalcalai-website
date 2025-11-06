
import { GoogleGenAI, Type } from "@google/genai";
import { CalculatorSchema } from '../types.ts';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const schema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING, description: 'The name of the calculator (e.g., "BMI Calculator").' },
    description: { type: Type.STRING, description: 'A brief, user-friendly description of what the calculator does.' },
    inputs: {
      type: Type.ARRAY,
      description: 'An array of input fields required for the calculation.',
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: 'A programmatic name for the input (camelCase, e.g., "bodyWeight").' },
          label: { type: Type.STRING, description: 'The user-facing label for the input field (e.g., "Body Weight").' },
          unit: { type: Type.STRING, description: 'The unit of measurement for the input (e.g., "kg", "cm", "USD").' },
          type: { type: Type.STRING, description: 'The type of the input, should be "number".' },
        },
        required: ['name', 'label', 'unit', 'type'],
      },
    },
    outputs: {
      type: Type.ARRAY,
      description: 'An array of output fields displaying the results.',
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: 'A programmatic name for the output (camelCase, e.g., "bmiResult").' },
          label: { type: Type.STRING, description: 'The user-facing label for the result (e.g., "Your BMI").' },
          unit: { type: Type.STRING, description: 'The unit of measurement for the output. Can be empty.' },
          formula: { type: Type.STRING, description: 'The mathematical formula to calculate the output. Use only the `name` properties from the inputs array as variables. Use standard operators: +, -, *, /, and parentheses (). Example: "weight / ((height / 100) * (height / 100))".' },
          precision: { type: Type.INTEGER, description: 'The number of decimal places for the result.' },
        },
        required: ['name', 'label', 'unit', 'formula', 'precision'],
      },
    },
  },
  required: ['name', 'description', 'inputs', 'outputs'],
};


export const generateCalculatorSchema = async (prompt: string): Promise<CalculatorSchema> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a calculator based on the following user request: "${prompt}". Please adhere strictly to the provided JSON schema. The formula should be a valid mathematical expression using only the input names, numbers, and standard operators (+, -, *, /, ()).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      },
    });

    const jsonString = response.text;
    const parsedJson = JSON.parse(jsonString);
    
    // Basic validation to ensure the parsed object matches the schema structure
    if (
      !parsedJson.name ||
      !parsedJson.description ||
      !Array.isArray(parsedJson.inputs) ||
      !Array.isArray(parsedJson.outputs)
    ) {
      throw new Error("Invalid schema received from AI.");
    }

    return parsedJson as CalculatorSchema;

  } catch (error) {
    console.error("Error generating calculator schema:", error);
    throw new Error("Could not generate the calculator. Please try a different query.");
  }
};