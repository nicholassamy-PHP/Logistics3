// ============================================================
// Neovation FP&A — Secure Google Sheets Proxy Server
// ============================================================
// This server handles Google Sheets authentication server-side
// so credentials never reach the browser.
//
// Setup:
//   1. Create a Google Cloud project & enable Sheets API
//   2. Create a Service Account, download the JSON key
//   3. Share your spreadsheet with the service account email
//   4. Copy .env.example → .env and fill in the values
//   5. Run: npx tsx server/proxy.ts
// ============================================================

import express from 'express';
import cors from 'cors';
import { google } from 'googleapis';
import { readFileSync, existsSync } from 'fs';
import { resolve } from 'path';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = parseInt(process.env.PROXY_PORT || '3001', 10);

app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

// ── Auth Setup ───────────────────────────────────────────────

type AuthClient = InstanceType<typeof google.auth.GoogleAuth>;
let authClient: AuthClient | null = null;

function getAuth(): AuthClient {
  if (authClient) return authClient;

  // Priority 1: Service Account JSON key file
  const keyFilePath = process.env.GOOGLE_SERVICE_ACCOUNT_KEY_FILE;
  if (keyFilePath) {
    const resolved = resolve(keyFilePath);
    if (!existsSync(resolved)) {
      throw new Error(`Service account key file not found: ${resolved}`);
    }
    authClient = new google.auth.GoogleAuth({
      keyFile: resolved,
      scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
    });
    console.log('✓ Authenticated via service account key file');
    return authClient;
  }

  // Priority 2: Service Account JSON inline (from env var)
  const keyJson = process.env.GOOGLE_SERVICE_ACCOUNT_KEY_JSON;
  if (keyJson) {
    const credentials = JSON.parse(keyJson);
    authClient = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
    });
    console.log('✓ Authenticated via inline service account JSON');
    return authClient;
  }

  throw new Error(
    'No Google credentials configured. Set GOOGLE_SERVICE_ACCOUNT_KEY_FILE or GOOGLE_SERVICE_ACCOUNT_KEY_JSON in .env'
  );
}

// ── Routes ───────────────────────────────────────────────────

// Health check
app.get('/api/health', (_req, res) => {
  try {
    getAuth();
    res.json({ status: 'ok', auth: 'configured' });
  } catch {
    res.json({ status: 'ok', auth: 'not_configured' });
  }
});

// Fetch a single range
app.get('/api/sheets/:spreadsheetId/range', async (req, res) => {
  try {
    const auth = getAuth();
    const sheets = google.sheets({ version: 'v4', auth });
    const { spreadsheetId } = req.params;
    const range = req.query.range as string;

    if (!range) {
      res.status(400).json({ error: 'Missing range query parameter' });
      return;
    }

    const response = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range,
    });

    res.json({
      range: response.data.range,
      values: response.data.values || [],
    });
  } catch (err: any) {
    console.error('Sheets API error:', err.message);
    res.status(err.code || 500).json({
      error: err.message || 'Failed to fetch from Google Sheets',
    });
  }
});

// Fetch multiple ranges in one call
app.post('/api/sheets/:spreadsheetId/batchGet', async (req, res) => {
  try {
    const auth = getAuth();
    const sheets = google.sheets({ version: 'v4', auth });
    const { spreadsheetId } = req.params;
    const { ranges } = req.body as { ranges: string[] };

    if (!ranges || !Array.isArray(ranges)) {
      res.status(400).json({ error: 'Missing ranges array in request body' });
      return;
    }

    const response = await sheets.spreadsheets.values.batchGet({
      spreadsheetId,
      ranges,
    });

    const results = (response.data.valueRanges || []).map((vr) => ({
      range: vr.range,
      values: vr.values || [],
    }));

    res.json({ valueRanges: results });
  } catch (err: any) {
    console.error('Sheets batch API error:', err.message);
    res.status(err.code || 500).json({
      error: err.message || 'Failed to batch fetch from Google Sheets',
    });
  }
});

// List sheet tabs (for config validation)
app.get('/api/sheets/:spreadsheetId/metadata', async (req, res) => {
  try {
    const auth = getAuth();
    const sheets = google.sheets({ version: 'v4', auth });
    const { spreadsheetId } = req.params;

    const response = await sheets.spreadsheets.get({
      spreadsheetId,
      fields: 'properties.title,sheets.properties.title',
    });

    res.json({
      title: response.data.properties?.title,
      sheets: (response.data.sheets || []).map((s) => s.properties?.title),
    });
  } catch (err: any) {
    console.error('Sheets metadata error:', err.message);
    res.status(err.code || 500).json({
      error: err.message || 'Failed to fetch spreadsheet metadata',
    });
  }
});

// ── Start ────────────────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`\n🔒 Neovation Sheets Proxy running on http://localhost:${PORT}`);
  console.log(`   CORS allowed from: ${process.env.CORS_ORIGIN || 'http://localhost:5173'}\n`);

  try {
    getAuth();
  } catch (err: any) {
    console.warn(`⚠  ${err.message}`);
    console.warn('   The proxy will start but API calls will fail until credentials are configured.\n');
  }
});
