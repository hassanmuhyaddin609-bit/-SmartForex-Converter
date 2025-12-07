export interface Currency {
  code: string;
  name: string;
  flag: string;
}

export interface ConversionResult {
  amount: number;
  rate: number;
  from: string;
  to: string;
  timestamp: number;
}

export interface AdsterraConfig {
  key: string;
  format: string;
  height: number;
  width: number;
  params: Record<string, any>;
}