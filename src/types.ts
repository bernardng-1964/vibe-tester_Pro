export type AssetCategory = 'Indices' | 'Stocks' | 'Crypto' | 'Forex' | 'Futures' | 'Bonds';

export interface PricePoint {
  time: string;
  price: number;
  volume?: number;
  open?: number;
  high?: number;
  low?: number;
  close?: number;
}

export interface MarketItem {
  id: string;
  symbol: string;
  name: string;
  category: AssetCategory;
  badgeNumber?: string; // e.g., "500", "100", "30"
  badgeColor?: string; // e.g., "#F23645", "#0099C6"
  price: number;
  change: number; // absolute change
  changePercent: number; // percentage change
  high: number;
  low: number;
  open: number;
  volume: string;
  marketCap?: string;
  peRatio?: string;
  rating?: 'Strong Buy' | 'Buy' | 'Neutral' | 'Sell' | 'Strong Sell';
  sparkline: number[];
  historical: {
    '1D': PricePoint[];
    '1W': PricePoint[];
    '1M': PricePoint[];
    '3M': PricePoint[];
    '1Y': PricePoint[];
    'ALL': PricePoint[];
  };
  description?: string;
}

export interface MarketNewsItem {
  id: string;
  title: string;
  source: string;
  time: string;
  category: string;
  sentiment: 'bullish' | 'bearish' | 'neutral';
  readTime: string;
  url?: string;
  relatedSymbol?: string;
}

export interface UserOrder {
  id: string;
  symbol: string;
  type: 'BUY' | 'SELL';
  amount: number;
  price: number;
  date: string;
  status: 'EXECUTED' | 'PENDING';
}

export interface UserAlert {
  id: string;
  symbol: string;
  targetPrice: number;
  condition: 'ABOVE' | 'BELOW';
  createdAt: string;
  active: boolean;
}
