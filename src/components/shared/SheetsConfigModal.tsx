import { useState, useEffect, useRef } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { sheetsService } from '../../services/googleSheets';

interface SheetsConfigModalProps {
  onClose: () => void;
}

export function SheetsConfigModal({ onClose }: SheetsConfigModalProps) {
  const [spreadsheetId, setSpreadsheetId] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [status, setStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');
  const panelRef = useRef<HTMLDivElement>(null);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Focus trap: focus the panel on mount
  useEffect(() => {
    panelRef.current?.focus();
  }, []);

  const handleTest = async () => {
    setStatus('testing');
    sheetsService.configure({
      spreadsheetId,
      apiKey,
      ranges: {
        revenue: 'Revenue!A1:Z100',
        expenses: 'Expenses!A1:Z100',
        costOfSales: 'CostOfSales!A1:Z100',
        balanceSheet: 'BalanceSheet!A1:Z100',
        cashFlow: 'CashFlow!A1:Z100',
        pl: 'P&L!A1:Z100',
      },
    });

    const result = await sheetsService.fetchRange('Revenue!A1:A1');
    if (result) {
      setStatus('success');
    } else {
      setStatus('error');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      role="presentation"
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheets-config-title"
        tabIndex={-1}
        className="bg-[#1a2235] border border-[#2a3654] rounded-2xl w-full max-w-lg p-6 shadow-2xl outline-none"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 id="sheets-config-title" className="text-lg font-semibold text-white">Google Sheets Configuration</h2>
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1 text-gray-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a2235] rounded"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="spreadsheet-id" className="block text-sm font-medium text-gray-300 mb-1">Spreadsheet ID</label>
            <input
              id="spreadsheet-id"
              type="text"
              value={spreadsheetId}
              onChange={(e) => setSpreadsheetId(e.target.value)}
              placeholder="e.g., 1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgVE2upms"
              className="w-full px-3 py-2 bg-[#0a0e1a] border border-[#2a3654] rounded-lg text-white placeholder-gray-500 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
            <p className="text-xs text-gray-500 mt-1">Found in the URL of your Google Sheet</p>
          </div>

          <div>
            <label htmlFor="api-key" className="block text-sm font-medium text-gray-300 mb-1">API Key</label>
            <input
              id="api-key"
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Enter your Google Sheets API key"
              className="w-full px-3 py-2 bg-[#0a0e1a] border border-[#2a3654] rounded-lg text-white placeholder-gray-500 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
            <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
              Get an API key from the Google Cloud Console
              <ExternalLink size={10} aria-hidden="true" />
            </p>
          </div>

          <div className="bg-[#0a0e1a] border border-[#2a3654] rounded-lg p-4">
            <h3 className="text-sm font-medium text-gray-300 mb-2">Expected Sheet Tabs</h3>
            <ul className="text-xs text-gray-500 space-y-1">
              <li>&bull; <span className="text-gray-400">Revenue</span> &mdash; Monthly revenue by stream</li>
              <li>&bull; <span className="text-gray-400">Expenses</span> &mdash; Expense categories breakdown</li>
              <li>&bull; <span className="text-gray-400">CostOfSales</span> &mdash; COGS line items</li>
              <li>&bull; <span className="text-gray-400">P&L</span> &mdash; Profit & Loss statement</li>
              <li>&bull; <span className="text-gray-400">BalanceSheet</span> &mdash; Balance sheet data</li>
              <li>&bull; <span className="text-gray-400">CashFlow</span> &mdash; 13-week cash projections</li>
            </ul>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handleTest}
              disabled={!spreadsheetId || !apiKey || status === 'testing'}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a2235]"
            >
              {status === 'testing' ? 'Testing...' : 'Test Connection'}
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-[#0a0e1a] text-gray-300 rounded-lg text-sm font-medium border border-[#2a3654] hover:border-gray-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a2235]"
            >
              Use Demo Data
            </button>
            {status === 'success' && (
              <span role="status" className="text-sm text-emerald-400">Connected successfully!</span>
            )}
            {status === 'error' && (
              <span role="alert" className="text-sm text-red-400">Connection failed. Check credentials.</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
