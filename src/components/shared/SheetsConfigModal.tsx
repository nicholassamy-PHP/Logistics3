import { useState } from 'react';
import { X, Shield, Key, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { sheetsService } from '../../services/googleSheets';
import type { AuthMode } from '../../services/googleSheets';

interface SheetsConfigModalProps {
  onClose: () => void;
}

const DEFAULT_RANGES = {
  revenue: 'Revenue!A1:Z100',
  expenses: 'Expenses!A1:Z100',
  costOfSales: 'CostOfSales!A1:Z100',
  balanceSheet: 'BalanceSheet!A1:Z100',
  cashFlow: 'CashFlow!A1:Z100',
  pl: 'P&L!A1:Z100',
};

export function SheetsConfigModal({ onClose }: SheetsConfigModalProps) {
  const [mode, setMode] = useState<AuthMode>('proxy');
  const [spreadsheetId, setSpreadsheetId] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [proxyUrl, setProxyUrl] = useState('http://localhost:3001');
  const [status, setStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [detectedTabs, setDetectedTabs] = useState<string[]>([]);

  const canTest =
    !!spreadsheetId && (mode === 'proxy' || !!apiKey);

  const handleTest = async () => {
    setStatus('testing');
    setErrorMsg('');
    setDetectedTabs([]);

    sheetsService.configure({
      mode,
      spreadsheetId,
      apiKey: mode === 'apikey' ? apiKey : undefined,
      proxyUrl: mode === 'proxy' ? proxyUrl : undefined,
      ranges: DEFAULT_RANGES,
    });

    const result = await sheetsService.testConnection();
    if (result.ok) {
      setStatus('success');
      if (result.sheetTabs) setDetectedTabs(result.sheetTabs);
    } else {
      setStatus('error');
      setErrorMsg(result.error || 'Connection failed');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-[#1a2235] border border-[#2a3654] rounded-2xl w-full max-w-xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-white">Connect to Google Sheets</h2>
          <button onClick={onClose} aria-label="Close dialog" className="p-1 text-gray-400 hover:text-white focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a2235] rounded-lg">
            <X size={20} />
          </button>
        </div>

        {/* Mode selector */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <button
            onClick={() => { setMode('proxy'); setStatus('idle'); }}
            className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${
              mode === 'proxy'
                ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400'
                : 'border-[#2a3654] bg-[#0a0e1a] text-gray-400 hover:border-gray-500'
            }`}
          >
            <Shield size={22} />
            <span className="text-sm font-semibold">Service Account</span>
            <span className="text-[10px] text-center leading-tight opacity-70">
              Secure &mdash; credentials stay on server. Sheet stays private.
            </span>
          </button>
          <button
            onClick={() => { setMode('apikey'); setStatus('idle'); }}
            className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${
              mode === 'apikey'
                ? 'border-amber-500/50 bg-amber-500/10 text-amber-400'
                : 'border-[#2a3654] bg-[#0a0e1a] text-gray-400 hover:border-gray-500'
            }`}
          >
            <Key size={22} />
            <span className="text-sm font-semibold">API Key</span>
            <span className="text-[10px] text-center leading-tight opacity-70">
              Quick setup &mdash; sheet must be shared with link.
            </span>
          </button>
        </div>

        <div className="space-y-4">
          {/* Spreadsheet ID — always required */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Spreadsheet ID</label>
            <input
              type="text"
              value={spreadsheetId}
              onChange={(e) => { setSpreadsheetId(e.target.value); setStatus('idle'); }}
              placeholder="e.g., 1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgVE2upms"
              className="w-full px-3 py-2 bg-[#0a0e1a] border border-[#2a3654] rounded-lg text-white placeholder-gray-500 text-sm focus:outline-none focus:border-blue-500"
            />
            <p className="text-xs text-gray-500 mt-1">
              The part after <code className="text-gray-400">/d/</code> in your Google Sheets URL
            </p>
          </div>

          {/* Proxy-specific fields */}
          {mode === 'proxy' && (
            <>
              <div className="bg-emerald-500/5 border border-emerald-500/15 rounded-lg p-4">
                <h3 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">Setup Steps</h3>
                <ol className="text-xs text-gray-400 space-y-1.5 list-decimal list-inside">
                  <li>Go to <span className="text-gray-300">Google Cloud Console</span> &rarr; create a project</li>
                  <li>Enable the <span className="text-gray-300">Google Sheets API</span></li>
                  <li>Create a <span className="text-gray-300">Service Account</span> &rarr; download the JSON key</li>
                  <li>Share your spreadsheet with the service account email</li>
                  <li>Copy <code className="text-emerald-400/80">.env.example</code> &rarr; <code className="text-emerald-400/80">.env</code>, set <code className="text-emerald-400/80">GOOGLE_SERVICE_ACCOUNT_KEY_FILE</code></li>
                  <li>Run <code className="text-emerald-400/80 bg-black/20 px-1 rounded">npx tsx server/proxy.ts</code></li>
                </ol>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Proxy Server URL</label>
                <input
                  type="text"
                  value={proxyUrl}
                  onChange={(e) => { setProxyUrl(e.target.value); setStatus('idle'); }}
                  placeholder="http://localhost:3001"
                  className="w-full px-3 py-2 bg-[#0a0e1a] border border-[#2a3654] rounded-lg text-white placeholder-gray-500 text-sm focus:outline-none focus:border-blue-500"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Leave as default unless you changed <code className="text-gray-400">PROXY_PORT</code> in .env
                </p>
              </div>
            </>
          )}

          {/* API Key field */}
          {mode === 'apikey' && (
            <>
              <div className="bg-amber-500/5 border border-amber-500/15 rounded-lg p-4">
                <h3 className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-2">Setup Steps</h3>
                <ol className="text-xs text-gray-400 space-y-1.5 list-decimal list-inside">
                  <li>Go to <span className="text-gray-300">Google Cloud Console</span> &rarr; create a project</li>
                  <li>Enable the <span className="text-gray-300">Google Sheets API</span></li>
                  <li>Create an <span className="text-gray-300">API Key</span> under Credentials</li>
                  <li>In your spreadsheet, click <span className="text-gray-300">Share</span> &rarr; <span className="text-gray-300">Anyone with the link</span></li>
                </ol>
                <p className="text-[10px] text-amber-500/60 mt-2">
                  Note: Your financial data will be accessible to anyone with the sheet link.
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">API Key</label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => { setApiKey(e.target.value); setStatus('idle'); }}
                  placeholder="AIzaSy..."
                  className="w-full px-3 py-2 bg-[#0a0e1a] border border-[#2a3654] rounded-lg text-white placeholder-gray-500 text-sm focus:outline-none focus:border-blue-500"
                />
              </div>
            </>
          )}

          {/* Expected sheet tabs */}
          <div className="bg-[#0a0e1a] border border-[#2a3654] rounded-lg p-4">
            <h3 className="text-xs font-medium text-gray-300 mb-2">Expected Sheet Tabs</h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-xs text-gray-500">
              <span>&bull; <span className="text-gray-400">Revenue</span> &mdash; Monthly revenue</span>
              <span>&bull; <span className="text-gray-400">Expenses</span> &mdash; OpEx breakdown</span>
              <span>&bull; <span className="text-gray-400">CostOfSales</span> &mdash; COGS items</span>
              <span>&bull; <span className="text-gray-400">P&L</span> &mdash; Income statement</span>
              <span>&bull; <span className="text-gray-400">BalanceSheet</span> &mdash; Assets & liabilities</span>
              <span>&bull; <span className="text-gray-400">CashFlow</span> &mdash; 13-week projections</span>
            </div>
            {detectedTabs.length > 0 && (
              <div className="mt-3 pt-3 border-t border-[#2a3654]">
                <p className="text-[10px] text-emerald-400 font-semibold mb-1">Detected tabs in your spreadsheet:</p>
                <div className="flex flex-wrap gap-1.5">
                  {detectedTabs.map((tab) => (
                    <span key={tab} className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-[10px] rounded-full border border-emerald-500/20">
                      {tab}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Status + Actions */}
          {status === 'success' && (
            <div className="flex items-center gap-2 text-sm text-emerald-400 bg-emerald-500/5 border border-emerald-500/15 rounded-lg px-4 py-3">
              <CheckCircle2 size={16} />
              Connected successfully! Dashboard will now use live data.
            </div>
          )}
          {status === 'error' && (
            <div className="flex items-start gap-2 text-sm text-red-400 bg-red-500/5 border border-red-500/15 rounded-lg px-4 py-3">
              <XCircle size={16} className="shrink-0 mt-0.5" />
              <div>
                <p>Connection failed.</p>
                {errorMsg && <p className="text-xs text-red-400/70 mt-1">{errorMsg}</p>}
              </div>
            </div>
          )}

          <div className="flex items-center gap-3 pt-1">
            <button
              onClick={handleTest}
              disabled={!canTest || status === 'testing'}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {status === 'testing' && <Loader2 size={14} className="animate-spin" />}
              {status === 'testing' ? 'Testing...' : 'Test & Connect'}
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-[#0a0e1a] text-gray-300 rounded-lg text-sm font-medium border border-[#2a3654] hover:border-gray-500 transition-colors"
            >
              Use Demo Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
