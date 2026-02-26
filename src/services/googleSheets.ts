// ============================================================
// Google Sheets Integration Service
// ============================================================
// Supports two modes:
//   1. "proxy"  — Calls the local proxy server (server/proxy.ts)
//                 which authenticates via Service Account.
//                 Credentials never touch the browser.  (Recommended)
//   2. "apikey" — Calls the Google Sheets API directly from the
//                 browser using an API key.  The spreadsheet must
//                 be shared with "Anyone with the link".
// ============================================================

import type { GoogleSheetsConfig } from '../types/financial';

const SHEETS_API_BASE = 'https://sheets.googleapis.com/v4/spreadsheets';

export type AuthMode = 'proxy' | 'apikey';

export interface SheetRange {
  range: string;
  values: string[][];
}

export interface SheetsConnectionConfig {
  mode: AuthMode;
  spreadsheetId: string;
  /** Only needed when mode === 'apikey' */
  apiKey?: string;
  /** Base URL of the proxy server (default http://localhost:3001) */
  proxyUrl?: string;
  ranges: GoogleSheetsConfig['ranges'];
}

export class GoogleSheetsService {
  private mode: AuthMode | null = null;
  private spreadsheetId = '';
  private apiKey = '';
  private proxyUrl = 'http://localhost:3001';
  private cache: Map<string, { data: SheetRange; timestamp: number }> = new Map();
  private cacheDuration = 5 * 60 * 1000; // 5 minutes

  configure(config: SheetsConnectionConfig) {
    this.mode = config.mode;
    this.spreadsheetId = config.spreadsheetId;
    this.apiKey = config.apiKey || '';
    this.proxyUrl = config.proxyUrl || 'http://localhost:3001';
    this.cache.clear();
  }

  /** Backwards-compat overload for the old GoogleSheetsConfig shape */
  configureLegacy(config: GoogleSheetsConfig) {
    this.configure({
      mode: 'apikey',
      spreadsheetId: config.spreadsheetId,
      apiKey: config.apiKey,
      ranges: config.ranges,
    });
  }

  isConfigured(): boolean {
    if (!this.mode || !this.spreadsheetId) return false;
    if (this.mode === 'apikey') return !!this.apiKey;
    return true; // proxy mode only needs spreadsheetId
  }

  getMode(): AuthMode | null {
    return this.mode;
  }

  getSpreadsheetId(): string {
    return this.spreadsheetId;
  }

  // ── Fetch a single range ────────────────────────────────────

  async fetchRange(range: string): Promise<SheetRange | null> {
    if (!this.isConfigured()) return null;

    const cached = this.cache.get(range);
    if (cached && Date.now() - cached.timestamp < this.cacheDuration) {
      return cached.data;
    }

    try {
      const data =
        this.mode === 'proxy'
          ? await this.fetchViaProxy(range)
          : await this.fetchViaApiKey(range);

      if (!data) return null;
      this.cache.set(range, { data, timestamp: Date.now() });
      return data;
    } catch (error) {
      console.error('Failed to fetch from Google Sheets:', error);
      return null;
    }
  }

  // ── Fetch multiple ranges ───────────────────────────────────

  async fetchMultipleRanges(ranges: string[]): Promise<Map<string, SheetRange>> {
    const results = new Map<string, SheetRange>();
    if (!this.isConfigured()) return results;

    try {
      if (this.mode === 'proxy') {
        const response = await fetch(
          `${this.proxyUrl}/api/sheets/${this.spreadsheetId}/batchGet`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ranges }),
          },
        );
        if (!response.ok) return results;
        const data = await response.json();
        for (const vr of data.valueRanges || []) {
          const result: SheetRange = { range: vr.range, values: vr.values || [] };
          results.set(vr.range, result);
          this.cache.set(vr.range, { data: result, timestamp: Date.now() });
        }
      } else {
        const rangeParams = ranges.map((r) => `ranges=${encodeURIComponent(r)}`).join('&');
        const url = `${SHEETS_API_BASE}/${this.spreadsheetId}/values:batchGet?${rangeParams}&key=${this.apiKey}`;
        const response = await fetch(url);
        if (!response.ok) return results;
        const data = await response.json();
        for (const vr of data.valueRanges || []) {
          const result: SheetRange = { range: vr.range, values: vr.values || [] };
          results.set(vr.range, result);
          this.cache.set(vr.range, { data: result, timestamp: Date.now() });
        }
      }
    } catch (error) {
      console.error('Failed to batch fetch from Google Sheets:', error);
    }

    return results;
  }

  // ── Test the connection ─────────────────────────────────────

  async testConnection(): Promise<{ ok: boolean; sheetTabs?: string[]; error?: string }> {
    if (!this.isConfigured()) return { ok: false, error: 'Not configured' };

    try {
      if (this.mode === 'proxy') {
        const response = await fetch(`${this.proxyUrl}/api/sheets/${this.spreadsheetId}/metadata`);
        if (!response.ok) {
          const err = await response.json().catch(() => ({}));
          return { ok: false, error: err.error || `HTTP ${response.status}` };
        }
        const data = await response.json();
        return { ok: true, sheetTabs: data.sheets || [] };
      } else {
        const result = await this.fetchViaApiKey('A1:A1');
        return result ? { ok: true } : { ok: false, error: 'No data returned' };
      }
    } catch (error: any) {
      return { ok: false, error: error.message || 'Connection failed' };
    }
  }

  clearCache() {
    this.cache.clear();
  }

  // ── Private helpers ─────────────────────────────────────────

  private async fetchViaProxy(range: string): Promise<SheetRange | null> {
    const url = `${this.proxyUrl}/api/sheets/${this.spreadsheetId}/range?range=${encodeURIComponent(range)}`;
    const response = await fetch(url);
    if (!response.ok) return null;
    const data = await response.json();
    return { range: data.range, values: data.values || [] };
  }

  private async fetchViaApiKey(range: string): Promise<SheetRange | null> {
    const url = `${SHEETS_API_BASE}/${this.spreadsheetId}/values/${encodeURIComponent(range)}?key=${this.apiKey}`;
    const response = await fetch(url);
    if (!response.ok) return null;
    const data = await response.json();
    return { range: data.range, values: data.values || [] };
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
