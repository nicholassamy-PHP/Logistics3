// ============================================================
// Google Sheets Integration Service
// ============================================================
// This service handles connecting to Google Sheets API to pull
// live financial data. For demo purposes, it falls back to
// local data when no API key is configured.
// ============================================================

import type { GoogleSheetsConfig } from '../types/financial';

const SHEETS_API_BASE = 'https://sheets.googleapis.com/v4/spreadsheets';

export interface SheetRange {
  range: string;
  values: string[][];
}

export class GoogleSheetsService {
  private config: GoogleSheetsConfig | null = null;
  private cache: Map<string, { data: SheetRange; timestamp: number }> = new Map();
  private cacheDuration = 5 * 60 * 1000; // 5 minutes

  configure(config: GoogleSheetsConfig) {
    this.config = config;
    this.cache.clear();
  }

  isConfigured(): boolean {
    return this.config !== null && !!this.config.apiKey && !!this.config.spreadsheetId;
  }

  async fetchRange(range: string): Promise<SheetRange | null> {
    if (!this.config) return null;

    // Check cache
    const cached = this.cache.get(range);
    if (cached && Date.now() - cached.timestamp < this.cacheDuration) {
      return cached.data;
    }

    try {
      const url = `${SHEETS_API_BASE}/${this.config.spreadsheetId}/values/${encodeURIComponent(range)}?key=${this.config.apiKey}`;
      const response = await fetch(url);

      if (!response.ok) {
        console.error(`Google Sheets API error: ${response.status} ${response.statusText}`);
        return null;
      }

      const data = await response.json();
      const result: SheetRange = {
        range: data.range,
        values: data.values || [],
      };

      this.cache.set(range, { data: result, timestamp: Date.now() });
      return result;
    } catch (error) {
      console.error('Failed to fetch from Google Sheets:', error);
      return null;
    }
  }

  async fetchMultipleRanges(ranges: string[]): Promise<Map<string, SheetRange>> {
    const results = new Map<string, SheetRange>();

    if (!this.config) return results;

    try {
      const rangeParams = ranges.map(r => `ranges=${encodeURIComponent(r)}`).join('&');
      const url = `${SHEETS_API_BASE}/${this.config.spreadsheetId}/values:batchGet?${rangeParams}&key=${this.config.apiKey}`;
      const response = await fetch(url);

      if (!response.ok) {
        console.error(`Google Sheets batch API error: ${response.status}`);
        return results;
      }

      const data = await response.json();
      if (data.valueRanges) {
        for (const vr of data.valueRanges) {
          const result: SheetRange = {
            range: vr.range,
            values: vr.values || [],
          };
          results.set(vr.range, result);
          this.cache.set(vr.range, { data: result, timestamp: Date.now() });
        }
      }
    } catch (error) {
      console.error('Failed to batch fetch from Google Sheets:', error);
    }

    return results;
  }

  clearCache() {
    this.cache.clear();
  }
}

// Singleton instance
export const sheetsService = new GoogleSheetsService();

// ── Data Parsing Utilities ───────────────────────────────────

export function parseNumber(value: string): number {
  if (!value) return 0;
  const cleaned = value.replace(/[$,()%]/g, '').trim();
  if (cleaned.startsWith('(') || value.includes('(')) {
    return -parseFloat(cleaned) || 0;
  }
  return parseFloat(cleaned) || 0;
}

export function parseCurrency(value: string): number {
  return parseNumber(value);
}

export function parsePercent(value: string): number {
  return parseNumber(value);
}
