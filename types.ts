
export interface CalculatorInput {
  name: string;
  label: string;
  unit: string;
  type: 'number' | 'text';
}

export interface CalculatorOutput {
  name: string;
  label: string;
  unit: string;
  formula: string;
  precision: number;
}

export interface CalculatorSchema {
  name: string;
  description: string;
  inputs: CalculatorInput[];
  outputs: CalculatorOutput[];
}
